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
	refresh_token
) VALUES ($1, $2, $3, $4, $5) RETURNING *;
