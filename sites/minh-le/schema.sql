CREATE TABLE IF NOT EXISTS traffic_events (
  event_id TEXT PRIMARY KEY,
  occurred_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  host TEXT NOT NULL,
  path TEXT NOT NULL,
  visitor_id TEXT NOT NULL,
  session_id TEXT NOT NULL,
  ip TEXT NOT NULL,
  country TEXT NOT NULL,
  city TEXT NOT NULL,
  source TEXT NOT NULL,
  source_basis TEXT NOT NULL,
  referrer_host TEXT NOT NULL,
  utm_source TEXT NOT NULL,
  utm_medium TEXT NOT NULL,
  utm_campaign TEXT NOT NULL,
  utm_content TEXT NOT NULL,
  utm_term TEXT NOT NULL,
  is_bot INTEGER NOT NULL DEFAULT 0,
  is_test INTEGER NOT NULL DEFAULT 0,
  user_agent TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS traffic_time ON traffic_events(occurred_at);
CREATE INDEX IF NOT EXISTS traffic_host_time ON traffic_events(host, occurred_at);
CREATE INDEX IF NOT EXISTS traffic_ip_time ON traffic_events(ip, occurred_at);
CREATE TABLE IF NOT EXISTS traffic_sites (host TEXT PRIMARY KEY, enabled_at TEXT NOT NULL);
