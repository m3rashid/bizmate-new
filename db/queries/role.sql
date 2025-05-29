-- name: CreateRole :exec
INSERT INTO roles (
	id,
	name,
	description,
	permissions,
	workspace_id,
	created_by_id
) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id;

-- name: GetRoleById :one
SELECT * FROM roles WHERE id = $1 AND workspace_id = $2;

-- name: GetAllRolesByWorkspaceId :many
SELECT * FROM roles WHERE workspace_id = $1 ORDER BY id DESC;

-- name: GetRolesByWorkspaceIdCount :one
SELECT COUNT(id) FROM roles WHERE workspace_id = $1;

-- name: UpdateRole :exec
UPDATE roles SET
	name = $2,
	description = $3,
	permissions = $4
WHERE id = $1 AND workspace_id = $5;

-- name: DeleteRole :exec
DELETE FROM roles WHERE id = $1 AND workspace_id = $2;

-- name: AddUserToRole :exec
INSERT INTO roles_users_relation (
	role_id,
	user_id,
	workspace_id
) VALUES ($1, $2, $3);

-- name: RemoveUserFromRole :exec
DELETE FROM roles_users_relation WHERE role_id = $1 AND user_id = $2 AND workspace_id = $3;

-- name: GetRoleUsers :many
SELECT * FROM roles_users_relation WHERE role_id = $1 AND workspace_id = $2;

-- name: GetRolesByUserId :many
SELECT * FROM roles WHERE id IN (SELECT role_id FROM roles_users_relation r WHERE r.user_id = $1 AND r.workspace_id = $2);
