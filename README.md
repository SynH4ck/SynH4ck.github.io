# SynH4ck.github.io

Personal site of **Andrea Guida** — Penetration Tester | AI Security, Milano.

Live: https://synh4ck.github.io

## Files

- `index.html` — the whole site in 4 languages (EN, IT, FR, DE); the language is picked from the browser and can be switched from the header
- `CV_Andrea_Guida_EN.pdf`, `CV_Andrea_Guida_IT.pdf` — the CV downloaded from the site (IT for Italian, EN for English, French and German)
- `photo.webp` — portrait used in the hero (background removed)
- `preview.jpg` — image shown when the link is shared (LinkedIn, WhatsApp, X)

## Updating the content

English text is written directly in the HTML. Italian, French and German are in the `I18N` object in the script at the bottom of `index.html`, under the same keys as the `data-i18n` attributes. Edit both places when content changes.
To update the CV, replace the two PDFs keeping the same file names.

Deployed on push to `main` by `.github/workflows/static.yml`.
