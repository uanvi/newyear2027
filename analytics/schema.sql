CREATE TABLE IF NOT EXISTS totals (
  metric TEXT PRIMARY KEY,
  total INTEGER NOT NULL DEFAULT 0 CHECK (total >= 0)
) STRICT;

INSERT OR IGNORE INTO totals (metric) VALUES ('murr_view'), ('me_photo');

CREATE TABLE IF NOT EXISTS country_totals (
  metric TEXT NOT NULL REFERENCES totals(metric),
  country TEXT NOT NULL CHECK (country GLOB '[A-Z][A-Z]'),
  total INTEGER NOT NULL CHECK (total >= 0),
  PRIMARY KEY (metric, country)
) STRICT;

-- Derive the historical balance instead of guessing countries for old events.
CREATE VIEW IF NOT EXISTS country_report AS
WITH breakdown AS (
  SELECT country, metric, total FROM country_totals
  UNION ALL
  SELECT 'legacy', t.metric, t.total - COALESCE(SUM(c.total), 0)
  FROM totals AS t LEFT JOIN country_totals AS c ON t.metric = c.metric
  GROUP BY t.metric, t.total
)
SELECT country,
       SUM(CASE WHEN metric = 'murr_view' THEN total ELSE 0 END) AS murr_view,
       SUM(CASE WHEN metric = 'me_photo' THEN total ELSE 0 END) AS me_photo
FROM breakdown
GROUP BY country
HAVING SUM(total) > 0;
