// Web push with no payload: the browser's push service only wakes the service worker.
// The signing key is created on first use and kept in the database.
const b64 = (b) => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const text = (s) => b64(new TextEncoder().encode(s));
const ALG = { name: 'ECDSA', namedCurve: 'P-256' };
// Only real push services, so the server cannot be made to call arbitrary addresses.
const HOSTS = /(^fcm\.googleapis\.com|\.push\.services\.mozilla\.com|\.push\.apple\.com|\.notify\.windows\.com)$/;

export async function vapidKey(env) {
  const get = () => env.DB.prepare('SELECT pub, jwk FROM vapid WHERE id = 1').first();
  let row = await get();
  if (!row) {
    const k = await crypto.subtle.generateKey(ALG, true, ['sign', 'verify']);
    await env.DB.prepare('INSERT OR IGNORE INTO vapid (id, pub, jwk) VALUES (1, ?, ?)')
      .bind(b64(await crypto.subtle.exportKey('raw', k.publicKey)), JSON.stringify(await crypto.subtle.exportKey('jwk', k.privateKey))).run();
    row = await get();
  }
  return row;
}

export function pushHost(endpoint) {
  try { const u = new URL(endpoint); return u.protocol === 'https:' && HOSTS.test(u.hostname) && endpoint.length < 600 ? u : null; }
  catch { return null; }
}

export async function authHeader(row, url, t) {
  const key = await crypto.subtle.importKey('jwk', JSON.parse(row.jwk), ALG, false, ['sign']);
  const body = text(JSON.stringify({ typ: 'JWT', alg: 'ES256' })) + '.' +
    text(JSON.stringify({ aud: url.origin, exp: t + 43200, sub: 'https://github.com/avyanshbhatnagar/BondamRun' }));
  const sig = await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, new TextEncoder().encode(body));
  return `vapid t=${body}.${b64(sig)}, k=${row.pub}`;
}

// Notifies invited players, but only those who have added the sender as a friend.
export async function notifyDare(env, sender, names) {
  const marks = names.map(() => '?').join(',');
  const { results } = await env.DB.prepare(
    `SELECT p.endpoint FROM push_subs p JOIN users u ON u.id = p.user_id
       JOIN friends f ON f.user_id = p.user_id AND f.friend_id = ?
      WHERE u.username_lc IN (${marks}) LIMIT 40`).bind(sender, ...names).all();
  if (!results.length) return;
  const row = await vapidKey(env), t = Math.floor(Date.now() / 1000);
  await Promise.all(results.map(async ({ endpoint }) => {
    const url = pushHost(endpoint);
    if (!url) return;
    try {
      const r = await fetch(endpoint, { method: 'POST', headers: { Authorization: await authHeader(row, url, t), TTL: '86400' } });
      if (r.status === 404 || r.status === 410) await env.DB.prepare('DELETE FROM push_subs WHERE endpoint = ?').bind(endpoint).run();
    } catch { /* a failed notification must never fail the challenge */ }
  }));
}
