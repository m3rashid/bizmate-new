-- +goose Up
-- +goose StatementBegin
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(50) NOT NULL,
  email VARCHAR(50) UNIQUE NOT NULL,
  provider TEXT NOT NULL CHECK(provider IN ('google', 'credentials', 'github')),
  password TEXT NOT NULL,
  refresh_token TEXT NOT NULL,
  deleted BOOLEAN DEFAULT false,
  deactivated BOOLEAN DEFAULT false,
	avatar_url TEXT, -- nullable
	oauth_username TEXT, -- nullable
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS user_config (
	user_id INTEGER PRIMARY KEY,
	config JSONB NOT NULL -- validate this JSON
);

CREATE TABLE IF NOT EXISTS password_reset (
	id SERIAL PRIMARY KEY,
	email VARCHAR(50) UNIQUE NOT NULL,
	reset_token VARCHAR(50) NOT NULL,
	attempt_count INTEGER NOT NULL DEFAULT 0,
	created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS email_verification (
	id SERIAL PRIMARY KEY,
	email VARCHAR(50) NOT NULL,
	verification_token VARCHAR(50) NOT NULL,
	created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
-- +goose StatementEnd

-- +goose Down
-- +goose StatementBegin
DROP TABLE IF EXISTS users CASCADE;
DROP TABLE IF EXISTS user_config CASCADE;
DROP TABLE IF EXISTS password_reset CASCADE;
DROP TABLE IF EXISTS email_verification CASCADE;
-- +goose StatementEnd
