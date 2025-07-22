-- +goose Up
-- +goose StatementBegin
CREATE TABLE IF NOT EXISTS workspaces (
  id SERIAL PRIMARY KEY,
  name VARCHAR(50) NOT NULL,
	description VARCHAR(500),
	color_theme VARCHAR(50) NOT NULL,
	color_mode INTEGER DEFAULT 0, -- 0:System, 1:Light, 2:Dark
  deleted BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  created_by_id INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS workspace_config (
	workspace_id INTEGER PRIMARY KEY,
	config JSONB NOT NULL -- validate this JSON
);

CREATE TABLE IF NOT EXISTS users_workspaces_relation (
  user_id INTEGER NOT NULL,
  workspace_id INTEGER NOT NULL,
  deleted BOOLEAN DEFAULT false,
	PRIMARY KEY (user_id, workspace_id)
);

CREATE TABLE IF NOT EXISTS workspace_invites (
  workspace_id INTEGER NOT NULL,
  email VARCHAR(50) NOT NULL,
  status INTEGER NOT NULL DEFAULT 0, -- 0=pending, 1=accepted, -1=rejected
	created_by_id INTEGER NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
	PRIMARY KEY (workspace_id, email)
);

ALTER TABLE ONLY users_workspaces_relation ADD CONSTRAINT fk_users_workspace_relation_user FOREIGN KEY (user_id) REFERENCES users(id);
ALTER TABLE ONLY users_workspaces_relation ADD CONSTRAINT fk_users_workspace_relation_workspace FOREIGN KEY (workspace_id) REFERENCES workspaces(id);

ALTER TABLE ONLY workspaces ADD CONSTRAINT fk_workspaces_created_by_user FOREIGN KEY (created_by_id) REFERENCES users(id) ON UPDATE CASCADE ON DELETE CASCADE;
-- +goose StatementEnd

-- +goose Down
-- +goose StatementBegin
DROP TABLE IF EXISTS workspaces CASCADE;
DROP TABLE IF EXISTS workspace_config CASCADE;
DROP TABLE IF EXISTS workspace_invites CASCADE;
DROP TABLE IF EXISTS users_workspaces_relation CASCADE;
-- +goose StatementEnd
