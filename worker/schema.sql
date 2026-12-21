-- Shared sets for the study guide. Run once: npx wrangler d1 execute yonsei-kli-shared --remote --file=./schema.sql
CREATE TABLE IF NOT EXISTS sets (
  id TEXT PRIMARY KEY,
  mode TEXT NOT NULL,          -- read, listen or write
  lv INTEGER NOT NULL,         -- 4 or 5
  ch INTEGER NOT NULL,         -- chapter number
  title TEXT NOT NULL,
  kind TEXT NOT NULL DEFAULT '',
  by_name TEXT NOT NULL,       -- the name the sharer typed
  created_at INTEGER NOT NULL, -- ms since 1970
  hash TEXT NOT NULL UNIQUE,   -- SHA-256 of data, so the same set isn't stored twice
  token_hash TEXT NOT NULL,    -- SHA-256 of the sharer's delete token
  audio INTEGER NOT NULL DEFAULT 0, -- listening sets: lines 0..audio-1 have an MP3 in R2
  data TEXT NOT NULL           -- the set as JSON
);
CREATE INDEX IF NOT EXISTS sets_by_chapter ON sets (mode, lv, ch, created_at DESC);
