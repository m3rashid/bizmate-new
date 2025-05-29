package utils

import (
	"bizmate/repository"
	"context"
)

func GetUserPermissionsHelper(ctx context.Context, userId int32, workspaceId int32) (repository.RolePermissions, error) {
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

	permissions := repository.RolePermissions{}

	for _, barePermission := range barePermissions {
		var oid int32
		if barePermission.ObjectID != nil {
			oid = *barePermission.ObjectID
		}

		permissions = append(permissions, repository.SingleRolePermission{
			ObjectID:   oid,
			Level:      barePermission.Level,
			UserID:     barePermission.UserID,
			ObjectType: barePermission.ObjectType,
		})
	}

	for _, role := range roles {
		permissions = append(permissions, role.Permissions...)
	}

	return permissions, nil
}
