// Builds one page per language: <site>/en/, /it/, /fr/, /de/ (index.html in each).
// Each page is already translated, with its own <title>, description, canonical URL
// and share preview, so a link to /it/ opens (and previews) in Italian.
// Text comes from index.html (English) and assets/i18n.js (the other languages).
//
// Usage: node tools/build-i18n.mjs _site
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import vm from 'node:vm';
import { parseHTML } from 'linkedom';

const site = process.argv[2];
if (!site) { console.error('Usage: node tools/build-i18n.mjs <site-folder>'); process.exit(1); }

const ORIGIN = 'https://synh4ck.github.io';
const LANGS = ['en', 'it', 'fr', 'de'];

// Load the translation data exactly as the browser does
const ctx = {};
vm.createContext(ctx);
vm.runInContext(readFileSync(join(site, 'assets/i18n.js'), 'utf8') +
  '\n;globalThis.__d={I18N,SECTORS,PHRASES,NAMES,CV,META};', ctx);
const { I18N, SECTORS, PHRASES, NAMES, CV, META } = ctx.__d;
for (const l of LANGS) if (!META[l] || !CV[l] || !SECTORS[l] || !PHRASES[l]) throw new Error(`Missing data for "${l}" in assets/i18n.js`);

const source = readFileSync(join(site, 'index.html'), 'utf8');
const doctype = '<!DOCTYPE html>\n';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const render = v => Array.isArray(v) ? v.map(t => `<li>${t}</li>`).join('') : v;

function setAttr(document, selector, attr, value) {
  const el = document.querySelector(selector);
  if (!el) throw new Error(`index.html has no ${selector}`);
  el.setAttribute(attr, value);
}

// lang: page language; url: the page's own address
function build(lang, url) {
  const { document } = parseHTML(source);
  const m = META[lang];
  const dict = lang === 'en' ? {} : (I18N[lang] || {});

  document.documentElement.setAttribute('lang', lang);
  document.title = m.title;
  setAttr(document, 'meta[name="description"]', 'content', m.description);
  setAttr(document, 'link[rel="canonical"]', 'href', url);
  setAttr(document, 'meta[property="og:title"]', 'content', m.title);
  setAttr(document, 'meta[property="og:description"]', 'content', m.og);
  setAttr(document, 'meta[property="og:url"]', 'content', url);
  setAttr(document, 'meta[property="og:locale"]', 'content', m.locale);
  setAttr(document, 'meta[name="twitter:title"]', 'content', m.title);
  setAttr(document, 'meta[name="twitter:description"]', 'content', m.twitter);

  // Body text (keys missing from a language stay in English)
  for (const n of document.querySelectorAll('[data-i18n]')) {
    const k = n.getAttribute('data-i18n');
    if (k in dict) n.innerHTML = render(dict[k]);
  }

  // Language menu, CV button, sectors strip, first terminal line
  for (const a of document.querySelectorAll('[data-set-lang]')) a.setAttribute('aria-checked', String(a.getAttribute('data-set-lang') === lang));
  setAttr(document, '#langFlag use', 'href', `#flag-${lang}`);
  document.getElementById('langCode').textContent = lang.toUpperCase();
  setAttr(document, '#langBtn', 'aria-label', `Language: ${NAMES[lang]}`);
  setAttr(document, '#cvBtn', 'href', CV[lang]);
  const items = SECTORS[lang].map(s => `<span>${esc(s)}</span>`).join('');
  document.getElementById('marquee').innerHTML = items + items;
  document.getElementById('typed').textContent = PHRASES[lang][0];

  return doctype + document.documentElement.outerHTML + '\n';
}

for (const l of LANGS) {
  mkdirSync(join(site, l), { recursive: true });
  writeFileSync(join(site, l, 'index.html'), build(l, `${ORIGIN}/${l}/`));
  console.log(`built /${l}/`);
}
// The home page stays English (it sends visitors to their language, see assets/theme.js)
writeFileSync(join(site, 'index.html'), build('en', `${ORIGIN}/`));
console.log('built /');
