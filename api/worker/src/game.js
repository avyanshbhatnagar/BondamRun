import { nameBlocked } from './names.js';
import { vapidKey, pushHost, notifyDare } from './push.js';
/**
 * Bondam Run - game routes: runs, leaderboards, weekly leagues, streaks, cloud save,
 * friends, challenges and teams. Registered by index.js, which passes its helpers in `h`.
 *
 * Runs use two signed, stateless tokens (no database write when a run starts):
 *   run token    { u, k, d, c, s, m, t }   issued by /api/run/start, spent by /api/run/finish
 *   result token { u, s, m, dist, t }       returned by /api/run/finish, used to create a challenge
 * Replay of a run token is refused because profiles.last_run_t only moves forward.
 * Scores come from the player's browser; the server only rejects impossible ones.
 */

const enc = new TextEncoder();
const DAY = 86400;
const MAX_SPEED = 110;                  // m/s; above the game's capped speed with every boost stacked
const MAX_DIST = 1000000;
const RUN_TTL = 6 * 3600;               // seconds a run token stays valid
const DIVISIONS = ['Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond'];
const BUCKET = 30;                      // players per weekly league group
const MOVE = 5;                         // promoted / relegated per group (groups of 10+)
const RANK_CAP = 100;                   // ranks beyond this are reported as "100+" (bounded reads)
const MAX_FRIENDS = 50;
const MAX_TEAM = 20;
const CHALLENGE_DAYS = 3;
const MOD_RE = /^(?:(?:st|fz|ol|al|bo)(?:,(?:st|fz|ol|al|bo)){0,4})?$/;
const USER_RE = /^[A-Za-z0-9_]{3,20}$/;
const TEAM_RE = /^[A-Za-z0-9][A-Za-z0-9 _-]{1,18}[A-Za-z0-9]$/;
const CODE_RE = /^[A-Z2-9]{6}$/;
const CODE_ALPHA = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const LIMIT_CHALLENGE = { max: 10, window: 86400 };
const LIMIT_TEAM = { max: 5, window: 86400 };
const MAX_SAVE = 24000;                 // bytes of JSON in a cloud save

export const dayOf = (sec) => Math.floor(sec / DAY);
export const weekOf = (day) => Math.floor((day + 3) / 7);

/** FNV-1a of "daily:<day>". The game computes the same value, so the layout is identical for everyone. */
export function dailySeed(day) {
  let x = 0x811c9dc5;
  for (const ch of `daily:${day}`) { x ^= ch.charCodeAt(0); x = Math.imul(x, 0x01000193) >>> 0; }
  return x;
}

/* Per-isolate cache for public lists; a leaderboard up to a minute old is fine. */
const cache = new Map();
async function cached(key, ttl, fn) {
  const hit = cache.get(key), t = Date.now();
  if (hit && t - hit.t < ttl * 1000) return hit.v;
  const v = await fn();
  if (cache.size > 200) cache.clear();
  cache.set(key, { t, v });
  return v;
}

function code6() {
  const b = crypto.getRandomValues(new Uint8Array(6));
  return [...b].map((x) => CODE_ALPHA[x & 31]).join('');
}

