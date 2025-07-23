-- +goose Up
-- +goose StatementBegin
CREATE TABLE IF NOT EXISTS in_app_notifications (
	id SERIAL PRIMARY KEY,
	user_id INT NOT NULL,
	workspace_id INT NOT NULL,
	title VARCHAR(255) NOT NULL,
	message TEXT DEFAULT NULL,
	read BOOLEAN NOT NULL DEFAULT FALSE,
	action_url VARCHAR(255) DEFAULT NULL,
	action_text VARCHAR(255) DEFAULT NULL,
	action_icon VARCHAR(255) DEFAULT NULL,
	created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
	updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE in_app_notifications ADD CONSTRAINT fk_in_app_notifications_user_id FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE;
ALTER TABLE in_app_notifications ADD CONSTRAINT fk_in_app_notifications_workspace_id FOREIGN KEY (workspace_id) REFERENCES workspaces(id) ON DELETE CASCADE;
-- +goose StatementEnd

-- +goose Down
-- +goose StatementBegin
DROP TABLE IF EXISTS in_app_notifications CASCADE;
-- +goose StatementEnd
