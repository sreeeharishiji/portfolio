<?php
declare(strict_types=1);

/**
 * Contact form endpoint. POST only, returns JSON.
 * Checks: method, host, honeypot, timing, rate limit, field validation, Cloudflare Turnstile.
 * Sends with PHPMailer over SMTP. The client side checks are for convenience; these are the real ones.
 */

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

function respond(int $status, array $body): never
{
    http_response_code($status);
    echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

$configFile = __DIR__ . '/config.php';
if (!is_file($configFile)) {
    error_log('contact.php: config.php is missing');
    respond(500, ['ok' => false, 'message' => 'The form is not set up on the server yet.']);
}
$cfg = require $configFile;

/* The site is static (GitHub Pages) and this script lives on another host, so allow its origin (CORS) */
$reqOrigin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($reqOrigin !== '' && in_array($reqOrigin, array_filter((array)($cfg['allowed_origins'] ?? [])), true)) {
    header('Access-Control-Allow-Origin: ' . $reqOrigin);
    header('Vary: Origin');
    header('Access-Control-Allow-Methods: POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type, Accept');
    header('Access-Control-Max-Age: 600');
}
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'OPTIONS') {
    http_response_code(204);
    exit;
}
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST, OPTIONS');
    respond(405, ['ok' => false, 'message' => 'Send this form with POST.']);
}

/* Only accept posts that come from our own pages */
$allowed = array_filter((array)($cfg['allowed_hosts'] ?? []));
if ($allowed) {
    $origin = $_SERVER['HTTP_ORIGIN'] ?? ($_SERVER['HTTP_REFERER'] ?? '');
    $host = strtolower((string)parse_url($origin, PHP_URL_HOST));
    if ($host === '' || !in_array($host, array_map('strtolower', $allowed), true)) {
        respond(403, ['ok' => false, 'message' => 'This request was not accepted.']);
    }
}

/* Read the fields (trimmed, as strings only) */
$field = static fn(string $k): string => is_string($_POST[$k] ?? null) ? trim($_POST[$k]) : '';
$name    = $field('name');
$email   = $field('email');
$message = $field('message');
$token   = $field('cf-turnstile-response');

/* Honeypot: real people never fill this. Pretend it worked so bots move on. */
if ($field('website') !== '') {
    respond(200, ['ok' => true]);
}

/* Timing: a form submitted within 3 seconds of loading is a script */
$loaded = (int)$field('ts');
$nowMs = (int)round(microtime(true) * 1000);
if ($loaded <= 0 || ($nowMs - $loaded) < 3000 || ($nowMs - $loaded) > 86400000) {
    respond(400, ['ok' => false, 'message' => 'That was too quick. Please check the form and send again.']);
}

/* Rate limit per visitor */
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$limit = max(1, (int)($cfg['rate_limit'] ?? 5));
$window = max(60, (int)($cfg['rate_window'] ?? 3600));
$rlFile = sys_get_temp_dir() . '/portfolio_rl_' . hash('sha256', $ip) . '.json';
$hits = [];
if (is_file($rlFile)) {
    $hits = json_decode((string)file_get_contents($rlFile), true) ?: [];
    $hits = array_values(array_filter($hits, static fn($t) => is_int($t) && $t > time() - $window));
}
if (count($hits) >= $limit) {
    respond(429, ['ok' => false, 'message' => 'Too many messages from this connection. Please try again later or email me directly.']);
}

/* Validate fields */
$errors = [];
$len = static fn(string $s): int => function_exists('mb_strlen') ? mb_strlen($s, 'UTF-8') : strlen($s);

if ($len($name) < 2 || $len($name) > 80) {
    $errors['name'] = 'Enter your name (2 to 80 characters).';
} elseif (preg_match('/[\x00-\x1F\x7F<>]/u', $name) || !preg_match('/^[\p{L}\p{M}][\p{L}\p{M} .\'’-]*$/u', $name)) {
    $errors['name'] = 'Use letters, spaces, dots, apostrophes and hyphens only.';
}

if ($email === '' || $len($email) > 254 || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors['email'] = 'Enter a valid email address.';
}

if ($len($message) < 10) {
    $errors['message'] = 'Tell me a little more (at least 10 characters).';
} elseif ($len($message) > 2000) {
    $errors['message'] = 'Keep it under 2000 characters.';
} elseif (preg_match('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/', $message)) {
    $errors['message'] = 'That message contains characters I cannot accept.';
}

if ($errors) {
    respond(422, ['ok' => false, 'message' => 'Please fix the highlighted fields.', 'errors' => $errors]);
}

