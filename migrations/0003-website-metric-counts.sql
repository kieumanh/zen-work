CREATE TABLE IF NOT EXISTS website_metric_counts (
  day TEXT NOT NULL,
  event TEXT NOT NULL,
  tally INTEGER NOT NULL DEFAULT 0 CHECK (tally >= 0),
  PRIMARY KEY (day, event)
);
