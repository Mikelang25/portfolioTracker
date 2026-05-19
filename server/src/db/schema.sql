CREATE TABLE IF NOT EXISTS users (
  id        SERIAL PRIMARY KEY,
  email     TEXT UNIQUE NOT NULL,
  password  TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS positions (
  id            SERIAL PRIMARY KEY,
  user_id       INTEGER REFERENCES users(id) ON DELETE CASCADE,
  ticker        TEXT NOT NULL,
  shares        NUMERIC NOT NULL,
  cost_basis    NUMERIC NOT NULL,
  current_price NUMERIC NOT NULL DEFAULT 0,
  created_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS transactions (
  id            SERIAL PRIMARY KEY,
  user_id       INTEGER REFERENCES users(id) ON DELETE CASCADE,
  ticker        TEXT NOT NULL,
  trans_type    TEXT NOT NULL,
  shares		NUMERIC NOT NULL,
  price			NUMERIC NOT NULL DEFAULT 0,
  entry_date    DATE NOT NULL
);
