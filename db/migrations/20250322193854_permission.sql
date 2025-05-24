-- +goose Up
-- +goose StatementBegin
CREATE TABLE IF NOT EXISTS bare_permissions (
	id SERIAL PRIMARY KEY,
	object_type VARCHAR(50) NOT NULL,
	object_id INTEGER,
	user_id INTEGER NOT NULL,
	workspace_id INTEGER NOT NULL,
	level INTEGER NOT NULL DEFAULT 1 -- 1=none, 2=read, 4=write, 8=delete, 16=admin
);

CREATE TABLE IF NOT EXISTS roles (
	id SERIAL PRIMARY KEY,
	name VARCHAR(50) NOT NULL,
	description VARCHAR(500),
	permissions JSONB NOT NULL DEFAULT '[]'::JSONB,
	workspace_id INTEGER NOT NULL,
	created_at timestamp with time zone DEFAULT CURRENT_TIMESTAMP,
	created_by_id INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS roles_users_relation (
	role_id INTEGER NOT NULL,
	user_id INTEGER NOT NULL,
	workspace_id INTEGER NOT NULL,
	PRIMARY KEY (role_id, user_id, workspace_id)
);

ALTER TABLE ONLY bare_permissions ADD CONSTRAINT fk_bare_permissions_user FOREIGN KEY (user_id) REFERENCES users(id);
ALTER TABLE ONLY bare_permissions ADD CONSTRAINT fk_bare_permissions_workspace FOREIGN KEY (workspace_id) REFERENCES workspaces(id);

ALTER TABLE ONLY roles ADD CONSTRAINT fk_roles_created_by_user FOREIGN KEY (created_by_id) REFERENCES users(id) ON UPDATE CASCADE ON DELETE CASCADE;

ALTER TABLE ONLY roles_users_relation ADD CONSTRAINT fk_roles_users_relation_user FOREIGN KEY (user_id) REFERENCES users(id);
ALTER TABLE ONLY roles_users_relation ADD CONSTRAINT fk_roles_users_relation_role FOREIGN KEY (role_id) REFERENCES roles(id);
-- +goose StatementEnd

-- +goose Down
-- +goose StatementBegin
DROP TABLE IF EXISTS bare_permissions CASCADE;
DROP TABLE IF EXISTS roles CASCADE;
DROP TABLE IF EXISTS roles_users_relation CASCADE;
-- +goose StatementEnd
