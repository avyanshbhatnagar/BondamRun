/**
 * End-to-end tests against a LOCAL worker:
 *   terminal 1:  npm run dev:setup && npm run dev      (needs worker/.dev.vars, see .dev.vars.example)
 *   terminal 2:  npm test
 * It wipes the local dev database first (never touches Cloudflare).
 */
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { hashPassword } from '../client/auth-client.js';
import { dailySeed } from '../worker/src/game.js';

const BASE = process.env.BASE || 'http://localhost:8787';
const WORKER_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'worker');
const ORIGIN = 'http://localhost:8080';
let pass = 0, failed = 0;
const ok = (c, name, extra = '') => { c ? pass++ : failed++; console.log(`${c ? '  ✔' : '  ✖'} ${name}${c ? '' : '  ' + extra}`); };

// WRANGLER_JS=<path to wrangler.js> uses a local install instead of npx (e.g. x64 wrangler on Windows ARM).
const sql = (command) => {
  const args = ['d1', 'execute', 'bondam-run-db', '--local', '-c', 'wrangler.dev.toml', '--json', '--command', command];
  if (process.env.WRANGLER_JS) return spawnSync(process.execPath, [process.env.WRANGLER_JS, ...args], { cwd: WORKER_DIR, encoding: 'utf8' });
  return spawnSync(process.platform === 'win32' ? 'npx.cmd' : 'npx', ['--yes', 'wrangler@4', ...args],
    { cwd: WORKER_DIR, encoding: 'utf8', shell: process.platform === 'win32' });
};

