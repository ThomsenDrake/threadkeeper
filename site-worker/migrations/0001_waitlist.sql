CREATE TABLE waitlist (
  email TEXT NOT NULL PRIMARY KEY COLLATE NOCASE,
  name TEXT,
  role TEXT CHECK (role IN ('developer', 'team', 'power-user')),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ', 'now'))
);
