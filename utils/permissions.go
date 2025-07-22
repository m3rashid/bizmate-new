package utils

import (
	"bizmate/repository"
	"context"
)

type UserPermissionObject struct {
	ObjectID int32                      `json:"object_id"`
	Level    repository.PermissionLevel `json:"level"`
}

type UserPermissions map[repository.ObjectType][]UserPermissionObject

func GetUserPermissionsHelper(ctx context.Context, userId int32, workspaceId int32) (UserPermissions, error) {
	pgConn, err := GetPostgresDB()
	if err != nil {
		return nil, err
	}

	queries := repository.New(pgConn)
	roles, err := queries.GetRolesByUserId(ctx, repository.GetRolesByUserIdParams{
		UserID:      userId,
		WorkspaceID: workspaceId,
	})
	if err != nil {
		return nil, err
	}

	barePermissions, err := queries.GetUserBarePermissions(ctx, repository.GetUserBarePermissionsParams{
		UserID:      userId,
		WorkspaceID: workspaceId,
	})
	if err != nil {
		return nil, err
	}

	permissions := UserPermissions{}

	for _, barePermission := range barePermissions {
		var oid int32
		if barePermission.ObjectID != nil {
			oid = *barePermission.ObjectID
		}

		if _, ok := permissions[barePermission.ObjectType]; !ok {
			permissions[barePermission.ObjectType] = []UserPermissionObject{}
		}

		permObj := UserPermissionObject{Level: barePermission.Level}
		if oid != 0 {
			permObj.ObjectID = oid
		}

		permissions[barePermission.ObjectType] = append(permissions[barePermission.ObjectType], permObj)
	}

	for _, role := range roles {
		for _, permission := range role.Permissions {
			if _, ok := permissions[permission.ObjectType]; !ok {
				permissions[permission.ObjectType] = []UserPermissionObject{}
			}

			permObj := UserPermissionObject{Level: permission.Level}
			if permission.ObjectID != 0 {
				permObj.ObjectID = permission.ObjectID
			}

			permissions[permission.ObjectType] = append(permissions[permission.ObjectType], permObj)
		}
	}

	// merge permissions such that the highest level is kept
	mergedPermissions := UserPermissions{}

	for objectType, permissions := range permissions {
		highestLevel := repository.PermissionLevelNone

		for _, permission := range permissions {
			if permission.ObjectID == 0 && permission.Level > highestLevel {
				highestLevel = permission.Level
			}
		}

		if highestLevel != repository.PermissionLevelNone {
			mergedPermissions[objectType] = []UserPermissionObject{{Level: highestLevel}}
		}
	}

	return mergedPermissions, nil
}
