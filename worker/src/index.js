/**
 * site-api: backend for synh4ck.github.io, on Cloudflare Workers.
 *
 * POST /contact   contact form. One message per source IP (IPv6: per /64)
 *                 every CONTACT_WINDOW_SECONDS, a daily cap for the whole site,
 *                 Turnstile anti-bot check, strict validation. The message and
 *                 the source IP are saved in the Google Sheet and emailed to the
 *                 owner by the Apps Script (tools/visitor-log-apps-script.gs).
 * POST /log       visitor log, sent by the site only after the visitor's consent.
 *                 IP, network owner and location come from Cloudflare, not from
 *                 the browser, so they cannot be faked.
 *
 * Bindings (see wrangler.toml):
 *   DB                      D1 database (schema.sql)
 *   ALLOWED_ORIGIN          https://synh4ck.github.io
 *   TURNSTILE_HOSTNAME      synh4ck.github.io
 *   CONTACT_WINDOW_SECONDS  86400
 *   CONTACT_DAILY_CAP       30
 *   LOG_PER_HOUR            120
 * Secrets (never in the repository):
 *   TURNSTILE_SECRET        Turnstile widget secret key
 *   SHEET_URL               Apps Script web app URL
 *   SHEET_SECRET            shared secret, the same one stored in the Apps Script
 */

const MAX_BODY = 16 * 1024;

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const origin = request.headers.get('Origin');
    const allowed = origin === env.ALLOWED_ORIGIN;

    if (request.method === 'OPTIONS') {
      if (!allowed) return reply(403, { error: 'forbidden' });
      return new Response(null, { status: 204, headers: cors(env, { 'Access-Control-Max-Age': '600' }) });
    }
    if (url.pathname !== '/contact' && url.pathname !== '/log') return reply(404, { error: 'not_found' });
    if (request.method !== 'POST') return reply(405, { error: 'method' }, { Allow: 'POST, OPTIONS' });
    if (!allowed) return reply(403, { error: 'forbidden' });

    const ip = request.headers.get('CF-Connecting-IP') || '';
    if (!ip) return reply(400, { error: 'invalid' }, cors(env));

    let body;
    try { body = await readJson(request); } catch (e) { return reply(e.status || 400, { error: e.code || 'invalid' }, cors(env)); }

    try {
      if (url.pathname === '/contact') return await contact(request, env, ip, body);
      return await logVisit(request, env, ctx, ip, body);
    } catch (e) {
      return reply(500, { error: 'server' }, cors(env));
    }
  }
};

/* ─── Contact form ─────────────────────────────────────────────── */

async function contact(request, env, ip, body) {
  // Honeypot: bots fill it, people never see it. Pretend success.
  if (body._gotcha) return reply(200, { ok: true }, cors(env));

  const f = validateContact(body);
  if (!f) return reply(400, { error: 'invalid' }, cors(env));

  const human = await verifyTurnstile(env, body.token, ip);
  if (!human) return reply(403, { error: 'challenge' }, cors(env));

  const now = Math.floor(Date.now() / 1000);
  const windowS = int(env.CONTACT_WINDOW_SECONDS, 86400);
  const key = 'contact:' + ipKey(ip);

  // One message per IP per window, atomic: the row is written only if the last
  // message from this IP is older than the window.
  const res = await env.DB.prepare(
    'INSERT INTO limits (k, last, n) VALUES (?1, ?2, 1) ON CONFLICT(k) DO UPDATE SET last = excluded.last, n = 1 WHERE limits.last <= ?3'
  ).bind(key, now, now - windowS).run();
  if (!res.meta || res.meta.changes !== 1) {
    const row = await env.DB.prepare('SELECT last FROM limits WHERE k = ?1').bind(key).first();
    const retry = row ? Math.max(1, row.last + windowS - now) : windowS;
    return reply(429, { error: 'rate_limited', retry_after: retry }, cors(env, { 'Retry-After': String(retry) }));
  }

  // Site-wide daily cap, against many different IPs
  const dayKey = 'contact-day:' + new Date(now * 1000).toISOString().slice(0, 10);
  const cap = int(env.CONTACT_DAILY_CAP, 30);
  const day = await env.DB.prepare(
    'INSERT INTO limits (k, last, n) VALUES (?1, ?2, 1) ON CONFLICT(k) DO UPDATE SET n = limits.n + 1, last = excluded.last WHERE limits.n < ?3'
  ).bind(dayKey, now, cap).run();
  if (!day.meta || day.meta.changes !== 1) {
    await release(env, key);
    return reply(503, { error: 'busy' }, cors(env));
  }

  const cf = request.cf || {};
  const ok = await toSheet(env, 'contact', {
    time: new Date(now * 1000).toISOString(),
    ip,
    org: cf.asOrganization || '', asn: cf.asn ? String(cf.asn) : '',
    city: cf.city || '', region: cf.region || '', country: cf.country || '',
    user_agent: clip(request.headers.get('User-Agent'), 400),
    lang: clip(body.lang, 8),
    name: f.name, email: f.email, message: f.message
  });
  if (!ok) {
    await release(env, key);
    await env.DB.prepare('UPDATE limits SET n = n - 1 WHERE k = ?1 AND n > 0').bind(dayKey).run();
    return reply(502, { error: 'server' }, cors(env));
  }
  await cleanup(env, now);
  return reply(200, { ok: true }, cors(env));
}

