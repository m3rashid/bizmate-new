-- +goose Up
-- +goose StatementBegin
CREATE TABLE IF NOT EXISTS forms (
  id SERIAL PRIMARY KEY,
  deleted BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  workspace_id INTEGER NOT NULL,
  created_by_id INTEGER NOT NULL,
  title VARCHAR(50) NOT NULL,
  description VARCHAR(500) NOT NULL,
	form_body JSONB NOT NULL DEFAULT '[]'::JSONB,
  active BOOLEAN DEFAULT false,
	submit_text VARCHAR(50) DEFAULT 'Submit',
	cancel_text VARCHAR(50) DEFAULT 'Cancel',
  send_response_email BOOLEAN DEFAULT false,
  allow_anonymous_responses BOOLEAN DEFAULT true,
  allow_multiple_responses BOOLEAN DEFAULT false
);

CREATE TABLE IF NOT EXISTS form_submissions (
  id SERIAL PRIMARY KEY,
  form_id INTEGER NOT NULL,
  submitted_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  submitted_by_id INTEGER,
	device_ip VARCHAR(50),
	device_user_agent VARCHAR(500),
	workspace_id INTEGER NOT NULL,
  response JSONB NOT NULL DEFAULT '[]'::JSONB
);

ALTER TABLE ONLY forms ADD CONSTRAINT fk_forms_workspace FOREIGN KEY (workspace_id) REFERENCES workspaces(id) ON UPDATE CASCADE ON DELETE CASCADE;
ALTER TABLE ONLY forms ADD CONSTRAINT fk_forms_created_by_user FOREIGN KEY (created_by_id) REFERENCES users(id) ON UPDATE CASCADE ON DELETE CASCADE;

ALTER TABLE ONLY form_submissions ADD CONSTRAINT fk_form_submissions_form FOREIGN KEY (form_id) REFERENCES forms(id) ON UPDATE CASCADE ON DELETE CASCADE;
ALTER TABLE ONLY form_submissions ADD CONSTRAINT fk_form_submissions_submitted_by_user FOREIGN KEY (submitted_by_id) REFERENCES users(id) ON UPDATE CASCADE ON DELETE CASCADE;
ALTER TABLE ONLY form_submissions ADD CONSTRAINT fk_form_submissions_workspace FOREIGN KEY (workspace_id) REFERENCES workspaces(id) ON UPDATE CASCADE ON DELETE CASCADE;
-- +goose StatementEnd

-- +goose Down
-- +goose StatementBegin
DROP TABLE IF EXISTS forms CASCADE;
DROP TABLE IF EXISTS form_submissions CASCADE;
-- +goose StatementEnd
