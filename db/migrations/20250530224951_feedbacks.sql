-- +goose Up
-- +goose StatementBegin
CREATE TABLE feedbacks (
    id SERIAL PRIMARY KEY,
    user_id INTEGER,
    workspace_id INTEGER,
    email VARCHAR(255) NOT NULL,
    name VARCHAR(255) NOT NULL,
    feedback TEXT NOT NULL,
    route VARCHAR(255) NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
-- +goose StatementEnd

-- +goose Down
-- +goose StatementBegin
DROP TABLE IF EXISTS feedbacks CASCADE;
-- +goose StatementEnd
