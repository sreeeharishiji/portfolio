<?php
// Copy this file to config.php and fill in the values. Never commit config.php.
// config.php holds secrets: it must not be readable from the browser (.htaccess already blocks it).
return [
    // Where messages are delivered
    'to_email'   => 'sreeeharishiji@gmail.com',
    'to_name'    => 'Sreehari Shiji',

    // Sender. Use a real mailbox on your own domain (e.g. hello@sreeharishiji.com).
    // Many hosts reject a From address that is not the authenticated SMTP mailbox.
    'from_email' => 'hello@sreeharishiji.com',
    'from_name'  => 'Portfolio contact form',

    // 'smtp' sends through your mail server. 'log' only writes the message to mail.log (for local testing).
    'mail_driver' => 'smtp',
    'smtp' => [
        'host'     => 'smtp.hostinger.com',
        'port'     => 465,
        'secure'   => 'ssl',          // 'ssl' for port 465, 'tls' for port 587
        'username' => 'hello@sreeharishiji.com',
        'password' => 'REPLACE_ME',
    ],

    // Cloudflare Turnstile (https://dash.cloudflare.com -> Turnstile -> Add site).
    // The site key goes in index.html (data-sitekey). The secret key goes here and stays private.
    'captcha'          => 'turnstile',  // 'off' is for local testing only
    'turnstile_secret' => 'REPLACE_ME',

    // Hostnames allowed to post to this endpoint (blank = skip the check)
    'allowed_hosts' => ['sreeharishiji.com', 'www.sreeharishiji.com'],

    // Exact origins (scheme + host) of the website that posts here. Needed because the site is hosted elsewhere.
    'allowed_origins' => ['https://sreeharishiji.com', 'https://www.sreeharishiji.com'],

    // Per visitor limit: this many messages per window
    'rate_limit'  => 5,
    'rate_window' => 3600,
];
