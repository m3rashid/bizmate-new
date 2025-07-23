-- +goose Up
-- +goose StatementBegin
CREATE TABLE IF NOT EXISTS drive_nodes (
	id SERIAL PRIMARY KEY,
	name TEXT NOT NULL,
	size INTEGER DEFAULT 0,
	url_path TEXT DEFAULT NULL, -- store it irrespective of the s3 bucket name
	type VARCHAR(50) NOT NULL CHECK(type IN ('file', 'folder')),
	file_type VARCHAR(50) DEFAULT NULL,
	deleted BOOLEAN DEFAULT false,
	parent_id INTEGER DEFAULT NULL,
	created_by INTEGER NOT NULL,
	workspace_id INTEGER NOT NULL,
	created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE drive_nodes ADD CONSTRAINT fk_drive_nodes_created_by FOREIGN KEY (created_by) REFERENCES users(id);
ALTER TABLE drive_nodes ADD CONSTRAINT fk_drive_nodes_workspace FOREIGN KEY (workspace_id) REFERENCES workspaces(id);
ALTER TABLE drive_nodes ADD CONSTRAINT fk_drive_nodes_parent FOREIGN KEY (parent_id) REFERENCES drive_nodes(id);
-- +goose StatementEnd

-- +goose Down
-- +goose StatementBegin
DROP TABLE IF EXISTS drive_nodes CASCADE;
-- +goose StatementEnd