export function gameRoutes(h) {
  const { HttpError, requireUser, readJson, now } = h;

  async function seal(env, kind, obj) {
    const p = h.b64url(enc.encode(JSON.stringify(obj)));
    return `${p}.${h.b64url(await h.hmac(env.SESSION_SECRET, `${kind}:${p}`))}`;
  }
  async function unseal(env, kind, tok) {
    if (typeof tok !== 'string' || tok.length > 1024) return null;
    const [p, s] = tok.split('.');
    if (!p || !s) return null;
    if (!h.safeEqual(h.b64url(await h.hmac(env.SESSION_SECRET, `${kind}:${p}`)), s)) return null;
    try { return JSON.parse(new TextDecoder().decode(h.unb64url(p))); } catch { return null; }
  }

  const profileOf = async (env, uid) =>
    (await env.DB.prepare('SELECT division, streak, streak_day, shields, last_run_t, team_id FROM profiles WHERE user_id = ?').bind(uid).first())
    || { division: 0, streak: 0, streak_day: 0, shields: 0, last_run_t: 0, team_id: null };

  /** Streak as the player sees it today: a gap of more than one missed day (or one without a shield) resets it. */
  function liveStreak(p, day) {
    const gap = day - p.streak_day;
    if (gap <= 1) return p.streak;
    if (gap === 2 && p.shields > 0) return p.streak;
    return 0;
  }

  async function boundedRank(env, board, best) {
    const r = await env.DB.prepare(`SELECT COUNT(*) AS n FROM (SELECT 1 FROM scores WHERE board = ? AND best > ? LIMIT ${RANK_CAP})`).bind(board, best).first();
    return r.n >= RANK_CAP ? null : r.n + 1;
  }

  /** Division for a new week, from the player's finishing place in last week's group. */
  async function settle(env, uid, week, division) {
    const prev = await env.DB.prepare('SELECT bucket, dist FROM weekly WHERE user_id = ? AND week = ?').bind(uid, week - 1).first();
    if (!prev) return { division, moved: 0 };
    const s = await env.DB.prepare(
      'SELECT COUNT(*) AS size, SUM(CASE WHEN dist > ? THEN 1 ELSE 0 END) AS above FROM weekly WHERE week = ? AND bucket = ?'
    ).bind(prev.dist, week - 1, prev.bucket).first();
    const rank = (s.above || 0) + 1;
    if (s.size >= 2 * MOVE) {
      if (rank <= MOVE && division < DIVISIONS.length - 1) return { division: division + 1, moved: 1 };
      if (rank > s.size - MOVE && division > 0) return { division: division - 1, moved: -1 };
    }
    return { division, moved: 0 };
  }

  /* ------------------------------------------------------------ runs */

  async function runStart(request, env) {
    const { user } = await requireUser(request, env);
    const b = await readJson(request);
    const t = Date.now(), day = dayOf(Math.floor(t / 1000));
    let seed = null, cid = null, mods = typeof b.mods === 'string' ? b.mods : '';
    if (!MOD_RE.test(mods)) throw new HttpError(400, 'invalid_mods');
    if (b.kind === 'daily') { seed = dailySeed(day); mods = ''; }
    else if (b.kind === 'challenge') {
      const c = await env.DB.prepare('SELECT id, seed, mods, expires_at FROM challenges WHERE code = ?').bind(String(b.code || '').toUpperCase()).first();
      if (!c) throw new HttpError(404, 'challenge_not_found');
      if (c.expires_at < now()) throw new HttpError(410, 'challenge_expired');
      seed = c.seed; cid = c.id; mods = c.mods;
    } else if (b.kind === 'free') {
      if (Number.isInteger(b.seed) && b.seed >= 0 && b.seed < 2 ** 32) seed = b.seed;
    } else throw new HttpError(400, 'invalid_kind');
    const run = await seal(env, 'run', { u: user.id, k: b.kind, d: day, c: cid, s: seed, m: mods, t });
    return [200, { run, seed, mods, day }];
  }

  async function runFinish(request, env) {
    const { user } = await requireUser(request, env);
    const b = await readJson(request);
    const r = await unseal(env, 'run', b.run);
    if (!r || r.u !== user.id) throw new HttpError(400, 'invalid_run');
    const tMs = Date.now(), elapsed = (tMs - r.t) / 1000;
    if (elapsed < 0 || elapsed > RUN_TTL) throw new HttpError(400, 'run_expired');
    const dist = b.dist;
    if (!Number.isInteger(dist) || dist < 0 || dist > MAX_DIST) throw new HttpError(400, 'invalid_dist');
    if (dist > elapsed * MAX_SPEED + 30) throw new HttpError(422, 'implausible_run');

    const t = Math.floor(tMs / 1000), day = dayOf(t), week = weekOf(day), uid = user.id;
    const p = await profileOf(env, uid);
    if (r.t <= p.last_run_t) throw new HttpError(409, 'run_already_counted');

    let { streak, shields } = p;
    const before = liveStreak(p, day);
    if (p.streak_day !== day) {
      const gap = day - p.streak_day;
      if (gap === 1) streak++;
      else if (gap === 2 && shields > 0) { shields--; streak++; }
      else streak = 1;
    }

    const wk = await env.DB.prepare('SELECT division, bucket FROM weekly WHERE user_id = ? AND week = ?').bind(uid, week).first();
    let division = p.division, moved = 0, bucket = wk && wk.bucket;
    if (!wk) {
      ({ division, moved } = await settle(env, uid, week, p.division));
      const c = await env.DB.prepare(
        `INSERT INTO league_counters (week, division, n) VALUES (?, ?, 1)
         ON CONFLICT(week, division) DO UPDATE SET n = n + 1 RETURNING n`
      ).bind(week, division).first();
      bucket = `${division}:${Math.floor((c.n - 1) / BUCKET)}`;
    } else division = wk.division;

    // Spend the token first; only one request can move last_run_t past this run's start time.
    const claim = await env.DB.prepare(
      `INSERT INTO profiles (user_id, division, streak, streak_day, shields, last_run_t) VALUES (?, ?, ?, ?, ?, ?)
       ON CONFLICT(user_id) DO UPDATE SET division = excluded.division, streak = excluded.streak,
         streak_day = excluded.streak_day, shields = excluded.shields, last_run_t = excluded.last_run_t
       WHERE profiles.last_run_t < excluded.last_run_t`
    ).bind(uid, division, streak, day, shields, r.t).run();
    if (!claim.meta || claim.meta.changes !== 1) throw new HttpError(409, 'run_already_counted');

    const up = (board) => env.DB.prepare(
      `INSERT INTO scores (board, user_id, best, updated_at) VALUES (?, ?, ?, ?)
       ON CONFLICT(board, user_id) DO UPDATE SET best = excluded.best, updated_at = excluded.updated_at
       WHERE excluded.best > scores.best`
    ).bind(board, uid, dist, t);
    const stmts = [
      up('all'),
      env.DB.prepare(
        `INSERT INTO weekly (user_id, week, division, bucket, dist, runs, best) VALUES (?, ?, ?, ?, ?, 1, ?)
         ON CONFLICT(user_id, week) DO UPDATE SET dist = dist + excluded.dist, runs = runs + 1, best = MAX(best, excluded.best)`
      ).bind(uid, week, division, bucket, dist, dist),
    ];
    if (r.k === 'daily') stmts.push(up(`d:${r.d}`));
    if (r.c) stmts.push(env.DB.prepare(
      `INSERT INTO challenge_entries (challenge_id, user_id, best, updated_at) VALUES (?, ?, ?, ?)
       ON CONFLICT(challenge_id, user_id) DO UPDATE SET best = excluded.best, updated_at = excluded.updated_at
       WHERE challenge_entries.best IS NULL OR excluded.best > challenge_entries.best`
    ).bind(r.c, uid, dist, t));
    if (p.team_id && dist > 0) stmts.push(env.DB.prepare(
      `INSERT INTO team_weekly (team_id, week, dist) VALUES (?, ?, ?)
       ON CONFLICT(team_id, week) DO UPDATE SET dist = dist + excluded.dist`
    ).bind(p.team_id, week, dist));
    if (Math.random() < 0.02) stmts.push(env.DB.prepare("DELETE FROM scores WHERE board LIKE 'd:%' AND updated_at < ?").bind(t - 14 * DAY));
    await env.DB.batch(stmts);

    const best = (await env.DB.prepare("SELECT best FROM scores WHERE board = 'all' AND user_id = ?").bind(uid).first()).best;
    const w = await env.DB.prepare('SELECT dist, bucket FROM weekly WHERE user_id = ? AND week = ?').bind(uid, week).first();
    const wr = await env.DB.prepare('SELECT COUNT(*) AS n FROM weekly WHERE week = ? AND bucket = ? AND dist > ?').bind(week, w.bucket, w.dist).first();
    const out = {
      accepted: true, dist, best, rank: await boundedRank(env, 'all', best),
      week: { dist: w.dist, division, name: DIVISIONS[division], rank: wr.n + 1, moved },
      streak: { days: streak, shields, extended: streak > before },
    };
    if (r.k === 'daily') {
      const d = (await env.DB.prepare('SELECT best FROM scores WHERE board = ? AND user_id = ?').bind(`d:${r.d}`, uid).first()).best;
      out.daily = { day: r.d, best: d, rank: await boundedRank(env, `d:${r.d}`, d) };
    }
    if (r.c) {
      const e = await env.DB.prepare('SELECT best FROM challenge_entries WHERE challenge_id = ? AND user_id = ?').bind(r.c, uid).first();
      const a = await env.DB.prepare('SELECT COUNT(*) AS n FROM challenge_entries WHERE challenge_id = ? AND best > ?').bind(r.c, e.best).first();
      const c = await env.DB.prepare('SELECT code FROM challenges WHERE id = ?').bind(r.c).first();
      out.challenge = { best: e.best, rank: a.n + 1, code: c && c.code };
    }
    if (r.s !== null && r.s !== undefined) out.result = await seal(env, 'res', { u: uid, s: r.s, m: r.m, dist, t: tMs });
    return [200, out];
  }

  /* ------------------------------------------------------------ boards */

  async function leaderboard(request, env) {
    const { user } = await requireUser(request, env);
    const url = new URL(request.url), which = url.searchParams.get('board') || 'all';
    const day = dayOf(now());
    let board;
    if (which === 'all') board = 'all';
    else if (which === 'daily') board = `d:${day}`;
    else throw new HttpError(400, 'invalid_board');
    const rows = await cached(`lb:${board}`, 60, async () => (await env.DB.prepare(
      'SELECT u.username, s.best FROM scores s JOIN users u ON u.id = s.user_id WHERE s.board = ? ORDER BY s.best DESC LIMIT 20'
    ).bind(board).all()).results);
    const mine = await env.DB.prepare('SELECT best FROM scores WHERE board = ? AND user_id = ?').bind(board, user.id).first();
    return [200, { board: which, day, rows, me: mine ? { best: mine.best, rank: await boundedRank(env, board, mine.best) } : null }];
  }

  async function league(request, env) {
    const { user } = await requireUser(request, env);
    const day = dayOf(now()), week = weekOf(day);
    const p = await profileOf(env, user.id);
    const ends = (week * 7 - 3 + 7) * DAY;
    const w = await env.DB.prepare('SELECT bucket, division FROM weekly WHERE user_id = ? AND week = ?').bind(user.id, week).first();
    if (!w) return [200, { week, ends, division: p.division, name: DIVISIONS[p.division], joined: false, rows: [], move: MOVE }];
    const rows = (await env.DB.prepare(
      'SELECT u.username, w.dist, w.runs, w.user_id = ? AS me FROM weekly w JOIN users u ON u.id = w.user_id WHERE w.week = ? AND w.bucket = ? ORDER BY w.dist DESC LIMIT 40'
    ).bind(user.id, week, w.bucket).all()).results;
    return [200, { week, ends, division: w.division, name: DIVISIONS[w.division], joined: true, rows, move: rows.length >= 2 * MOVE ? MOVE : 0 }];
  }

  async function profile(request, env) {
    const { user } = await requireUser(request, env);
    const p = await profileOf(env, user.id), day = dayOf(now());
    const team = p.team_id ? await env.DB.prepare('SELECT name, code FROM teams WHERE id = ?').bind(p.team_id).first() : null;
    return [200, {
      streak: liveStreak(p, day), played_today: p.streak_day === day, shields: p.shields,
      division: p.division, name: DIVISIONS[p.division], team, daily_seed: dailySeed(day), day,
    }];
  }

  async function buyShield(request, env) {
    const { user } = await requireUser(request, env);
    const r = await env.DB.prepare(
      `INSERT INTO profiles (user_id, shields) VALUES (?, 1)
       ON CONFLICT(user_id) DO UPDATE SET shields = shields + 1 WHERE profiles.shields < 2 RETURNING shields`
    ).bind(user.id).first();
    if (!r) throw new HttpError(409, 'shield_limit');
    return [200, { shields: r.shields }];
  }

  /* ------------------------------------------------------------ cloud save */

  async function getProgress(request, env) {
    const { user } = await requireUser(request, env);
    const r = await env.DB.prepare('SELECT data, version, updated_at FROM progress WHERE user_id = ?').bind(user.id).first();
    return [200, r ? { data: JSON.parse(r.data), version: r.version, updated_at: r.updated_at } : { data: null, version: 0 }];
  }

  async function putProgress(request, env) {
    const { user } = await requireUser(request, env);
    const b = await readJson(request, MAX_SAVE + 200);
    if (!b.data || typeof b.data !== 'object' || Array.isArray(b.data)) throw new HttpError(400, 'invalid_data');
    const data = JSON.stringify(b.data);
    if (data.length > MAX_SAVE) throw new HttpError(413, 'save_too_large');
    const base = Number.isInteger(b.base) ? b.base : 0;
    const r = await env.DB.prepare(
      `INSERT INTO progress (user_id, data, version, updated_at) VALUES (?, ?, 1, ?)
       ON CONFLICT(user_id) DO UPDATE SET data = excluded.data, version = progress.version + 1, updated_at = excluded.updated_at
       WHERE progress.version = ?
       RETURNING version`
    ).bind(user.id, data, now(), base).first();
    if (!r) {
      const cur = await env.DB.prepare('SELECT data, version FROM progress WHERE user_id = ?').bind(user.id).first();
      throw new HttpError(409, 'version_conflict', { data: JSON.parse(cur.data), version: cur.version });
    }
    return [200, { version: r.version }];
  }

  /* ------------------------------------------------------------ friends */

  async function friends(request, env) {
    const { user } = await requireUser(request, env);
    const week = weekOf(dayOf(now()));
    const rows = (await env.DB.prepare(
      `SELECT u.username, s.best, w.dist AS week_dist,
         (SELECT COUNT(*) FROM challenge_entries a JOIN challenge_entries b ON b.challenge_id = a.challenge_id WHERE a.user_id = f.user_id AND b.user_id = f.friend_id AND a.best > b.best) AS won,
         (SELECT COUNT(*) FROM challenge_entries a JOIN challenge_entries b ON b.challenge_id = a.challenge_id WHERE a.user_id = f.user_id AND b.user_id = f.friend_id AND a.best < b.best) AS lost
       FROM friends f JOIN users u ON u.id = f.friend_id
       LEFT JOIN scores s ON s.board = 'all' AND s.user_id = f.friend_id
       LEFT JOIN weekly w ON w.user_id = f.friend_id AND w.week = ?
       WHERE f.user_id = ? ORDER BY s.best DESC LIMIT ${MAX_FRIENDS}`
    ).bind(week, user.id).all()).results;
    return [200, { friends: rows }];
  }

  const findUser = async (env, name) => {
    if (typeof name !== 'string' || !USER_RE.test(name)) throw new HttpError(400, 'invalid_username');
    const u = await env.DB.prepare('SELECT id, username FROM users WHERE username_lc = ?').bind(name.toLowerCase()).first();
    if (!u) throw new HttpError(404, 'user_not_found');
    return u;
  };

  // Public game stats for a player, plus where the two of you stand.
  async function getPlayer(request, env) {
    const { user } = await requireUser(request, env);
    const f = await findUser(env, new URL(request.url).searchParams.get('name'));
    const q = (sql, ...a) => env.DB.prepare(sql).bind(...a).first();
    const s = await q("SELECT best FROM scores WHERE board = 'all' AND user_id = ?", f.id);
    const p = await q('SELECT streak, streak_day FROM profiles WHERE user_id = ?', f.id);
    const g = await q('SELECT data FROM progress WHERE user_id = ?', f.id);
    let coins = 0, sel = 0;
    try { const d = JSON.parse(g.data); coins = Math.max(0, Math.floor(Number(d.gc) || 0)); sel = Math.max(0, Math.floor(Number(d.sel) || 0)); } catch { /* no save yet */ }
    const has = async (table, a, b, x, y) => !!(await q(`SELECT 1 AS n FROM ${table} WHERE ${a} = ? AND ${b} = ?`, x, y));
    const status = f.id === user.id ? 'self'
      : (await has('friends', 'user_id', 'friend_id', user.id, f.id)) ? 'friends'
      : (await has('friend_requests', 'from_id', 'to_id', user.id, f.id)) ? 'sent'
      : (await has('friend_requests', 'from_id', 'to_id', f.id, user.id)) ? 'incoming' : 'none';
    return [200, { username: f.username, best: (s && s.best) || 0, streak: p && p.streak_day >= dayOf(now()) - 1 ? p.streak : 0, coins, sel, status }];
  }

  async function befriend(env, a, b) {
    for (const id of [a, b]) {
      const n = await env.DB.prepare('SELECT COUNT(*) AS n FROM friends WHERE user_id = ?').bind(id).first();
      if (n.n >= MAX_FRIENDS) throw new HttpError(409, 'friend_limit');
    }
    const add = 'INSERT OR IGNORE INTO friends (user_id, friend_id, created_at) VALUES (?, ?, ?)';
    await env.DB.batch([
      env.DB.prepare(add).bind(a, b, now()), env.DB.prepare(add).bind(b, a, now()),
      env.DB.prepare('DELETE FROM friend_requests WHERE (from_id = ?1 AND to_id = ?2) OR (from_id = ?2 AND to_id = ?1)').bind(a, b),
    ]);
  }

  // The selected runner of each named player, for their pictures.
  async function getRunners(request, env) {
    await requireUser(request, env);
    const names = [...new Set((new URL(request.url).searchParams.get('names') || '').toLowerCase().split(','))].filter(Boolean).slice(0, 40);
    if (!names.length) return [200, { runners: {} }];
    const { results } = await env.DB.prepare(
      `SELECT u.username, CASE WHEN json_valid(p.data) THEN json_extract(p.data, '$.sel') END AS sel
         FROM users u LEFT JOIN progress p ON p.user_id = u.id WHERE u.username_lc IN (${names.map(() => '?').join(',')})`).bind(...names).all();
    return [200, { runners: Object.fromEntries(results.map((r) => [r.username.toLowerCase(), Math.max(0, Math.floor(Number(r.sel) || 0))])) }];
  }

  async function listRequests(request, env) {
    const { user } = await requireUser(request, env);
    const { results } = await env.DB.prepare(
      'SELECT u.username FROM friend_requests r JOIN users u ON u.id = r.from_id WHERE r.to_id = ? ORDER BY r.created_at DESC LIMIT 20').bind(user.id).all();
    return [200, { requests: results.map((r) => r.username) }];
  }

  // { username } sends a request; { username, accept: true|false } answers one.
  async function friendRequest(request, env) {
    const { user } = await requireUser(request, env);
    const b = await readJson(request);
    const f = await findUser(env, b.username);
    if (f.id === user.id) throw new HttpError(400, 'cannot_add_self');
    const theirs = await env.DB.prepare('SELECT 1 AS n FROM friend_requests WHERE from_id = ? AND to_id = ?').bind(f.id, user.id).first();
    if (b.accept === false) {
      await env.DB.prepare('DELETE FROM friend_requests WHERE from_id = ? AND to_id = ?').bind(f.id, user.id).run();
      return [200, { status: 'none' }];
    }
    if (theirs) { await befriend(env, user.id, f.id); return [200, { status: 'friends' }]; }
    if (b.accept) throw new HttpError(404, 'request_not_found');
    const hit = await h.throttleHit(env, `freq:${user.id}`, { max: 30, window: 3600 });
    if (hit.n > 30) throw new HttpError(429, 'too_many_attempts');
    await env.DB.prepare('INSERT OR IGNORE INTO friend_requests (from_id, to_id, created_at) VALUES (?, ?, ?)').bind(user.id, f.id, now()).run();
    return [200, { status: 'sent' }];
  }

  async function addFriend(request, env) {
    const { user } = await requireUser(request, env);
    const f = await findUser(env, (await readJson(request)).username);
    if (f.id === user.id) throw new HttpError(400, 'cannot_add_self');
    const n = await env.DB.prepare('SELECT COUNT(*) AS n FROM friends WHERE user_id = ?').bind(user.id).first();
    if (n.n >= MAX_FRIENDS) throw new HttpError(409, 'friend_limit');
    await env.DB.prepare('INSERT OR IGNORE INTO friends (user_id, friend_id, created_at) VALUES (?, ?, ?)').bind(user.id, f.id, now()).run();
    return [200, { ok: true, username: f.username }];
  }

  async function removeFriend(request, env) {
    const { user } = await requireUser(request, env);
    const f = await findUser(env, (await readJson(request)).username);
    await env.DB.prepare('DELETE FROM friends WHERE user_id = ? AND friend_id = ?').bind(user.id, f.id).run();
    return [200, { ok: true }];
  }

  async function searchUsers(request, env) {
    const { user } = await requireUser(request, env);
    const q = (new URL(request.url).searchParams.get('q') || '').trim().toLowerCase();
    if (!q && new URL(request.url).searchParams.get('featured')) {
      const top = (await env.DB.prepare("SELECT u.username FROM scores s JOIN users u ON u.id = s.user_id WHERE s.board = 'all' AND u.id != ? ORDER BY s.best DESC LIMIT 30").bind(user.id).all()).results;
      return [200, { users: top.map((r) => r.username) }];
    }
    if (!/^[a-z0-9_]{2,20}$/.test(q)) return [200, { users: [] }];
    const rows = (await env.DB.prepare(
      'SELECT username FROM users WHERE username_lc >= ? AND username_lc < ? AND id != ? ORDER BY username_lc LIMIT 10'
    ).bind(q, q + '\u007f', user.id).all()).results;
    return [200, { users: rows.map((r) => r.username) }];
  }

  /* ------------------------------------------------------------ challenges */

  async function pushKey(request, env) {
    await requireUser(request, env);
    return [200, { key: (await vapidKey(env)).pub }];
  }

  async function pushSub(request, env) {
    const { user } = await requireUser(request, env);
    const { endpoint, off } = await readJson(request);
    if (typeof endpoint !== 'string' || !pushHost(endpoint)) throw new HttpError(400, 'invalid_endpoint');
    if (off) {
      await env.DB.prepare('DELETE FROM push_subs WHERE endpoint = ? AND user_id = ?').bind(endpoint, user.id).run();
    } else {
      // Keep the five newest devices per player.
      await env.DB.batch([
        env.DB.prepare('INSERT OR REPLACE INTO push_subs (endpoint, user_id, created_at) VALUES (?, ?, ?)').bind(endpoint, user.id, now()),
        env.DB.prepare('DELETE FROM push_subs WHERE user_id = ?1 AND endpoint NOT IN (SELECT endpoint FROM push_subs WHERE user_id = ?1 ORDER BY created_at DESC LIMIT 5)').bind(user.id),
      ]);
    }
    return [200, { ok: true }];
  }

  async function createChallenge(request, env) {
    const { user } = await requireUser(request, env);
    const b = await readJson(request);
    let seed, mods = '', best = null;
    if (b.result) {
      const r = await unseal(env, 'res', b.result);
      if (!r || r.u !== user.id || Date.now() - r.t > RUN_TTL * 1000) throw new HttpError(400, 'invalid_result');
      seed = r.s; mods = r.m || ''; best = r.dist;
    } else {
      seed = crypto.getRandomValues(new Uint32Array(1))[0];
      mods = typeof b.mods === 'string' ? b.mods : '';
      if (!MOD_RE.test(mods)) throw new HttpError(400, 'invalid_mods');
    }
    const invite = Array.isArray(b.invite) ? [...new Set(b.invite.filter((x) => typeof x === 'string' && USER_RE.test(x)).map((x) => x.toLowerCase()))].slice(0, 10) : [];
    const hit = await h.throttleHit(env, `chal:${user.id}`, LIMIT_CHALLENGE);
    if (hit.n > LIMIT_CHALLENGE.max) throw new HttpError(429, 'too_many_attempts', { retry_after: hit.win_start + LIMIT_CHALLENGE.window - now() });

    const id = h.randHex(16), t = now(), expires = t + CHALLENGE_DAYS * DAY;
    let code;
    for (let i = 0; i < 4 && !code; i++) {
      const c = code6();
      try {
        await env.DB.prepare('INSERT INTO challenges (id, code, owner, seed, mods, created_at, expires_at) VALUES (?, ?, ?, ?, ?, ?, ?)')
          .bind(id, c, user.id, seed, mods, t, expires).run();
        code = c;
      } catch (e) { if (!String((e && e.message) || e).includes('UNIQUE')) throw e; }
    }
    if (!code) throw new HttpError(503, 'try_again');
    const stmts = [env.DB.prepare('INSERT INTO challenge_entries (challenge_id, user_id, best, updated_at) VALUES (?, ?, ?, ?)').bind(id, user.id, best, t)];
    if (invite.length) {
      const marks = invite.map(() => '?').join(',');
      stmts.push(env.DB.prepare(
        `INSERT OR IGNORE INTO challenge_entries (challenge_id, user_id, best, updated_at)
         SELECT ?, id, NULL, ? FROM users WHERE username_lc IN (${marks}) AND id != ?`
      ).bind(id, t, ...invite, user.id));
    }
    await env.DB.batch(stmts);
    if (invite.length) await notifyDare(env, user.id, invite).catch(() => {});
    return [201, { code, seed, mods, expires_at: expires }];
  }

  async function getChallenge(request, env, ctx, code) {
    const { user } = await requireUser(request, env);
    code = code.toUpperCase();
    if (!CODE_RE.test(code)) throw new HttpError(404, 'challenge_not_found');
    const c = await env.DB.prepare(
      'SELECT c.id, c.code, c.seed, c.mods, c.expires_at, u.username AS owner FROM challenges c JOIN users u ON u.id = c.owner WHERE c.code = ?'
    ).bind(code).first();
    if (!c) throw new HttpError(404, 'challenge_not_found');
    const rows = (await env.DB.prepare(
      'SELECT u.username, e.best, e.user_id = ? AS me FROM challenge_entries e JOIN users u ON u.id = e.user_id WHERE e.challenge_id = ? ORDER BY e.best IS NULL, e.best DESC LIMIT 30'
    ).bind(user.id, c.id).all()).results;
    return [200, { code: c.code, owner: c.owner, seed: c.seed, mods: c.mods, expires_at: c.expires_at, expired: c.expires_at < now(), rows }];
  }

  async function joinChallenge(request, env, ctx, code) {
    const { user } = await requireUser(request, env);
    code = code.toUpperCase();
    if (!CODE_RE.test(code)) throw new HttpError(404, 'challenge_not_found');
    const c = await env.DB.prepare('SELECT id, expires_at FROM challenges WHERE code = ?').bind(code).first();
    if (!c) throw new HttpError(404, 'challenge_not_found');
    if (c.expires_at < now()) throw new HttpError(410, 'challenge_expired');
    await env.DB.prepare('INSERT OR IGNORE INTO challenge_entries (challenge_id, user_id, best, updated_at) VALUES (?, ?, NULL, ?)').bind(c.id, user.id, now()).run();
    return [200, { ok: true }];
  }

  async function myChallenges(request, env) {
    const { user } = await requireUser(request, env);
    const rows = (await env.DB.prepare(
      `SELECT c.code, c.mods, c.expires_at, o.username AS owner, e.best AS my_best,
         (SELECT MAX(best) FROM challenge_entries x WHERE x.challenge_id = c.id) AS top,
         (SELECT COUNT(*) FROM challenge_entries x WHERE x.challenge_id = c.id) AS players
       FROM challenge_entries e JOIN challenges c ON c.id = e.challenge_id JOIN users o ON o.id = c.owner
       WHERE e.user_id = ? AND c.expires_at > ? ORDER BY c.expires_at DESC LIMIT 20`
    ).bind(user.id, now()).all()).results;
    return [200, { challenges: rows }];
  }

  /* ------------------------------------------------------------ teams */

  async function teamOf(env, uid) {
    const p = await profileOf(env, uid);
    if (!p.team_id) return null;
    const week = weekOf(dayOf(now()));
    const t = await env.DB.prepare(
      'SELECT t.id, t.name, t.code, t.open, u.username AS owner, tw.dist FROM teams t JOIN users u ON u.id = t.owner LEFT JOIN team_weekly tw ON tw.team_id = t.id AND tw.week = ? WHERE t.id = ?'
    ).bind(week, p.team_id).first();
    if (!t) return null;
    const members = (await env.DB.prepare(
      `SELECT u.username, COALESCE(w.dist, 0) AS week_dist FROM profiles p JOIN users u ON u.id = p.user_id
       LEFT JOIN weekly w ON w.user_id = p.user_id AND w.week = ? WHERE p.team_id = ? ORDER BY week_dist DESC LIMIT ${MAX_TEAM}`
    ).bind(week, t.id).all()).results;
    const above = t.dist ? (await env.DB.prepare('SELECT COUNT(*) AS n FROM team_weekly WHERE week = ? AND dist > ?').bind(week, t.dist).first()).n : null;
    return { name: t.name, code: t.code, open: !!t.open, owner: t.owner, week, week_dist: t.dist || 0, rank: above === null ? null : above + 1, members };
  }

  async function myTeam(request, env) {
    const { user } = await requireUser(request, env);
    return [200, { team: await teamOf(env, user.id) }];
  }

  async function createTeam(request, env) {
    const { user } = await requireUser(request, env);
    const name = String((await readJson(request)).name || '').trim().replace(/\s+/g, ' ');
    if (nameBlocked(name)) throw new HttpError(400, 'name_not_allowed');
    if (!TEAM_RE.test(name)) throw new HttpError(400, 'invalid_team_name', { hint: '3-20 letters, numbers, spaces, - or _' });
    const hit = await h.throttleHit(env, `team:${user.id}`, LIMIT_TEAM);
    if (hit.n > LIMIT_TEAM.max) throw new HttpError(429, 'too_many_attempts', { retry_after: hit.win_start + LIMIT_TEAM.window - now() });
    const id = h.randHex(16);
    let made = false;
    for (let i = 0; i < 4 && !made; i++) {
      try {
        await env.DB.prepare('INSERT INTO teams (id, name, name_lc, code, owner, created_at) VALUES (?, ?, ?, ?, ?, ?)')
          .bind(id, name, name.toLowerCase(), code6(), user.id, now()).run();
        made = true;
      } catch (e) {
        const m = String((e && e.message) || e);
        if (m.includes('name_lc')) throw new HttpError(409, 'team_name_taken');
        if (!m.includes('UNIQUE')) throw e;
      }
    }
    if (!made) throw new HttpError(503, 'try_again');
    await setTeam(env, user.id, id);
    return [201, { team: await teamOf(env, user.id) }];
  }

  const setTeam = (env, uid, teamId) => env.DB.prepare(
    'INSERT INTO profiles (user_id, team_id) VALUES (?, ?) ON CONFLICT(user_id) DO UPDATE SET team_id = excluded.team_id'
  ).bind(uid, teamId).run();

  // Up to 30 crews, most active this week first.
  async function browseTeams(request, env) {
    await requireUser(request, env);
    const q = (new URL(request.url).searchParams.get('q') || '').trim().toLowerCase().slice(0, 20).replace(/[%_\\]/g, '\\$&');
    const { results } = await env.DB.prepare(
      `SELECT t.name, t.open, COUNT(p.user_id) AS members, COALESCE(MAX(tw.dist), 0) AS dist FROM teams t
         JOIN profiles p ON p.team_id = t.id
         LEFT JOIN team_weekly tw ON tw.team_id = t.id AND tw.week = ?
        WHERE t.name_lc LIKE ? ESCAPE '\\'
        GROUP BY t.id ORDER BY dist DESC, members DESC LIMIT 30`).bind(weekOf(dayOf(now())), `%${q}%`).all();
    return [200, { teams: results, max: MAX_TEAM }];
  }

  async function inviteToTeam(request, env) {
    const { user } = await requireUser(request, env);
    const f = await findUser(env, (await readJson(request)).username);
    const me = await env.DB.prepare('SELECT team_id FROM profiles WHERE user_id = ?').bind(user.id).first();
    if (!me || !me.team_id) throw new HttpError(409, 'not_in_team');
    // Only players who have added the sender as a friend can be invited.
    if (!(await env.DB.prepare('SELECT 1 AS n FROM friends WHERE user_id = ? AND friend_id = ?').bind(f.id, user.id).first()))
      throw new HttpError(403, 'not_friends');
    await env.DB.prepare('INSERT OR REPLACE INTO crew_invites (team_id, from_id, to_id, created_at) VALUES (?, ?, ?, ?)')
      .bind(me.team_id, user.id, f.id, now()).run();
    return [200, { ok: true }];
  }

  // GET lists invitations to the player; POST { name } declines one.
  async function teamInvites(request, env) {
    const { user } = await requireUser(request, env);
    const { results } = await env.DB.prepare(
      `SELECT t.name, u.username AS sender FROM crew_invites i JOIN teams t ON t.id = i.team_id
         JOIN users u ON u.id = i.from_id WHERE i.to_id = ? ORDER BY i.created_at DESC LIMIT 10`).bind(user.id).all();
    return [200, { invites: results }];
  }

  async function declineInvite(request, env) {
    const { user } = await requireUser(request, env);
    const name = String((await readJson(request)).name || '').toLowerCase();
    await env.DB.prepare('DELETE FROM crew_invites WHERE to_id = ? AND team_id IN (SELECT id FROM teams WHERE name_lc = ?)').bind(user.id, name).run();
    return [200, { ok: true }];
  }

  async function joinTeam(request, env) {
    const { user } = await requireUser(request, env);
    const b = await readJson(request);
    const code = String(b.code || '').trim().toUpperCase();
    // Crews found through search are joined by name; codes still work.
    if (!b.name && !CODE_RE.test(code)) throw new HttpError(404, 'team_not_found');
    const t = b.name
      ? await env.DB.prepare('SELECT id FROM teams WHERE name_lc = ?').bind(String(b.name).toLowerCase()).first()
      : await env.DB.prepare('SELECT id FROM teams WHERE code = ?').bind(code).first();
    if (!t) throw new HttpError(404, 'team_not_found');
    if (b.name && !(await env.DB.prepare('SELECT 1 AS n FROM teams WHERE id = ?1 AND open = 1 UNION SELECT 1 FROM crew_invites WHERE team_id = ?1 AND to_id = ?2').bind(t.id, user.id).first()))
      throw new HttpError(403, 'invite_only');
    const n = await env.DB.prepare('SELECT COUNT(*) AS n FROM profiles WHERE team_id = ? AND user_id != ?').bind(t.id, user.id).first();
    if (n.n >= MAX_TEAM) throw new HttpError(409, 'team_full');
    await setTeam(env, user.id, t.id);
    await handOver(env, user.id);
    await env.DB.prepare('DELETE FROM crew_invites WHERE to_id = ?').bind(user.id).run();
    return [200, { team: await teamOf(env, user.id) }];
  }

  // A crew whose owner has left passes to a remaining member.
  async function handOver(env, uid) {
    await env.DB.prepare(
      `UPDATE teams SET owner = (SELECT user_id FROM profiles WHERE team_id = teams.id LIMIT 1)
        WHERE owner = ? AND EXISTS (SELECT 1 FROM profiles WHERE team_id = teams.id)
          AND NOT EXISTS (SELECT 1 FROM profiles WHERE team_id = teams.id AND user_id = teams.owner)`).bind(uid).run();
  }

  async function setTeamOpen(request, env) {
    const { user } = await requireUser(request, env);
    const open = (await readJson(request)).open === true ? 1 : 0;
    const r = await env.DB.prepare('UPDATE teams SET open = ? WHERE owner = ? AND id = (SELECT team_id FROM profiles WHERE user_id = ?)')
      .bind(open, user.id, user.id).run();
    if (!r.meta.changes) throw new HttpError(403, 'not_owner');
    return [200, { open: !!open }];
  }

  async function leaveTeam(request, env) {
    const { user } = await requireUser(request, env);
    await env.DB.prepare('UPDATE profiles SET team_id = NULL WHERE user_id = ?').bind(user.id).run();
    await handOver(env, user.id);
    return [200, { ok: true }];
  }

  async function topTeams(request, env) {
    await requireUser(request, env);
    const week = weekOf(dayOf(now()));
    const rows = await cached(`teams:${week}`, 120, async () => (await env.DB.prepare(
      'SELECT t.name, tw.dist FROM team_weekly tw JOIN teams t ON t.id = tw.team_id WHERE tw.week = ? ORDER BY tw.dist DESC LIMIT 10'
    ).bind(week).all()).results);
    return [200, { week, rows }];
  }

  return {
    routes: {
      'POST /api/run/start': runStart,
      'POST /api/run/finish': runFinish,
      'GET /api/leaderboard': leaderboard,
      'GET /api/league': league,
      'GET /api/profile': profile,
      'POST /api/streak/shield': buyShield,
      'GET /api/progress': getProgress,
      'POST /api/progress': putProgress,
      'GET /api/friends': friends,
      'POST /api/friends': addFriend,
      'POST /api/friends/remove': removeFriend,
      'GET /api/users/search': searchUsers,
      'GET /api/challenges': myChallenges,
      'POST /api/challenges': createChallenge,
      'GET /api/push/key': pushKey,
      'GET /api/player': getPlayer,
      'GET /api/requests': listRequests,
      'GET /api/runners': getRunners,
      'POST /api/requests': friendRequest,
      'POST /api/push': pushSub,
      'GET /api/teams/me': myTeam,
      'POST /api/teams': createTeam,
      'POST /api/teams/join': joinTeam,
      'POST /api/teams/leave': leaveTeam,
      'GET /api/teams/top': topTeams,
      'GET /api/teams/browse': browseTeams,
      'POST /api/teams/open': setTeamOpen,
      'GET /api/teams/invites': teamInvites,
      'POST /api/teams/invite': inviteToTeam,
      'POST /api/teams/decline': declineInvite,
    },
    patterns: [
      [/^GET \/api\/challenges\/([A-Za-z0-9]{1,12})$/, getChallenge],
      [/^POST \/api\/challenges\/([A-Za-z0-9]{1,12})\/join$/, joinChallenge],
    ],
  };
}
