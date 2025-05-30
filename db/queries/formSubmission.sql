-- name: CreateFormSubmission :exec
INSERT INTO form_submissions (
	id,
	form_id,
	submitted_by_id,
	device_ip,
	device_user_agent,
	workspace_id,
	response
) VALUES ($1, $2, $3, $4, $5, $6, $7);

-- name: GetFormSubmissionById :one
SELECT * FROM form_submissions WHERE id = $1;

-- name: PaginateFormSubmissions :many
SELECT * FROM form_submissions WHERE form_id = $1 LIMIT $2 OFFSET $3;
