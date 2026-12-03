-- Migration: Create private player accounts & per-player analytics storage
CREATE TABLE IF NOT EXISTS players (
  player_key TEXT PRIMARY KEY,
  player_name TEXT NOT NULL,
  salt TEXT NOT NULL,
  pin_hash TEXT NOT NULL,
  sessions_count INTEGER NOT NULL DEFAULT 0,
  modules_json TEXT NOT NULL DEFAULT '{}',
  runs_json TEXT NOT NULL DEFAULT '[]',
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  updated_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);

CREATE TABLE IF NOT EXISTS internal_secrets (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL
);
