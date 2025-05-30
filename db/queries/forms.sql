-- name: CreateForm :exec
INSERT INTO forms (
	id,
	workspace_id,
	created_by_id,
	title,
	description,
	active,
	send_response_email,
	allow_anonymous_responses,
	allow_multiple_responses,
	submit_text,
	cancel_text
) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11);

-- name: GetFormById :one
SELECT * FROM forms WHERE id = $1 AND deleted = false;

-- name: PaginateForms :many
SELECT
	id,
	created_at,
	workspace_id,
	created_by_id,
	title,
	active,
	description,
	send_response_email,
	allow_anonymous_responses,
	allow_multiple_responses,
	submit_text,
	cancel_text
FROM forms WHERE workspace_id = $1 AND deleted = false ORDER BY id DESC LIMIT $2 OFFSET $3;

-- name: UpdateForm :exec
UPDATE forms SET
	title = $2,
	description = $3,
	active = $4,
	send_response_email = $5,
	allow_anonymous_responses = $6,
	allow_multiple_responses = $7,
	submit_text = $8,
	cancel_text = $9
WHERE id = $1 AND deleted = false;

-- name: UpdateFormBody :exec
UPDATE forms SET form_body = $2 WHERE id = $1 AND deleted = false;

-- name: DeleteForm :exec
UPDATE forms SET deleted = true WHERE id = $1;
