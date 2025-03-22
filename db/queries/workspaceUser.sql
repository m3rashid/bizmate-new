-- name: AddUserToWorkspace :exec
INSERT INTO users_workspaces_relation (
	user_id,
	workspace_id,
	deleted
) VALUES ($1, $2, false)
ON CONFLICT (user_id, workspace_id) DO UPDATE SET deleted = false;

-- name: RemoveUserFromWorkspace :exec
UPDATE users_workspaces_relation 
	SET deleted = true 
	WHERE user_id = $1 AND workspace_id = $2;

-- name: PaginateUsersInWorkspace :many
SELECT 
	users.id,
	users.name,
	users.email,
	users.provider,
	users.deactivated,
	users.created_at,
	roles.id AS role_id,
	roles.name AS role_name
FROM users
INNER JOIN users_workspaces_relation 
	ON users.id = users_workspaces_relation.user_id
FULL OUTER JOIN roles_users_relation
	ON users.id = roles_users_relation.user_id
FULL OUTER JOIN roles
	ON roles.id = roles_users_relation.role_id
WHERE users_workspaces_relation.workspace_id = $1 AND users.deleted = false AND users_workspaces_relation.deleted = false
ORDER BY users.id DESC LIMIT $2 OFFSET $3;

-- name: GetAllUsersInWorkspaceCount :one
SELECT COUNT(users.id) FROM users
	INNER JOIN users_workspaces_relation 
	ON users.id = users_workspaces_relation.user_id
	WHERE users_workspaces_relation.workspace_id = $1 AND users.deleted = false;
