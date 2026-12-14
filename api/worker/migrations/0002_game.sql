-- Bondam Run: game data (cloud save, scores, leagues, friends, challenges, teams).
-- Day = floor(unix_seconds / 86400) in UTC. Week = floor((day + 3) / 7), so weeks start on Monday.

CREATE TABLE IF NOT EXISTS profiles (
  user_id     TEXT PRIMARY KEY REFERENCES users(id),
  division    INTEGER NOT NULL DEFAULT 0,   -- 0 Bronze .. 4 Diamond
  streak      INTEGER NOT NULL DEFAULT 0,   -- consecutive days with a finished run
  streak_day  INTEGER NOT NULL DEFAULT 0,
  shields     INTEGER NOT NULL DEFAULT 0,   -- each one forgives a single missed day
  last_run_t  INTEGER NOT NULL DEFAULT 0,   -- start time (ms) of the last accepted run; stops token replay
  team_id     TEXT
);
CREATE INDEX IF NOT EXISTS profiles_team ON profiles(team_id) WHERE team_id IS NOT NULL;

CREATE TABLE IF NOT EXISTS progress (
  user_id     TEXT PRIMARY KEY REFERENCES users(id),
  data        TEXT NOT NULL,                -- the game's save object as JSON
  version     INTEGER NOT NULL,             -- bumped on every write; clients send the version they started from
  updated_at  INTEGER NOT NULL
);

-- Best distance per board: 'all' (all time) or 'd:<day>' (Daily Tawa).
CREATE TABLE IF NOT EXISTS scores (
  board       TEXT NOT NULL,
  user_id     TEXT NOT NULL REFERENCES users(id),
  best        INTEGER NOT NULL,
  updated_at  INTEGER NOT NULL,
  PRIMARY KEY (board, user_id)
);
CREATE INDEX IF NOT EXISTS scores_rank ON scores(board, best DESC);

-- Weekly league standing: total distance run this week inside a bucket of about 30 players.
CREATE TABLE IF NOT EXISTS weekly (
  user_id     TEXT NOT NULL REFERENCES users(id),
  week        INTEGER NOT NULL,
  division    INTEGER NOT NULL,
  bucket      TEXT NOT NULL,                -- "<division>:<n>"
  dist        INTEGER NOT NULL DEFAULT 0,
  runs        INTEGER NOT NULL DEFAULT 0,
  best        INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (user_id, week)
);
CREATE INDEX IF NOT EXISTS weekly_bucket ON weekly(week, bucket, dist DESC);

-- Players placed so far per (week, division); assigns buckets without counting rows.
CREATE TABLE IF NOT EXISTS league_counters (
  week        INTEGER NOT NULL,
  division    INTEGER NOT NULL,
  n           INTEGER NOT NULL,
  PRIMARY KEY (week, division)
);

CREATE TABLE IF NOT EXISTS friends (
  user_id     TEXT NOT NULL REFERENCES users(id),
  friend_id   TEXT NOT NULL REFERENCES users(id),
  created_at  INTEGER NOT NULL,
  PRIMARY KEY (user_id, friend_id)
);

CREATE TABLE IF NOT EXISTS challenges (
  id          TEXT PRIMARY KEY,
  code        TEXT NOT NULL UNIQUE,         -- short code used in share links
  owner       TEXT NOT NULL REFERENCES users(id),
  seed        INTEGER NOT NULL,             -- same seed = same obstacle layout for everyone
  mods        TEXT NOT NULL DEFAULT '',     -- comma list of mode keys, e.g. "fz,ol"
  created_at  INTEGER NOT NULL,
  expires_at  INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS challenge_entries (
  challenge_id TEXT NOT NULL REFERENCES challenges(id),
  user_id      TEXT NOT NULL REFERENCES users(id),
  best         INTEGER,                     -- NULL = invited or joined, not played yet
  updated_at   INTEGER NOT NULL,
  PRIMARY KEY (challenge_id, user_id)
);
CREATE INDEX IF NOT EXISTS challenge_entries_user ON challenge_entries(user_id);

CREATE TABLE IF NOT EXISTS teams (
  id          TEXT PRIMARY KEY,
  name        TEXT NOT NULL,
  name_lc     TEXT NOT NULL UNIQUE,
  code        TEXT NOT NULL UNIQUE,         -- invite code
  owner       TEXT NOT NULL REFERENCES users(id),
  created_at  INTEGER NOT NULL
);

-- Distance run for a team this week, added as members finish runs (no aggregation on read).
CREATE TABLE IF NOT EXISTS team_weekly (
  team_id     TEXT NOT NULL REFERENCES teams(id),
  week        INTEGER NOT NULL,
  dist        INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (team_id, week)
);
CREATE INDEX IF NOT EXISTS team_weekly_rank ON team_weekly(week, dist DESC);