function validateContact(b) {
  const name = text(b.name, 100, false);
  const email = typeof b.email === 'string' ? b.email.trim() : '';
  const message = text(b.message, 5000, true);
  if (!name || name.length < 2) return null;
  if (email.length > 254 || !/^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?(?:\.[A-Za-z0-9](?:[A-Za-z0-9-]{0,61}[A-Za-z0-9])?)+$/.test(email)) return null;
  if (!message || message.length < 10) return null;
  if ((message.match(/https?:\/\//gi) || []).length > 3) return null;
  return { name, email, message };
}

async function verifyTurnstile(env, token, ip) {
  if (typeof token !== 'string' || !token || token.length > 2048) return false;
  const form = new FormData();
  form.append('secret', env.TURNSTILE_SECRET);
  form.append('response', token);
  form.append('remoteip', ip);
  const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: form });
  if (!r.ok) return false;
  const d = await r.json();
  return d.success === true && d.hostname === env.TURNSTILE_HOSTNAME && d.action === 'contact';
}

/* ─── Visitor log ──────────────────────────────────────────────── */

async function logVisit(request, env, ctx, ip, b) {
  const event = text(b.event, 40, false);
  if (!event || !/^[a-z_]+$/.test(event)) return reply(400, { error: 'invalid' }, cors(env));

  // Flood protection: at most LOG_PER_HOUR events per IP per hour
  const now = Math.floor(Date.now() / 1000);
  const hourKey = 'log:' + ipKey(ip) + ':' + Math.floor(now / 3600);
  const lim = await env.DB.prepare(
    'INSERT INTO limits (k, last, n) VALUES (?1, ?2, 1) ON CONFLICT(k) DO UPDATE SET n = limits.n + 1, last = excluded.last WHERE limits.n < ?3'
  ).bind(hourKey, now, int(env.LOG_PER_HOUR, 120)).run();
  if (!lim.meta || lim.meta.changes !== 1) return reply(429, { error: 'rate_limited' }, cors(env));

  const cf = request.cf || {};
  const row = {
    time: new Date(now * 1000).toISOString(),
    event,
    page: clip(b.page, 300), lang: clip(b.lang, 8), referrer: clip(b.referrer, 300),
    ip,
    org: cf.asOrganization || '', asn: cf.asn ? String(cf.asn) : '',
    city: cf.city || '', region: cf.region || '', country: cf.country || '', colo: cf.colo || '',
    ip_timezone: cf.timezone || '',
    timezone: clip(b.timezone, 60),
    fingerprint: clip(b.fingerprint, 80), visits: clip(b.visits, 10), visit_id: clip(b.visit_id, 40),
    user_agent: clip(request.headers.get('User-Agent'), 400),
    platform: clip(b.platform, 60), languages: clip(b.languages, 120),
    screen: clip(b.screen, 20), viewport: clip(b.viewport, 20), pixel_ratio: clip(b.pixel_ratio, 10),
    extra: clip(b.extra, 300)
  };
  ctx.waitUntil(toSheet(env, 'visit', row).then(() => cleanup(env, now)));
  return new Response(null, { status: 204, headers: cors(env) });
}

/* ─── Helpers ──────────────────────────────────────────────────── */

async function toSheet(env, type, row) {
  try {
    const r = await fetch(env.SHEET_URL, {
      method: 'POST', redirect: 'follow',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ secret: env.SHEET_SECRET, type, row })
    });
    return r.ok && (await r.text()).trim() === 'ok';
  } catch (e) { return false; }
}

async function release(env, key) {
  await env.DB.prepare('DELETE FROM limits WHERE k = ?1').bind(key).run();
}

// Now and then, drop limit rows that can no longer matter
async function cleanup(env, now) {
  if (Math.random() < 0.05) {
    await env.DB.prepare('DELETE FROM limits WHERE last < ?1').bind(now - 8 * 86400).run();
  }
}

async function readJson(request) {
  const type = request.headers.get('Content-Type') || '';
  if (!type.toLowerCase().startsWith('application/json')) throw { status: 415, code: 'content_type' };
  const len = parseInt(request.headers.get('Content-Length') || '0', 10);
  if (len > MAX_BODY) throw { status: 413, code: 'too_large' };
  const raw = await request.text();
  if (raw.length > MAX_BODY) throw { status: 413, code: 'too_large' };
  const data = JSON.parse(raw);
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw { status: 400, code: 'invalid' };
  return data;
}

// IPv4: the address. IPv6: its /64 network, which a single host usually controls entirely.
export function ipKey(ip) {
  if (!ip.includes(':')) return ip;
  let [head, tail] = ip.split('::');
  const h = head ? head.split(':') : [];
  const t = tail !== undefined ? (tail ? tail.split(':') : []) : [];
  const full = tail !== undefined ? h.concat(Array(8 - h.length - t.length).fill('0'), t) : h;
  return full.slice(0, 4).map(x => (parseInt(x || '0', 16) || 0).toString(16)).join(':') + '::/64';
}

function text(v, max, multiline) {
  if (typeof v !== 'string') return '';
  // drop control characters (keep newlines and tabs in multi-line text)
  let s = multiline ? v.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, '')
                    : v.replace(/[\u0000-\u001F\u007F]/g, ' ');
  s = s.replace(/[\u202A-\u202E\u2066-\u2069]/g, '').trim(); // bidi overrides
  if (s.length > max) return '';
  return s;
}

function clip(v, max) {
  if (v === undefined || v === null) return '';
  return String(v).replace(/[\u0000-\u001F\u007F]/g, ' ').slice(0, max);
}

function int(v, d) { const n = parseInt(v, 10); return Number.isFinite(n) && n > 0 ? n : d; }

function cors(env, extra) {
  return Object.assign({
    'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Vary': 'Origin'
  }, extra || {});
}

function reply(status, data, headers) {
  return new Response(JSON.stringify(data), {
    status,
    headers: Object.assign({
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'no-referrer',
      'Content-Security-Policy': "default-src 'none'; frame-ancestors 'none'"
    }, headers || {})
  });
}
