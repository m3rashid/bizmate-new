-- name: CreateWorkflow :exec
INSERT INTO workflows (
	workspace_id,
	created_by_id,
	name,
	description,
	status,
	trigger_type,
	action_type,
	nodes,
	edges,
	variables
) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10);

-- name: UpdateWorkflow :exec
UPDATE workflows SET
	name = $2,
	description = $3,
	status = $4,
	trigger_type = $5,
	action_type = $6,
	nodes = $7,
	edges = $8,
	variables = $9
WHERE id = $1;

-- name: GetWorkflowById :one
SELECT * FROM workflows WHERE id = $1;

-- name: PaginateWorkflows :many
SELECT * FROM workflows WHERE workspace_id = $1 LIMIT $2 OFFSET $3;


