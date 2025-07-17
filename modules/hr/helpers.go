package hr

import (
	"bizmate/repository"
)

const (
	delete_role                      = "delete_role"
	create_role                      = "create_role"
	update_role                      = "update_role"
	add_user_to_role                 = "add_user_to_role"
	remove_user_from_role            = "remove_user_from_role"
	add_bare_permission_to_user      = "add_bare_permission_to_user"
	remove_bare_permission_from_user = "remove_bare_permission_from_user"
)

type createRoleReqBody struct {
	Name        string                     `json:"name" validate:"required"`
	Description string                     `json:"description"`
	WorkspaceId int32                      `json:"workspaceId" validate:"required"`
	Permissions repository.RolePermissions `json:"permissions" validate:"required"`
}

type updateRoleReqBody struct {
	RoleId      int32                      `json:"roleId" validate:"required"`
	Name        string                     `json:"name" validate:"required"`
	Description string                     `json:"description"`
	WorkspaceId int32                      `json:"workspaceId" validate:"required"`
	Permissions repository.RolePermissions `json:"permissions" validate:"required"`
}

type addRemoveUserToRoleReqBody struct {
	UserId int32 `json:"userId" validate:"required"`
	RoleId int32 `json:"roleId" validate:"required"`
}

type deleteRoleReqBody struct {
	RoleId int32 `json:"roleId" validate:"required"`
}

type addBarePermissionReqBody struct {
	ObjectType repository.ObjectType      `json:"object_type" validate:"required"`
	ObjectId   int32                      `json:"object_id"`
	UserId     int32                      `json:"user_id" validate:"required"`
	Level      repository.PermissionLevel `json:"level" validate:"required"`
}

/* type SingleRolePermission struct {
	ObjectType ObjectType      `json:"object_type" validate:"required"`
	ObjectID   int32       `json:"object_id"`
	UserID     int32       `json:"user_id"`
	Level      PermissionLevel `json:"level" validate:"required"`
} */
