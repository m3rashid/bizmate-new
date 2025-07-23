-- name: CreateInAppNotification :exec
INSERT INTO in_app_notifications (
	user_id,
	workspace_id,
	title,
	message,
	action_url,
	action_text,
	action_icon
) VALUES ($1, $2, $3, $4, $5, $6, $7);

-- name: GetUserInAppWorkspaceNotifications :many
SELECT * FROM in_app_notifications WHERE user_id = $1 AND workspace_id = $2 ORDER BY created_at DESC LIMIT $3 OFFSET $4;

-- name: UpdateInAppNotificationRead :exec
UPDATE in_app_notifications SET read = $1 WHERE id = $2;
