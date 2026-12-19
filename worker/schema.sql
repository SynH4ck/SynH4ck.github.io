-- Rate limits for site-api (one table, rows expire through cleanup())
CREATE TABLE IF NOT EXISTS limits (
  k    TEXT PRIMARY KEY,   -- what is limited, e.g. contact:<ip or /64>
  last INTEGER NOT NULL,   -- unix time of the last accepted request
  n    INTEGER NOT NULL DEFAULT 1
);
CREATE INDEX IF NOT EXISTS limits_last ON limits(last);
