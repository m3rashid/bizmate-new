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
	slug,
	color,
	description,
	created_by_id
) VALUES ($1, $2, $3, $4, $5) RETURNING id;

-- name: UpdateWorkspace :one
UPDATE workspaces 
SET 
	name = COALESCE($2, name),
	slug = COALESCE($3, slug),
	color = COALESCE($4, color),
	description = COALESCE($5, description)
WHERE id = $1 AND deleted = FALSE 
RETURNING *;


-- name: GetWorkspaceById :one
SELECT * FROM workspaces WHERE id = $1 AND deleted = FALSE;

-- name: DeleteWorkspaceById :one
UPDATE workspaces SET deleted = TRUE WHERE id = $1 RETURNING *;
