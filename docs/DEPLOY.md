# Deploy to GitHub Pages with a Namecheap domain

Nothing here has been done for you. No site was published and no DNS record was changed.
Replace `YOUR-USER` with your GitHub username (check the spelling: `sreeeharishiji` has three e's) and `sreeharishiji.com` with your real domain if it differs.

## What goes where

| Part | Where it lives |
|---|---|
| Website (`index.html`, `styles.css`, `script.js`, `img/`, `fonts/`, icons, `robots.txt`, `sitemap.xml`, `404.html`, `CNAME`) | GitHub Pages, deployed by the workflow in `.github/workflows/pages.yml` |
| Contact form backend (`backend/`: PHP, PHPMailer, config) | A PHP host such as your Hostinger plan, on a subdomain like `api.sreeharishiji.com` |
| `tools/`, `docs/` | Stay in the repo only. The workflow does not publish them |

GitHub Pages serves static files only. It cannot run `contact.php`, so the form needs the separate PHP host (see step 5).

## 1. Create the repository and push

1. On GitHub create a repository, for example `sreeharishiji.com` (public, needed for free Pages). Do not add a README.
2. In the project folder:
   ```
   git init -b main
   git add .
   git commit -m "Portfolio site"
   git remote add origin https://github.com/YOUR-USER/sreeharishiji.com.git
   git push -u origin main
   ```
   `.gitignore` already keeps `config.php` and `mail.log` out of the repo. Never commit real SMTP passwords or the Turnstile secret.

## 2. Turn on Pages with the workflow

0. The workflow file could not be written into `.github/workflows/` automatically (that folder is protected). Create the folder yourself and copy `docs/pages.yml` to `.github/workflows/pages.yml` before the first push.

1. Repo, Settings, Pages, Build and deployment, Source: **GitHub Actions**.
2. Open the Actions tab and watch "Deploy to GitHub Pages". The first run publishes the site at `https://YOUR-USER.github.io/sreeharishiji.com/` until the domain is connected.
   Warnings about the placeholder form endpoint and Turnstile key are expected until step 5.
3. Because the site uses root paths for the custom domain (`/favicon.svg`, `/404.html`, canonical URLs), judge it on the custom domain, not on the `github.io/repo-name` address.

## 3. Namecheap DNS

Open Namecheap, Domain List, Manage next to your domain, **Advanced DNS**. The nameservers (Domain tab) must be **Namecheap BasicDNS** or PremiumDNS. If they point elsewhere (Cloudflare, Hostinger), add the records there instead.

**Remove** only the parking records Namecheap adds by default: the `CNAME www -> parkingpage.namecheap.com` record and the `URL Redirect @` record. Leave everything else.

**Add** these, host `@` meaning the bare domain:

| Type | Host | Value | TTL |
|---|---|---|---|
| A | @ | 185.199.108.153 | Automatic |
| A | @ | 185.199.109.153 | Automatic |
| A | @ | 185.199.110.153 | Automatic |
| A | @ | 185.199.111.153 | Automatic |
| AAAA | @ | 2606:50c0:8000::153 | Automatic |
| AAAA | @ | 2606:50c0:8001::153 | Automatic |
| AAAA | @ | 2606:50c0:8002::153 | Automatic |
| AAAA | @ | 2606:50c0:8003::153 | Automatic |
| CNAME | www | YOUR-USER.github.io. | Automatic |

Check these addresses against GitHub's current Pages custom domain docs before saving; they can change.

**Keep** (do not delete): any `MX` records and `TXT` records (SPF, DKIM, domain verification) if you use email on this domain, and any records for other subdomains. If you add an API subdomain for the form, add its record (an `A` or `CNAME` that your PHP host gives you, host `api`) alongside these.

An apex domain uses the A and AAAA records. `www` uses the CNAME. You do not need an ALIAS/ANAME record.

## 4. Connect the domain in GitHub and enable HTTPS

1. Repo, Settings, Pages, **Custom domain**: enter `sreeharishiji.com`, Save. (The `CNAME` file in the repo already says this.) GitHub runs a DNS check; it may say "DNS check in progress" for a while.
2. When the check passes, tick **Enforce HTTPS**. The certificate can take from a few minutes to about 24 hours. If the box is greyed out, wait, or remove and re-add the custom domain to retrigger it.
3. Optional but recommended: GitHub account Settings, Pages, **Add a domain**, and add the TXT record GitHub shows (`_github-pages-challenge-YOUR-USER`). This stops anyone else claiming your domain on Pages.
4. With the custom domain set, GitHub redirects `www.sreeharishiji.com` to `sreeharishiji.com` automatically.

## 5. Contact form

1. Cloudflare dashboard, Turnstile, add a site for `sreeharishiji.com`. Put the **site key** in `index.html` (`data-sitekey`). Keep the secret key for step 3.
2. Upload `backend/` to your PHP host (see `backend/SETUP.md`), copy `config.sample.php` to `config.php`, fill in SMTP and the Turnstile secret.
3. In `index.html` set the form `action` to your real endpoint, for example `https://api.sreeharishiji.com/contact.php`.
4. Commit and push. The workflow redeploys. Until steps 1 to 3 are done the form tells visitors to email you instead of failing.

If you would rather not run PHP, a form service (Formspree, Web3Forms, a Cloudflare Worker) can replace the backend. The `script.js` submit code would need small changes.

## 6. Verify

DNS and HTTPS (run in a terminal):
```
dig +short sreeharishiji.com A         # expect the four 185.199.x.153 addresses
dig +short sreeharishiji.com AAAA      # expect the four 2606:50c0:... addresses
dig +short www.sreeharishiji.com CNAME # expect YOUR-USER.github.io.
curl -I https://sreeharishiji.com      # expect HTTP/2 200
curl -I http://sreeharishiji.com       # expect a 301 to https once Enforce HTTPS is on
```
Or check with a public DNS checker such as dnschecker.org. Propagation is usually minutes, up to 48 hours.

Then in a browser: home page loads over HTTPS with no warnings, `/robots.txt` and `/sitemap.xml` open, a made-up path shows the 404 page, and a send from the form arrives in your inbox.

## 7. After launch

1. Google Search Console: add the property `sreeharishiji.com` (Domain type uses a DNS TXT record), then submit `https://sreeharishiji.com/sitemap.xml` and request indexing of the home page.
2. Test sharing: paste the URL in the LinkedIn Post Inspector and a messenger to see the preview card (`og-image.png`).
3. Add the site URL to your LinkedIn profile and GitHub profile.
4. After editing the content arrays in `script.js`, run `python tools/prerender.py` before committing so search engines see the same text.

## Troubleshooting

| Symptom | Likely cause and fix |
|---|---|
| "DNS check unsuccessful" in Pages | Old or parking records still present, or nameservers not BasicDNS. Remove the parking records, wait for propagation, press Check again |
| Enforce HTTPS greyed out | Certificate not issued yet. Wait up to 24 hours, or re-save the custom domain |
| Site shows GitHub 404 | Pages source is not "GitHub Actions", the workflow failed, or the repo is private on a free plan |
| `www` does not work | Missing `CNAME www` record, or a trailing-dot or typo in the value |
| Form says "not connected yet" | `action` still the placeholder |
| Form shows a network error and the console mentions CORS | `allowed_origins` in `config.php` does not exactly match `https://sreeharishiji.com` |
| Old content after a push | Browser or CDN cache. Hard refresh. Pages can lag a minute or two |
