# Bondam Run – game API (Cloudflare Worker + D1)

Accounts, cloud save, leaderboards, weekly leagues, streaks, friends, challenges and teams for the game,
running entirely on Cloudflare's **free plan** and reachable from a GitHub Pages site. No domain needed:
the API lives at `https://<worker>.<subdomain>.workers.dev`.

```
worker/src/index.js              accounts, sessions, routing, CORS
worker/src/game.js               game routes (runs, boards, leagues, save, friends, challenges, teams)
worker/migrations/0001_init.sql  D1 schema: users + brute-force counters
worker/migrations/0002_game.sql  D1 schema: game data
deploy.mjs                     one-command deploy (safe to re-run)
client/auth-client.js          browser helper: hashes the password, calls the API (used by the tests)
test/run-tests.mjs             end-to-end tests against a local worker
.env.example                   settings for deploy.mjs
```

## 1. Create the Cloudflare API token

1. Open <https://dash.cloudflare.com/profile/api-tokens> → **Create Token** → **Create Custom Token**.
2. Name it `bondam-run-deploy`.
3. **Permissions** (all at *Account* level):

   | Resource | Permission | Why |
   |---|---|---|
   | Workers Scripts | **Edit** | upload the Worker, set secrets, register the workers.dev subdomain |
   | D1 | **Edit** | create the database and run migrations |
   | Account Settings | **Read** | wrangler looks the account up |
   | Workers KV Storage | **Edit** | *optional now* – needed when you add a KV cache for the leaderboard |

4. **Account Resources**: Include → *your account only*. You do **not** need any Zone permissions (no domain).
5. (Optional) set an expiry date, e.g. 90 days. Create it and copy the token – it is shown once.
6. Your **Account ID**: dashboard → *Workers & Pages* → right-hand sidebar.

If a deploy step fails with `10000 Authentication error`, add the permission named in that step and retry.

## 2. Deploy

```bash
cp .env.example .env        # fill in CLOUDFLARE_API_TOKEN, CLOUDFLARE_ACCOUNT_ID, ALLOWED_ORIGINS
node deploy.mjs             # Node 18+; use --dry-run first if you like
```

* `ALLOWED_ORIGINS` is your GitHub Pages **origin**, no path: `https://<github-username>.github.io`
  (it is the same for every repo under that account).
* First run only: if the account has no workers.dev subdomain yet, set `WORKERS_SUBDOMAIN` to a unique name.
* The script prints the **API base URL**. Put it in `client/auth-client.js` (`API_BASE`) and publish the
  `client/` file with your game.
* Re-running is safe: the database, subdomain and secrets are never recreated or overwritten.
* It generates two secrets once (`PEPPER`, `SESSION_SECRET`) and keeps a copy in `.deploy-secrets.json`.
  **Back that file up and keep it out of git.** If `PEPPER` is lost, nobody can log in until passwords are reset.

## Put it on GitHub and let GitHub run the deploy

1. Unzip this pack into the root of your `BondamRun` clone (it adds `api/` and `.github/workflows/deploy-api.yml`; nothing is overwritten), then:
   ```bash
   git add api .github
   git commit -m "Add account API (Cloudflare Worker + D1)"
   git push
   ```
   `api/.gitignore` keeps `.env`, `.deploy-secrets.json` and `worker/.dev.vars` out of git. Check `git status` first.
2. Repo → **Settings → Secrets and variables → Actions**
   * *Secrets:* `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, and two random values `PEPPER` and `SESSION_SECRET`
     (create each with `openssl rand -hex 32`; keep a copy in a password manager – GitHub will not show them again).
   * *Variables:* `ALLOWED_ORIGINS` = `https://<github-user>.github.io`, and `WORKERS_SUBDOMAIN` (first deploy only).
3. **Actions → Deploy API → Run workflow.** The log ends with the API base URL. Later pushes that touch `worker/`
   redeploy automatically.

The Cloudflare token lives only in GitHub's encrypted secrets – nobody else (including Claude) ever needs to see it.
The workflow already runs inside `api/`. GitHub Pages publishes the whole repo, so `api/` will be visible on the web; it contains no secrets (those live in GitHub/Cloudflare), but keep it that way.

