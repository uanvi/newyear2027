CREATE TABLE IF NOT EXISTS totals (
  metric TEXT PRIMARY KEY,
  total INTEGER NOT NULL DEFAULT 0 CHECK (total >= 0)
) STRICT;

INSERT OR IGNORE INTO totals (metric) VALUES ('murr_view'), ('me_photo');
