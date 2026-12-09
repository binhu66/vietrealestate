-- Apply once to existing analytics databases after schema.sql.
ALTER TABLE traffic_events ADD COLUMN region TEXT NOT NULL DEFAULT '';
ALTER TABLE traffic_events ADD COLUMN latitude REAL;
ALTER TABLE traffic_events ADD COLUMN longitude REAL;
ALTER TABLE traffic_events ADD COLUMN geo_source TEXT NOT NULL DEFAULT 'unknown';
