CREATE TABLE IF NOT EXISTS crew_invites (team_id TEXT NOT NULL, from_id TEXT NOT NULL, to_id TEXT NOT NULL, created_at INTEGER NOT NULL, PRIMARY KEY (team_id, to_id));
CREATE INDEX IF NOT EXISTS crew_invites_to ON crew_invites (to_id);
