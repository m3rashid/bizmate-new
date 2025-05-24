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
	color,
	description,
	created_by_id
) VALUES ($1, $2, $3, $4) RETURNING id;

-- name: GetWorkspaceById :one
SELECT * FROM workspaces WHERE id = $1 AND deleted = FALSE;

-- name: DeleteWorkspaceById :one
UPDATE workspaces SET deleted = TRUE WHERE id = $1 RETURNING *;

-- name: UpdateWorkspace :one
UPDATE workspaces 
SET 
	name = COALESCE($2, name),
	color = COALESCE($3, color),
	description = COALESCE($4, description)
WHERE id = $1 AND deleted = FALSE 
RETURNING *;
