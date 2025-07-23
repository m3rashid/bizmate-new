-- name: CreateDriveFolder :exec
INSERT INTO drive_nodes (
	name,
	type,
	parent_id,
	created_by,
	workspace_id
) VALUES ($1, 'folder', $2, $3, $4);

-- name: CreateDriveFile :exec
INSERT INTO drive_nodes (
	name,
	type,
	size,
	url_path,
	file_type,
	parent_id,
	created_by,
	workspace_id
) VALUES ($1, 'file', $2, $3, $4, $5, $6, $7);

-- name: PaginateDriveNodesRoot :many
SELECT * FROM drive_nodes WHERE parent_id IS NULL AND workspace_id = $1 AND deleted = false LIMIT $2 OFFSET $3;

-- name: PaginateDriveNodesByParentId :many
SELECT * FROM drive_nodes WHERE parent_id = $1 AND workspace_id = $2 AND deleted = false LIMIT $3 OFFSET $4;

-- name: PaginateTrashDriveNodes :many
SELECT * FROM drive_nodes WHERE workspace_id = $1 AND deleted = true LIMIT $2 OFFSET $3;

-- name: PaginateTrashDriveNodesByParentId :many
SELECT * FROM drive_nodes WHERE parent_id = $1 AND workspace_id = $2 AND deleted = true LIMIT $3 OFFSET $4;

-- name: DeleteDriveNode :exec
UPDATE drive_nodes SET deleted = true WHERE id = $1 AND workspace_id = $2;

-- name: RestoreDriveNode :exec
UPDATE drive_nodes SET deleted = false WHERE id = $1 AND workspace_id = $2;
