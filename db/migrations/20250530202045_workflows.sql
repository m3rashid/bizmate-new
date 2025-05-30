-- +goose Up
-- +goose StatementBegin
CREATE TABLE IF NOT EXISTS workflows (
  id SERIAL PRIMARY KEY,
  deleted BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  workspace_id INTEGER NOT NULL,
  created_by_id INTEGER NOT NULL,
  name VARCHAR(50) NOT NULL,
  description VARCHAR(500) NOT NULL,
  status TEXT NOT NULL,
  trigger_type INTEGER NOT NULL,
  action_type VARCHAR(50) NOT NULL,
	nodes JSONB NOT NULL DEFAULT '[]'::JSONB,
	edges JSONB NOT NULL DEFAULT '[]'::JSONB,
	variables JSONB NOT NULL DEFAULT '[]'::JSONB -- would contain data for the workflow to use
	-- this table and data structure has not been finalized yet: might change
);

ALTER TABLE ONLY workflows ADD CONSTRAINT fk_workflows_workspace FOREIGN KEY (workspace_id) REFERENCES workspaces(id) ON UPDATE CASCADE ON DELETE CASCADE;
ALTER TABLE ONLY workflows ADD CONSTRAINT fk_workflows_created_by_user FOREIGN KEY (created_by_id) REFERENCES users(id) ON UPDATE CASCADE ON DELETE CASCADE;
-- +goose StatementEnd

-- +goose Down
-- +goose StatementBegin
DROP TABLE IF EXISTS workflows CASCADE;
-- +goose StatementEnd