/* Captcha (Cloudflare Turnstile). Fails closed: no token or no answer from Cloudflare means no email. */
if (($cfg['captcha'] ?? 'turnstile') === 'turnstile') {
    $secret = (string)($cfg['turnstile_secret'] ?? '');
    if ($secret === '' || $secret === 'REPLACE_ME') {
        error_log('contact.php: turnstile_secret is not set');
        respond(500, ['ok' => false, 'message' => 'The form is not set up on the server yet.']);
    }
    if ($token === '' || strlen($token) > 2048) {
        respond(400, ['ok' => false, 'message' => 'Please complete the security check.', 'errors' => ['captcha' => 'Please complete the security check.']]);
    }
    $payload = http_build_query(['secret' => $secret, 'response' => $token, 'remoteip' => $ip]);
    $url = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';
    $raw = false;
    if (function_exists('curl_init')) {
        $ch = curl_init($url);
        curl_setopt_array($ch, [CURLOPT_POST => true, CURLOPT_POSTFIELDS => $payload, CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 8, CURLOPT_CONNECTTIMEOUT => 5]);
        $raw = curl_exec($ch);
        curl_close($ch);
    } else {
        $ctx = stream_context_create(['http' => ['method' => 'POST', 'header' => "Content-Type: application/x-www-form-urlencoded\r\n", 'content' => $payload, 'timeout' => 8]]);
        $raw = @file_get_contents($url, false, $ctx);
    }
    $verdict = is_string($raw) ? json_decode($raw, true) : null;
    if (!is_array($verdict)) {
        error_log('contact.php: could not reach Turnstile');
        respond(503, ['ok' => false, 'message' => 'The security check could not be verified. Please try again in a moment.']);
    }
    if (empty($verdict['success'])) {
        respond(400, ['ok' => false, 'message' => 'The security check failed. Please try again.', 'errors' => ['captcha' => 'The security check failed. Please try again.']]);
    }
}

/* Build and send the email */
$clean = static fn(string $s): string => trim(preg_replace('/[\r\n\t]+/', ' ', $s) ?? '');
$subject = 'Portfolio brief from ' . $clean($name);
$body = "Name: {$name}\nEmail: {$email}\nSent: " . gmdate('Y-m-d H:i') . " UTC\nIP: {$ip}\n\n{$message}\n";
$html = '<p><strong>Name:</strong> ' . htmlspecialchars($name, ENT_QUOTES, 'UTF-8') . '<br><strong>Email:</strong> '
      . htmlspecialchars($email, ENT_QUOTES, 'UTF-8') . '</p><p>' . nl2br(htmlspecialchars($message, ENT_QUOTES, 'UTF-8')) . '</p>';

try {
    if (($cfg['mail_driver'] ?? 'smtp') === 'log') {
        file_put_contents(__DIR__ . '/mail.log', "--- " . gmdate('c') . "\nTo: {$cfg['to_email']}\nSubject: {$subject}\nReply-To: {$email}\n\n{$body}\n", FILE_APPEND | LOCK_EX);
    } else {
        require __DIR__ . '/phpmailer/Exception.php';
        require __DIR__ . '/phpmailer/PHPMailer.php';
        require __DIR__ . '/phpmailer/SMTP.php';

        $mail = new PHPMailer\PHPMailer\PHPMailer(true);
        $mail->isSMTP();
        $mail->Host = $cfg['smtp']['host'];
        $mail->Port = (int)$cfg['smtp']['port'];
        $secure = $cfg['smtp']['secure'] ?? 'ssl';
        if ($secure === 'none') {          // local mail catchers only; never use on a live server
            $mail->SMTPSecure = '';
            $mail->SMTPAutoTLS = false;
        } else {
            $mail->SMTPSecure = $secure === 'tls' ? PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_STARTTLS : PHPMailer\PHPMailer\PHPMailer::ENCRYPTION_SMTPS;
        }
        $mail->SMTPAuth = true;
        $mail->Username = $cfg['smtp']['username'];
        $mail->Password = $cfg['smtp']['password'];
        $mail->Timeout = 15;
        $mail->CharSet = 'UTF-8';
        $mail->setFrom($cfg['from_email'], $cfg['from_name']);
        $mail->addAddress($cfg['to_email'], $cfg['to_name'] ?? '');
        $mail->addReplyTo($email, $clean($name));
        $mail->Subject = $subject;
        $mail->isHTML(true);
        $mail->Body = $html;
        $mail->AltBody = $body;
        $mail->send();
    }
} catch (Throwable $e) {
    error_log('contact.php: send failed: ' . $e->getMessage());
    respond(500, ['ok' => false, 'message' => 'Your message could not be sent. Please email me directly.']);
}

/* Count this send toward the rate limit */
$hits[] = time();
@file_put_contents($rlFile, json_encode($hits), LOCK_EX);

respond(200, ['ok' => true]);
