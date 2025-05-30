-- name: CreateFeedback :exec
INSERT INTO feedbacks (
	user_id,
	workspace_id,
	email,
	name,
	feedback,
	route
) VALUES ($1, $2, $3, $4, $5, $6);
