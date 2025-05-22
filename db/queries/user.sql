-- name: GetUserById :one
SELECT * FROM users WHERE deleted = false AND id = $1;

-- name: GetUserByEmail :one
SELECT * FROM users WHERE deleted = false AND email = $1;

-- name: CreateUser :one
INSERT INTO users (
	name,
	email,
	provider,
	password,
	avatar_url,
	refresh_token,
	oauth_username
) VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *;

-- name: CheckUserExistsForTheWorkspace :one
SELECT * from users_workspaces_relation WHERE user_id = $1 AND workspace_id = $2 AND deleted = false;
