CREATE TABLE IF NOT EXISTS comment_submissions (
  request_id TEXT PRIMARY KEY,
  comment_id TEXT NOT NULL,
  fingerprint TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  notified_at INTEGER
);
