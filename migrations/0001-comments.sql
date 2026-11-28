CREATE TABLE IF NOT EXISTS article_comments (
  id TEXT PRIMARY KEY,
  article TEXT NOT NULL,
  name TEXT NOT NULL,
  body TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  approved_at INTEGER,
  reply TEXT,
  moderator_hash TEXT NOT NULL,
  moderator_expires INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS article_comments_public
  ON article_comments(article, approved_at DESC, id DESC)
  WHERE approved_at IS NOT NULL;