## 3. Use it from the game

The game reads the API address from `config.js` (`window.BONDAM_API`); `js/net.js` holds the session, cloud
save and run submission, `js/social.js` the league, friends, challenge, team and account pages. Without an
address, or without signing in, everything online is hidden and the game plays solo with a local save.

## API

| Call | Body | Success | Errors |
|---|---|---|---|
| `POST /api/register` | `{username, pw}` | 201 `{token, user}` | 400 invalid_username / invalid_password_hash, 409 username_taken, 429 too_many_attempts |
| `POST /api/login` | `{username, pw}` | 200 `{token, user}` | 401 invalid_credentials, 429 too_many_attempts |
| `GET /api/me` | `Authorization: Bearer <token>` | 200 `{user, token?}` (fresh token when the old one is half-expired) | 401 unauthorized |
| `POST /api/logout-all` | Bearer | 200 `{ok}` – signs out every device | 401 |
| `GET /api/health` | – | 200 `{ok:true}` | – |

Every route below needs `Authorization: Bearer <token>`.

| Call | Body / query | Success | Notable errors |
|---|---|---|---|
| `POST /api/run/start` | `{kind:'free', seed?, mods?}` \| `{kind:'daily'}` \| `{kind:'challenge', code}` | `{run, seed, mods, day}` | 400 invalid_kind / invalid_mods, 404/410 challenge |
| `POST /api/run/finish` | `{run, dist}` | `{best, rank, week, streak, daily?, challenge?, result?}` | 400 invalid_run / run_expired, 409 run_already_counted, 422 implausible_run |
| `GET /api/leaderboard?board=all\|daily` | – | top 20 + `me {best, rank}` | |
| `GET /api/league` | – | this week's group, division, end time | |
| `GET /api/profile` | – | streak, shields, division, team, today's daily seed | |
| `POST /api/streak/shield` | – | `{shields}` (max 2) | 409 shield_limit |
| `GET` / `POST /api/progress` | `{data, base}` (base = version you started from) | `{data, version}` / `{version}` | 409 version_conflict (returns the current copy), 413 save_too_large |
| `GET /api/friends`, `POST /api/friends`, `POST /api/friends/remove` | `{username}` | friend list with best and week distance | 404 user_not_found, 409 friend_limit (50) |
| `GET /api/users/search?q=` | prefix, 2+ chars | up to 10 usernames | |
| `GET` / `POST /api/challenges` | `{result}` (from a finished run) or `{mods?}`, `invite?: [usernames]` | my open challenges / `{code, seed, mods, expires_at}` | 429 (10 per day) |
| `GET /api/challenges/:code`, `POST /api/challenges/:code/join` | – | standings | 404, 410 challenge_expired |
| `GET /api/teams/me`, `POST /api/teams`, `POST /api/teams/join`, `POST /api/teams/leave`, `GET /api/teams/top` | `{name}` / `{code}` | team with members and weekly total | 409 team_name_taken / team_full (20) |

Usernames: 3–20 letters, digits or `_`, unique ignoring case. Sessions last 30 days.

## How passwords are protected

1. **In the browser:** `pw = PBKDF2-SHA256(password, salt = "bondam-run:v1:" + username, 120 000 rounds)`.
   The plain password never leaves the device.
2. **In the Worker:** the stored value is `HMAC-SHA256(PEPPER, randomSalt + ":" + pw)`.
3. **Why two layers?** The value the browser sends *is* effectively the password – whoever has it can log in.
   Storing it as-is would make a database leak equal to a password leak. The per-user salt and the secret pepper
   (kept in Worker secrets, not in D1) mean a stolen database cannot even be used to test guesses.
4. **Why the slow hashing is in the browser:** the free plan allows ~10 ms of CPU per request, too little for a
   server-side PBKDF2/bcrypt. Players' devices do the heavy part instead. `pw_algo` is stored per user, so on a
   paid plan you can switch to a heavier server hash and upgrade users silently at their next login.
