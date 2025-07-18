-- name: CreateWorkspaceInvite :exec
INSERT INTO workspace_invites (workspace_id, email, created_by_id) VALUES ($1, $2, $3);

-- name: DeleteWorkspaceInvite :exec
DELETE FROM workspace_invites WHERE workspace_id = $1 AND email = $2;

-- name: GetInviteById :one
SELECT * FROM workspace_invites WHERE workspace_id = $1 AND email = $2;

-- name: GetWorkspaceInviteByEmail :many
SELECT 
	workspaces.id AS workspace_id,
	workspaces.name AS workspace_name,
	workspace_invites.email AS email,
	workspace_invites.status AS status,
	workspace_invites.created_by_id AS created_by_id
FROM workspace_invites 
INNER JOIN workspaces ON workspace_invites.workspace_id = workspaces.id 
WHERE email = $1;

-- name: RevokeWorkspaceInvite :exec
DELETE FROM workspace_invites WHERE workspace_id = $1 AND email = $2;
