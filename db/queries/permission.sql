-- name: GetUserBarePermissions :many
SELECT * FROM bare_permissions WHERE user_id = $1 AND workspace_id = $2;

-- name: AddBarePermissionToUser :exec
INSERT INTO bare_permissions (
	id,
	user_id,
	workspace_id,
	object_type,
	object_id,
	level
) VALUES ($1, $2, $3, $4, $5, $6);

-- name: RemoveBarePermissionFromUser :exec
DELETE FROM bare_permissions WHERE user_id = $1 AND workspace_id = $2 AND level = $3 AND object_type = $4 AND object_id = $5;
