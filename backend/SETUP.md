# Contact form setup

The website is static (GitHub Pages), so it cannot run PHP. This `backend/` folder goes on a separate PHP host (PHP 8.0 or newer, with cURL), for example your Hostinger plan, and the website posts to it from the browser.

## 1. Cloudflare Turnstile (captcha)
1. In the Cloudflare dashboard open Turnstile and add a site for `sreeharishiji.com`.
2. Copy the **site key** into `index.html`: replace `YOUR_TURNSTILE_SITE_KEY` in the `data-sitekey` attribute.
3. Copy the **secret key** into `config.php` (step 2). It must never appear in `index.html` or `script.js`.

## 2. Server config
1. Copy `config.sample.php` to `config.php` on the server.
2. Fill in the SMTP host, port, mailbox, password and the Turnstile secret.
   - Hostinger: `smtp.hostinger.com`, port 465, `ssl`, with a mailbox created on your domain.
   - `from_email` must be that same mailbox, or the host may reject the mail.
3. Keep `'captcha' => 'turnstile'`. The `off` value and the `log` mail driver exist only for local testing.

## 3. Upload
Upload the contents of this `backend/` folder to the PHP host, for example into `public_html/api/` of a subdomain such as `api.sreeharishiji.com` (use HTTPS). Include `.htaccess` and the `phpmailer` folder. `.htaccess` blocks browser access to `config.php`.
The endpoint URL is then `https://api.sreeharishiji.com/api/contact.php` (match your real path).

## 3b. Point the website at it
In `index.html` set the form's `action` to that URL (replace `https://YOUR-PHP-HOST/contact.php`) and the Turnstile `data-sitekey`. In `config.php` keep `allowed_origins` and `allowed_hosts` set to your website domain so only your site can post.

## 4. Test
Open the live site and send a message. A CORS error in the browser console means `allowed_origins` does not exactly match the website's address. If it fails, the server log has the reason (the form never shows server details).

## What the server checks
- POST only, and the request must come from `allowed_hosts`.
- Hidden honeypot field and a minimum fill time of 3 seconds.
- Rate limit: 5 messages per hour per visitor (change in `config.php`).
- Name, email and message rules (same rules run in the browser for quick feedback).
- Turnstile token verified with Cloudflare. If Cloudflare cannot be reached, no email is sent.
- Header injection is blocked: the visitor's email only goes in `Reply-To`, after validation.
