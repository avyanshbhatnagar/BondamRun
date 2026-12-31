CREATE TABLE IF NOT EXISTS friend_requests (from_id TEXT NOT NULL, to_id TEXT NOT NULL, created_at INTEGER NOT NULL, PRIMARY KEY (from_id, to_id));
CREATE INDEX IF NOT EXISTS friend_requests_to ON friend_requests (to_id);
