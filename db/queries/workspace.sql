-- name: GetCurrentUserWorkspaces :many
SELECT * FROM workspaces
WHERE deleted = FALSE AND
id IN (
	SELECT workspace_id FROM users_workspaces_relation
	WHERE user_id = $1 AND deleted = FALSE
);

-- name: CreateWorkspace :one
INSERT INTO workspaces (
	name,
	color_theme,
	color_mode,
	description,
	created_by_id
) VALUES ($1, $2, $3, $4, $5) RETURNING id;

-- name: GetWorkspaceById :one
SELECT * FROM workspaces WHERE id = $1 AND deleted = FALSE LIMIT 1;

-- name: DeleteWorkspaceById :one
UPDATE workspaces SET deleted = TRUE WHERE id = $1 RETURNING *;

-- name: UpdateWorkspaceSettings :exec
UPDATE workspaces 
SET 
	name = COALESCE($2, name),
	color_theme = COALESCE($3, color_theme),
	color_mode = COALESCE($4, color_mode),
	description = COALESCE($5, description)
WHERE id = $1 AND deleted = FALSE;
