# QA report, sreeharishiji.com

Date: 2026-12-09. Tested in headless Chromium (Playwright) at 1366, 1180x820 landscape tablet, 820 portrait tablet, 390 and 320 wide, served over local HTTP, plus the staged GitHub Pages file set. Firefox, Safari and real devices were not tested. Lighthouse was not run; speed was measured directly (below).

## Result
No console errors, no failed requests, no sideways scrolling at any size, and zero axe-core violations (WCAG 2.0/2.1/2.2 A and AA plus best practice) at all five sizes after the fixes. Every in-page link resolves, all 18 deployed assets load, keyboard order is logical and every control shows a visible focus ring.

## Issues found and fixed

| # | Severity | Issue | Fix |
|---|---|---|---|
| 1 | High | GitHub Pages cannot run `contact.php`, so the form would have failed after deploy | Form posts to a configurable PHP endpoint on another host. CORS added in `backend/contact.php` (`allowed_origins`). Until the endpoint and Turnstile key are set, the form says "not connected yet, email me" instead of erroring |
| 2 | High (SEO) | Services, projects, process, toolkit, career and FAQ text only existed after JavaScript ran | `tools/prerender.py` bakes that markup into `index.html`. No-JS and crawler text went from almost nothing to the full page. Page looks identical (same element counts, same height) |
| 3 | Medium | Missing SEO foundations: canonical, Open Graph, Twitter card, schema, sitemap, robots, real favicon set, manifest, 404 | All added (see SEO below) |
| 4 | Medium | Text contrast failures: service tab labels 2.3:1, project card labels 3.8:1, dimmed statement words 1.4:1 | Tab labels and card labels darkened. Statement keeps its scroll highlight but dim words now meet the 3:1 large-text minimum. Reduced-motion users already saw full text |
| 5 | Medium | Contact fields had no visible keyboard focus ring (outline removed, only a faint underline change) | 3px lime outline on keyboard focus |
| 6 | Medium | The fixed bottom dock could cover a focused control | `scroll-padding-bottom` so focused items scroll clear of it |
| 7 | Low | Small tap targets (logo, "Get in touch", LinkedIn, GitHub, Back to top were 20 to 23px tall) | Minimum height 28px |
| 8 | Low | The h1 relied on `aria-label` while its visible letters were hidden from assistive tech | Real h1 text "Sreehari Shiji, Full-Stack Developer" for crawlers and screen readers (visually hidden); the big wordmark stays decorative. `noscript` fallback added |
| 9 | Low (perf) | Captcha script loaded for every visitor | Loads only when the form is focused or about to scroll into view, and only once real keys are set |
| 10 | Low (perf) | One 124 KB JPEG reused for 44 px avatars | New WebP set: avatar 4 KB, About photo 20/45 KB, hero 37 KB for small screens (full 137 KB for large), with `srcset`, `sizes`, `decoding`. Fonts and hero image preloaded |
| 11 | Low (perf) | Layout shift from the animated dot (it moved with `left`) | Animated with `background-position`. CLS on desktop 0.063 to 0 |
| 12 | Low | Backend files would have been published publicly | Moved to `backend/`; the deploy workflow publishes only website files. `.gitignore` protects `config.php` |

## Measured (emulated mobile: 4x CPU slowdown, 1.6 Mbps, 150 ms latency)
- Largest Contentful Paint about 1.4 s, Cumulative Layout Shift 0, load event about 1.8 s
- First load about 346 KB transferred; whole site 920 KB in 21 files
- CSS 27 KB and JS 22 KB unminified; GitHub Pages compresses them in transit. Minifying would save a few KB and is optional

## Not done, or needs your input
- Real Turnstile and SMTP sending were not tested (no keys, no mail server here). The validation, honeypot, timing and rate-limit logic was tested locally earlier.
- Domain is assumed to be `sreeharishiji.com` (apex). Canonical, sitemap, robots and Open Graph URLs use it.
- Pages cannot send security headers (CSP, HSTS beyond what GitHub adds). Not fixable on this host.
- Schema was written to the schema.org spec but not run through Google's Rich Results test (needs a live URL).
- The project artwork is abstract sketches, not screenshots, and the Features, About, process and FAQ wording is mine: please read it once.
- Mobile dock hides the "Services" link at 700 px and below on purpose (space).

## Re-test after the menu, motion and hero changes (2026-12-09)

Same headless Chromium setup, plus the new work. Results:

- Console errors 0, failed requests 0, sideways scroll 0 at 1920, 1366, 1280, 1180, 1024, 900, 820, 390 and 320. axe-core (WCAG A and AA plus best practice) reports 0 violations on the home page at five sizes and on privacy, terms and 404.
- Layout shift 0.000 and largest paint 464 ms at 1366 (local server, so real figures will be higher).
- Menu: bottom sheet opens and closes by icon, scrim tap, Esc and link; focus goes to Close, stays inside the sheet, and returns to the Menu icon.
- Work section: pinned overlapping stack at 901px wide and up in landscape and at least 620px tall; vertical stack with sideways sweep below that. Resizing across the threshold in both directions works. With reduced motion on, content is static and fully visible.
- Scroll reveals: every revealed element ends visible after a full scroll at desktop and phone sizes. No-JS visitors get the full text (about 4,500 characters).
- Contact form shows "not connected yet, email me" while the endpoint is the placeholder, and loads no Turnstile script.
- All internal anchors resolve, no duplicate ids, no missing files, one h1, every image has alt text, sitemap lists the three pages, canonical and Open Graph URLs point to https://sreeharishiji.com/.
- `.gitignore` now also excludes `v1-classic/`, `v2-harbour/` and `Claude outputs/`.

Known and accepted: the "Privacy Policy" link inside the form consent sentence is 18 px tall. It is an inline link in a sentence, which WCAG 2.2 exempts from the 24 px target size rule.

Still not tested: Firefox, Safari (pinned and overlapping work section, `clip-path` reveals), real phones, Lighthouse.

## Blocks to launch (yours to do)
1. Set the form `action` in `index.html` to your real PHP endpoint and add the Turnstile site key; upload `backend/` (see `backend/SETUP.md`).
2. Copy `docs/pages.yml` to `.github/workflows/pages.yml`, push, enable Pages (Source: GitHub Actions).
3. Add the Namecheap DNS records from `docs/DEPLOY.md` and tick Enforce HTTPS once the certificate is issued.
