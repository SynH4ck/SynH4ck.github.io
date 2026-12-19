# SynH4ck.github.io

Personal site of **Andrea Guida** — Penetration Tester | AI Security, Milano.

Live: https://synh4ck.github.io

## Files

- `index.html` — the whole site in 4 languages (EN, IT, FR, DE); the language is picked from the browser and can be switched from the header
- `CV_Andrea_Guida_EN.pdf`, `CV_Andrea_Guida_IT.pdf` — the CV downloaded from the site (IT for Italian, EN for English, French and German)
- `photo.webp` — portrait used in the hero (background removed)
- `preview.jpg` — image shown when the link is shared (LinkedIn, WhatsApp, X)
- `assets/i18n.js` — translations (IT, FR, DE), per-language title and descriptions (`META`), sectors and CV per language
- `assets/site.css` — all styles
- `assets/main.js` — the page script: language links, privacy choices, contact form
- `assets/visitor-log.js`, `assets/thumbmark.umd.js` — visitor log, loaded only with consent
- `tools/build-i18n.mjs` — run by the deploy workflow: builds `/en/`, `/it/`, `/fr/`, `/de/` already translated
- `assets/theme.js` — runs first: anti-framing and the home page language redirect
- `assets/fonts/` — Archivo and JetBrains Mono, served from the site (SIL OFL licences included)
- `privacy/` — privacy notice (Italian and English)
- `worker/` — the Cloudflare Worker behind the contact form and the visitor log
- `404.html`, `robots.txt`, `sitemap.xml`, `.well-known/security.txt`

## Updating the content

English text is written directly in the HTML. Italian, French and German are in the `I18N` object in `assets/i18n.js`, under the same keys as the `data-i18n` attributes. Edit both places when content changes.
To update the CV, replace the two PDFs keeping the same file names.

## Security and privacy

- **Contact form and visitor log** go to a Cloudflare Worker (`worker/`), not to a third-party form service. The Worker sees the real IP address, allows **one message per IP every 24 hours** (IPv6: per /64 network) with an atomic check in a D1 database, applies a daily cap for the whole site, verifies Cloudflare Turnstile, validates every field, and forwards to a Google Apps Script (`tools/visitor-log-apps-script.gs`) that accepts only requests carrying a shared secret. The script saves rows in the Google Sheet ("Messaggi", "Visite") and emails each message.
- `site.config.json` holds the two public settings the build needs: the Worker address and the Turnstile site key. Secrets (Turnstile secret key, Apps Script URL, shared secret) live only in the Worker settings, never in this repository.
- **Privacy choices:** Google Analytics and the visitor log each need their own consent; nothing loads before the visitor chooses ("Privacy settings" in the footer reopens the choice). The privacy notice is at `/privacy/`.
- **Content-Security-Policy** (meta tag): scripts only from this site, Cloudflare Turnstile and Google Tag Manager; no inline scripts or styles; forms cannot post anywhere. Keep JavaScript in `assets/` and styles in `assets/site.css`.
- The site refuses to be shown inside another site's frame (`assets/theme.js`).
- The deploy workflow pins every action to an exact commit and runs `npm ci --ignore-scripts`.
- `.well-known/security.txt` expires on 2027-12-01: renew it before then.

### Worker setup (once)

```bash
cd worker
npx wrangler d1 create site-api            # put the id in wrangler.toml
npx wrangler d1 execute site-api --remote --file=schema.sql
npx wrangler secret put TURNSTILE_SECRET
npx wrangler secret put SHEET_URL
npx wrangler secret put SHEET_SECRET
npx wrangler deploy
```

The same can be done in the Cloudflare dashboard. Then set `apiOrigin` and `turnstileSiteKey` in `site.config.json`.

## Languages and links to share

Each language has its own address, already translated, with its own title and share preview:

- English: https://synh4ck.github.io/en/
- Italiano: https://synh4ck.github.io/it/
- Français: https://synh4ck.github.io/fr/
- Deutsch: https://synh4ck.github.io/de/

Section links work too, for example https://synh4ck.github.io/it/#contact.
The home page https://synh4ck.github.io/ opens the visitor's language (their last choice, otherwise the browser language).

The language pages are generated at deploy time, so they are not in the repository. To preview them locally:

```bash
npm ci --prefix tools
mkdir -p _site && tar --exclude=./.git --exclude=./_site --exclude=./tools -cf - . | tar -xf - -C _site
node tools/build-i18n.mjs _site
cd _site && python3 -m http.server 8000   # then open http://localhost:8000/it/
```

Paths in `index.html` start with `/` (for example `/assets/main.js`) so they work from every language folder: keep that for new files.