async function api(p, { method = 'GET', body, token, origin = ORIGIN } = {}) {
  const res = await fetch(BASE + p, {
    method,
    headers: { ...(body ? { 'Content-Type': 'application/json' } : {}), ...(token ? { Authorization: 'Bearer ' + token } : {}), ...(origin ? { Origin: origin } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  return { status: res.status, headers: res.headers, json: await res.json().catch(() => ({})) };
}
const creds = async (u, p) => ({ username: u, pw: await hashPassword(u, p) });

console.log('Resetting local database');
sql('DELETE FROM team_weekly; DELETE FROM teams; DELETE FROM challenge_entries; DELETE FROM challenges; DELETE FROM friends; DELETE FROM weekly; DELETE FROM league_counters; DELETE FROM scores; DELETE FROM progress; DELETE FROM profiles; DELETE FROM throttle; DELETE FROM users;');

console.log('\nHealth & CORS');
let r = await api('/api/health');
ok(r.status === 200 && r.json.ok, 'health ok');
ok(r.headers.get('access-control-allow-origin') === ORIGIN, 'allowed origin is echoed back');
r = await api('/api/health', { origin: 'https://evil.example' });
ok(!r.headers.get('access-control-allow-origin'), 'other origins get no CORS header');
const pre = await fetch(BASE + '/api/login', { method: 'OPTIONS', headers: { Origin: ORIGIN, 'Access-Control-Request-Method': 'POST' } });
ok(pre.status === 204 && pre.headers.get('access-control-allow-headers').includes('Authorization'), 'preflight answered');

console.log('\nRegistration');
const alice = await creds('Alice_1', 'correct horse battery');
r = await api('/api/register', { method: 'POST', body: alice });
ok(r.status === 201 && r.json.token && r.json.user.username === 'Alice_1', 'register succeeds', JSON.stringify(r.json));
const aliceToken = r.json.token;
r = await api('/api/register', { method: 'POST', body: await creds('alice_1', 'other password') });
ok(r.status === 409 && r.json.error === 'username_taken', 'username is unique, case-insensitively');
r = await api('/api/register', { method: 'POST', body: { username: 'no spaces!', pw: alice.pw } });
ok(r.status === 400 && r.json.error === 'invalid_username', 'bad username rejected');
r = await api('/api/register', { method: 'POST', body: { username: 'bobby', pw: 'plain-text-password' } });
ok(r.status === 400 && r.json.error === 'invalid_password_hash', 'a non-hash "password" is rejected');
r = await fetch(BASE + '/api/register', { method: 'POST', body: 'x=1' });
ok(r.status === 415, 'wrong content type rejected');

console.log('\nStorage');
const row = JSON.parse(sql("SELECT username_lc, pw_salt, pw_hash, pw_algo FROM users WHERE username_lc='alice_1'").stdout)[0].results[0];
ok(row && row.pw_hash !== alice.pw && row.pw_hash.length === 64 && row.pw_salt.length === 32 && row.pw_algo === 'h1', 'stored value is salted + peppered, not the value the client sent');

console.log('\nLogin');
r = await api('/api/login', { method: 'POST', body: await creds('ALICE_1', 'correct horse battery') });
ok(r.status === 200 && r.json.token && r.json.user.username === 'Alice_1', 'login works (username is case-insensitive)');
r = await api('/api/login', { method: 'POST', body: await creds('Alice_1', 'wrong password') });
const wrongBody = JSON.stringify(r.json);
ok(r.status === 401 && r.json.error === 'invalid_credentials', 'wrong password -> 401');
r = await api('/api/login', { method: 'POST', body: await creds('nobody_here', 'whatever') });
ok(r.status === 401 && JSON.stringify(r.json) === wrongBody, 'unknown user gives the identical answer (no user enumeration)');

console.log('\nSessions');
r = await api('/api/me', { token: aliceToken });
ok(r.status === 200 && r.json.user.username === 'Alice_1', '/me with a valid token');
r = await api('/api/me');
ok(r.status === 401, '/me without a token -> 401');
const [pl, sig] = aliceToken.split('.');
const forged = Buffer.from(JSON.stringify({ sub: 'someone-else', tv: 0, exp: 9999999999 })).toString('base64url') + '.' + sig;
r = await api('/api/me', { token: forged });
ok(r.status === 401, 'forged token rejected');
r = await api('/api/me', { token: pl + '.' + sig.slice(0, -2) + 'AA' });
ok(r.status === 401, 'tampered signature rejected');
const carol = await creds('carol', 'carol pass');
let carolTok = (await api('/api/register', { method: 'POST', body: carol })).json.token;
r = await api('/api/logout-all', { method: 'POST', token: carolTok });
ok(r.status === 200, 'logout-all accepted');
r = await api('/api/me', { token: carolTok });
ok(r.status === 401, 'old token stops working after logout-all');
r = await api('/api/login', { method: 'POST', body: carol });
ok(r.status === 200, 'can log in again afterwards');
r = await api('/api/me', { token: r.json.token });
ok(r.status === 200, 'new token works');

console.log('\nBrute-force protection');
const bob = await creds('bobby', 'bobs real password');
await api('/api/register', { method: 'POST', body: bob });
let last;
for (let i = 0; i < 8; i++) last = await api('/api/login', { method: 'POST', body: await creds('bobby', 'guess' + i) });
ok(last.status === 401, '8 wrong guesses are answered normally');
r = await api('/api/login', { method: 'POST', body: bob });
ok(r.status === 429 && r.json.retry_after > 0, 'then the account is locked, even for the right password', JSON.stringify(r.json));
sql("DELETE FROM throttle WHERE key LIKE 'login:%'");

console.log('\nSign-up rate limit');
const results = [];
for (const n of ['dave', 'erin', 'frank']) results.push((await api('/api/register', { method: 'POST', body: await creds(n, 'pw ' + n) })).status);
ok(results.includes(429), 'a flood of sign-ups from one address gets 429', results.join(','));

console.log('\nMisc');
r = await api('/api/nope');
ok(r.status === 404, 'unknown route -> 404');
r = await api('/api/login');
ok(r.status === 405, 'wrong method -> 405');

console.log('\nRuns');
sql('DELETE FROM throttle');
const A = (await api('/api/login', { method: 'POST', body: alice })).json.token;
const B = (await api('/api/login', { method: 'POST', body: bob })).json.token;
ok(A && B, 'two players signed in');
const finish = (token, run, dist) => api('/api/run/finish', { method: 'POST', token, body: { run, dist } });
r = await api('/api/run/start', { method: 'POST', body: { kind: 'free', seed: 12345 } });
ok(r.status === 401, 'runs need an account');
r = await api('/api/run/start', { method: 'POST', token: A, body: { kind: 'free', seed: 12345, mods: 'fz' } });
ok(r.status === 200 && r.json.run && r.json.seed === 12345 && r.json.mods === 'fz', 'free run started with the chosen seed');
const runA = r.json.run;
r = await finish(A, runA, 5000);
ok(r.status === 422 && r.json.error === 'implausible_run', 'a distance impossible in the elapsed time is rejected');
r = await finish(B, runA, 20);
ok(r.status === 400 && r.json.error === 'invalid_run', "another player's run token is rejected");
r = await finish(A, runA.slice(0, -2) + 'AA', 20);
ok(r.status === 400, 'tampered run token rejected');
r = await finish(A, runA, 25);
ok(r.status === 200 && r.json.accepted && r.json.best === 25 && r.json.rank === 1, 'run accepted, best and rank returned', JSON.stringify(r.json));
ok(r.json.streak.days === 1 && r.json.streak.extended, 'first run starts a streak');
ok(r.json.week.dist === 25 && r.json.week.name === 'Bronze' && r.json.week.rank === 1, 'weekly league totals', JSON.stringify(r.json.week));
ok(typeof r.json.result === 'string', 'seeded run returns a result token');
const resultA = r.json.result;
r = await finish(A, runA, 25);
ok(r.status === 409 && r.json.error === 'run_already_counted', 'the same run cannot be counted twice');
r = await api('/api/run/start', { method: 'POST', token: A, body: { kind: 'free', mods: 'zz' } });
ok(r.status === 400 && r.json.error === 'invalid_mods', 'unknown modes rejected');

console.log('\nDaily Tawa');
r = await api('/api/run/start', { method: 'POST', token: B, body: { kind: 'daily', mods: 'fz' } });
ok(r.status === 200 && r.json.seed === dailySeed(r.json.day) && r.json.mods === '', 'daily run uses the shared seed and fixed rules');
r = await finish(B, r.json.run, 30);
ok(r.status === 200 && r.json.daily && r.json.daily.best === 30 && r.json.daily.rank === 1, 'daily best and rank', JSON.stringify(r.json.daily));
r = await api('/api/leaderboard?board=daily', { token: A });
ok(r.status === 200 && r.json.rows.length === 1 && r.json.rows[0].username === 'bobby' && r.json.me === null, 'daily board lists only daily runs');
r = await api('/api/leaderboard?board=all', { token: A });
ok(r.status === 200 && r.json.rows.map((x) => x.username).join() === 'bobby,Alice_1' && r.json.me.rank === 2, 'all-time board ordered by best', JSON.stringify(r.json));
r = await api('/api/leaderboard?board=nope', { token: A });
ok(r.status === 400, 'unknown board rejected');
r = await api('/api/league', { token: A });
ok(r.status === 200 && r.json.joined && r.json.rows.length === 2 && r.json.rows.some((x) => x.me && x.username === 'Alice_1'), 'league group shows both players', JSON.stringify(r.json));

console.log('\nStreaks');
r = await api('/api/profile', { token: A });
ok(r.status === 200 && r.json.streak === 1 && r.json.played_today && r.json.daily_seed === dailySeed(r.json.day), 'profile shows streak and daily seed');
r = await api('/api/streak/shield', { method: 'POST', token: A });
const s1 = r.json.shields;
r = await api('/api/streak/shield', { method: 'POST', token: A });
const s2 = r.json.shields;
r = await api('/api/streak/shield', { method: 'POST', token: A });
ok(s1 === 1 && s2 === 2 && r.status === 409, 'at most two streak shields');

console.log('\nCloud save');
r = await api('/api/progress', { token: A });
ok(r.status === 200 && r.json.data === null && r.json.version === 0, 'no save yet');
r = await api('/api/progress', { method: 'POST', token: A, body: { data: { gc: 10 }, base: 0 } });
ok(r.status === 200 && r.json.version === 1, 'first save -> version 1');
r = await api('/api/progress', { method: 'POST', token: A, body: { data: { gc: 99 }, base: 0 } });
ok(r.status === 409 && r.json.version === 1 && r.json.data.gc === 10, 'stale save is refused and returns the current copy');
r = await api('/api/progress', { method: 'POST', token: A, body: { data: { gc: 12 }, base: 1 } });
ok(r.status === 200 && r.json.version === 2, 'save from the current version accepted');
r = await api('/api/progress', { method: 'POST', token: A, body: { data: { x: 'y'.repeat(25000) }, base: 2 } });
ok(r.status === 413, 'oversized save rejected');
r = await api('/api/progress', { token: A });
ok(r.json.data.gc === 12 && r.json.version === 2, 'save reads back');

console.log('\nFriends');
r = await api('/api/users/search?q=bo', { token: A });
ok(r.status === 200 && r.json.users.includes('bobby'), 'search by prefix');
r = await api('/api/friends', { method: 'POST', token: A, body: { username: 'BOBBY' } });
ok(r.status === 200 && r.json.username === 'bobby', 'add a friend');
r = await api('/api/friends', { method: 'POST', token: A, body: { username: 'Alice_1' } });
ok(r.status === 400, 'cannot add yourself');
r = await api('/api/friends', { method: 'POST', token: A, body: { username: 'ghost_user' } });
ok(r.status === 404, 'unknown user -> 404');
r = await api('/api/friends', { token: A });
ok(r.status === 200 && r.json.friends.length === 1 && r.json.friends[0].best === 30 && r.json.friends[0].week_dist === 30, 'friend list with bests', JSON.stringify(r.json));
r = await api('/api/friends/remove', { method: 'POST', token: A, body: { username: 'bobby' } });
ok(r.status === 200 && (await api('/api/friends', { token: A })).json.friends.length === 0, 'remove a friend');

console.log('\nChallenges');
r = await api('/api/challenges', { method: 'POST', token: A, body: { result: resultA, invite: ['bobby'] } });
ok(r.status === 201 && /^[A-Z2-9]{6}$/.test(r.json.code) && r.json.seed === 12345 && r.json.mods === 'fz', 'challenge created from a finished run', JSON.stringify(r.json));
const code = r.json.code;
r = await api('/api/challenges', { method: 'POST', token: B, body: { result: resultA } });
ok(r.status === 400, "someone else's result cannot be reused");
r = await api('/api/challenges', { token: B });
ok(r.status === 200 && r.json.challenges.some((c) => c.code === code && c.my_best === null && c.top === 25), 'invited player sees the challenge', JSON.stringify(r.json));
r = await api('/api/run/start', { method: 'POST', token: B, body: { kind: 'challenge', code: code.toLowerCase() } });
ok(r.status === 200 && r.json.seed === 12345 && r.json.mods === 'fz', 'challenge run uses the same layout and modes');
r = await finish(B, r.json.run, 28);
ok(r.status === 200 && r.json.challenge && r.json.challenge.best === 28 && r.json.challenge.rank === 1, 'challenge entry recorded');
r = await api(`/api/challenges/${code}`, { token: A });
ok(r.status === 200 && r.json.owner === 'Alice_1' && r.json.rows.map((x) => x.username + ':' + x.best).join() === 'bobby:28,Alice_1:25', 'challenge standings', JSON.stringify(r.json));
r = await api('/api/challenges/ZZZZZZ', { token: A });
ok(r.status === 404, 'unknown challenge -> 404');
r = await api('/api/challenges', { method: 'POST', token: A, body: { mods: 'ol' } });
ok(r.status === 201 && r.json.mods === 'ol', 'challenge with a fresh random layout');
r = await api(`/api/challenges/${r.json.code}/join`, { method: 'POST', token: B });
ok(r.status === 200, 'join a challenge by code');

console.log('\nTeams');
r = await api('/api/teams', { method: 'POST', token: A, body: { name: 'Dosa Squad' } });
ok(r.status === 201 && r.json.team.name === 'Dosa Squad' && r.json.team.members.length === 1, 'create a team', JSON.stringify(r.json));
const teamCode = r.json.team.code;
r = await api('/api/teams', { method: 'POST', token: B, body: { name: 'dosa squad' } });
ok(r.status === 409 && r.json.error === 'team_name_taken', 'team names are unique');
r = await api('/api/teams', { method: 'POST', token: B, body: { name: '<script>' } });
ok(r.status === 400, 'bad team name rejected');
r = await api('/api/teams/join', { method: 'POST', token: B, body: { code: teamCode } });
ok(r.status === 200 && r.json.team.members.length === 2, 'join a team by code');
r = await api('/api/run/start', { method: 'POST', token: B, body: { kind: 'free' } });
ok(r.status === 200 && r.json.seed === null, 'run without a seed');
r = await finish(B, r.json.run, 20);
ok(r.status === 200 && !r.json.result && r.json.week.dist === 78, 'weekly distance accumulates', JSON.stringify(r.json.week));
r = await api('/api/teams/me', { token: A });
ok(r.status === 200 && r.json.team.week_dist === 20 && r.json.team.rank === 1, 'team total counts runs after joining', JSON.stringify(r.json));
r = await api('/api/teams/top', { token: A });
ok(r.status === 200 && r.json.rows[0].name === 'Dosa Squad', 'top teams');
r = await api('/api/teams/leave', { method: 'POST', token: B });
ok(r.status === 200 && (await api('/api/teams/me', { token: B })).json.team === null, 'leave a team');

console.log(`\n${pass} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
