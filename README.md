# SynH4ck.github.io

Personal site of **Andrea Guida** — Penetration Tester | AI Security, Milano.

Live: https://synh4ck.github.io

## Files

- `index.html` — the whole site in 4 languages (EN, IT, FR, DE); the language is picked from the browser and can be switched from the header
- `CV_Andrea_Guida_EN.pdf`, `CV_Andrea_Guida_IT.pdf` — the CV downloaded from the site (IT for Italian, EN for English, French and German)
- `photo.webp` — portrait used in the hero (background removed)
- `preview.jpg` — image shown when the link is shared (LinkedIn, WhatsApp, X)
- `assets/main.js` — the page script: translations, language menu, animations, analytics consent
- `assets/theme.js` — applies the saved light/dark theme before the page paints
- `assets/fonts/` — Archivo and JetBrains Mono, served from the site (SIL OFL licences included)
- `404.html`, `robots.txt`, `sitemap.xml`, `.well-known/security.txt`

## Updating the content

English text is written directly in the HTML. Italian, French and German are in the `I18N` object in `assets/main.js`, under the same keys as the `data-i18n` attributes. Edit both places when content changes.
To update the CV, replace the two PDFs keeping the same file names.

## Security and privacy

- A Content-Security-Policy is set with a `<meta>` tag in `index.html`. Scripts run only from this site and from Google Tag Manager, so keep JavaScript in `assets/` rather than inline `<script>` blocks, and add any new external service to the policy.
- Google Analytics loads only after the visitor accepts the consent banner; "Cookie settings" in the footer reopens it.
- `.well-known/security.txt` has an `Expires` date: renew it before 2027-12-01.
- The contact form has a `_gotcha` honeypot field that Formspree uses to drop spam.

Deployed on push to `main` by `.github/workflows/static.yml`.
