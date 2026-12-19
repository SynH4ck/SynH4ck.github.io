// Builds one page per language: <site>/en/, /it/, /fr/, /de/ (index.html in each).
// Each page is already translated, with its own <title>, description, canonical URL
// and share preview, so a link to /it/ opens (and previews) in Italian.
// Text comes from index.html (English) and assets/i18n.js (the other languages).
//
// Usage: node tools/build-i18n.mjs _site
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync } from 'node:fs';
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
  '\n;globalThis.__d={I18N,NAMES,CV,META};', ctx);
const { I18N, NAMES, CV, META } = ctx.__d;
for (const l of LANGS) if (!META[l] || !CV[l] || !NAMES[l]) throw new Error(`Missing data for "${l}" in assets/i18n.js`);

// Site settings: the Worker address and the Turnstile site key (both public)
const config = JSON.parse(readFileSync(new URL('../site.config.json', import.meta.url), 'utf8'));
const apiOrigin = config.apiOrigin, siteKey = config.turnstileSiteKey;
if (!/^https:\/\/[a-z0-9.-]+$/.test(apiOrigin)) throw new Error('site.config.json: apiOrigin must be https://host, got ' + apiOrigin);
if (!/^[0-9A-Za-z_-]{10,}$/.test(siteKey)) throw new Error('site.config.json: turnstileSiteKey is not set');
const fill = s => s.replaceAll('__API_ORIGIN__', apiOrigin).replaceAll('__TURNSTILE_SITEKEY__', siteKey);

const source = fill(readFileSync(join(site, 'index.html'), 'utf8'));
const doctype = '<!DOCTYPE html>\n';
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

  // Language links, CV links, privacy notice links
  for (const a of document.querySelectorAll('[data-set-lang]')) {
    if (a.getAttribute('data-set-lang') === lang) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  }
  for (const a of document.querySelectorAll('.cv-link')) a.setAttribute('href', CV[lang]);
  for (const a of document.querySelectorAll('.privacy-link')) a.setAttribute('href', m.privacy);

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

// Nothing may be published with a placeholder left in it
(function check(dir) {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) { check(p); continue; }
    if (!/\.(html|js|css|txt|xml|json)$/.test(f)) continue;
    const t = readFileSync(p, 'utf8');
    if (/__(API_ORIGIN|TURNSTILE_SITEKEY|SET_ME)__/.test(t)) throw new Error('Placeholder left in ' + p);
  }
})(site);