5. Also: constant-time comparisons, identical answers for "wrong password" and "no such user", 8 failed logins
   per username / 30 per IP per 15 minutes, 5 sign-ups per IP per hour, CORS limited to your origin, request
   bodies capped at 2 KB, sessions can be revoked with `logout-all`.

Not included on purpose (keep it simple): password reset / email, changing username or password.
Players who forget a password currently need manual help – tell me if you want a recovery-code flow.

## Free-plan budget (limits as I know them – confirm on Cloudflare's pricing pages)

| Service | Free allowance | What the game uses |
|---|---|---|
| Workers | 100 000 requests/day, 10 ms CPU each | 2 calls per signed-in run (start + finish) plus menu reads; a few hundred µs CPU each |
| D1 | 5 M rows read/day, 100 k rows written/day, 5 GB | register ≈ 2 writes; login ≈ 3 reads + 1–2 writes; a run ≈ 5–250 reads (each rank count stops at 100) + 2–5 writes; cloud save 1 write, only when the save changed |
| KV | 100 k reads/day, **1 000 writes/day** | not used |

The free plan never bills you; if a limit is hit, requests simply fail until the daily reset. At about 3 writes per
run the write allowance covers roughly 30 000 signed-in runs a day.

## How the game features work

```mermaid
sequenceDiagram
  participant G as Game (browser)
  participant W as Worker
  participant D as D1
  G->>W: POST /api/run/start {kind, seed | code}
  W-->>G: signed run token (user, kind, day, seed, start time)
  Note over G: player runs; layout comes from the seed
  G->>W: POST /api/run/finish {run, dist}
  W->>W: check signature, owner, dist <= 110 m/s x elapsed + 30
  W->>D: move profiles.last_run_t forward (refuses a replayed token)
  W->>D: batch: best scores, weekly league, challenge entry, team total
  W-->>G: best, ranks, league place, streak, result token
```

* **No write when a run starts.** The run token is signed with `SESSION_SECRET` under its own prefix, so it can
  never pass as a session token. A token is spent when `profiles.last_run_t` moves past its start time.
* **Seeded layouts.** The game derives every obstacle row from `(seed, row number)`, so a Daily Tawa or a challenge
  is the same layout on every device. The daily seed is FNV-1a of `daily:<UTC day>` on both sides.
* **Bounded reads.** Ranks are counted with `LIMIT 100` and shown as "100+" beyond that. League groups are assigned
  from a counter row (`league_counters`) and team totals are kept in `team_weekly`, so no request scans every player.
  Top-20 boards and the top-teams list are cached in the Worker isolate for 60/120 seconds.
* **Weekly leagues.** Bronze to Diamond in groups of 30. A player's first run of a week settles last week: top 5 of a
  group of 10+ move up, bottom 5 move down.
* **Streaks.** One finished run per UTC day. A shield (bought with GC in the game, at most 2) covers one missed day.
* **Cloud save.** Versioned optimistic writes: a device sends the version it started from; on a conflict the game
  merges (it keeps the larger value of each counter) and retries. A merge can return GC spent on another device in
  the meantime; conflicts need two devices playing at once.
* **Trust.** Scores, GC and team-chest claims come from the browser. The server rejects impossible distances and
  replays, not a carefully faked plausible run.
* Old Daily Tawa rows (older than 14 days) are deleted opportunistically, like the login counters.

## Local development and tests

```bash
cp worker/.dev.vars.example worker/.dev.vars
npm run dev:setup      # creates the local D1 tables (on disk, no Cloudflare account needed)
npm run dev            # worker on http://localhost:8787      (terminal 1)
npm test               # 76 end-to-end checks                  (terminal 2)
```

On Windows on ARM, npm cannot install `workerd` for arm64 Node. Install wrangler once with the x64 binary
(`npm i wrangler@4 --cpu=x64` in a scratch folder; it runs under x64 emulation), start the worker with
`node <scratch>/node_modules/wrangler/bin/wrangler.js dev -c <full path>/worker/wrangler.dev.toml --port 8787`,
and set `WRANGLER_JS=<scratch>/node_modules/wrangler/bin/wrangler.js` before `npm test`.
