-- name: AddUserToWorkspace :exec
insert into users_workspaces_relation (
	user_id,
	workspace_id,
	deleted
) values ($1, $2, false)
on conflict (user_id, workspace_id) do update set deleted = false;

-- name: RemoveUserFromWorkspace :exec
update users_workspaces_relation 
	set deleted = true 
	where user_id = $1 and workspace_id = $2;

-- name: PaginateUsersInWorkspace :many
select 
	users.id,
	users.name,
	users.email,
	users.provider,
	users.deactivated,
	users.created_at,
	roles.id as role_id,
	roles.name as role_name
from users
inner join users_workspaces_relation 
	on users.id = users_workspaces_relation.user_id
full outer join roles_users_relation
	on users.id = roles_users_relation.user_id
full outer join roles
	on roles.id = roles_users_relation.role_id
where users_workspaces_relation.workspace_id = $1 and users.deleted = false and users_workspaces_relation.deleted = false
order by users.id desc limit $2 offset $3;

-- name: GetAllUsersInWorkspaceCount :one
select count(users.id) from users
	inner join users_workspaces_relation 
	on users.id = users_workspaces_relation.user_id
	where users_workspaces_relation.workspace_id = $1 and users.deleted = false;
