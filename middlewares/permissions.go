package middlewares

import (
	"bizmate/repository"
	"bizmate/utils"
	"net/http"
)

type CheckPermissionMiddlewareConfig struct {
	AllowWithoutWorkspace bool
	AllowWithoutUser      bool
	ObjectId              func(r *http.Request) int32
}

func CheckPermissionMiddleware(
	ObjectType repository.ObjectType,
	PermissionLevel repository.PermissionLevel,
	next http.Handler,
	config ...CheckPermissionMiddlewareConfig,
) http.Handler {
	permConfig := CheckPermissionMiddlewareConfig{}
	if len(config) > 0 {
		permConfig = config[0]
	}

	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		userId, workspaceId := utils.GetUserAndWorkspaceIdsOrZero(r)
		if userId == 0 {
			if permConfig.AllowWithoutUser {
				next.ServeHTTP(w, r)
				return
			}

			http.Error(w, "Unauthorized", http.StatusUnauthorized)
			return
		}

		if workspaceId == 0 {
			if permConfig.AllowWithoutWorkspace {
				next.ServeHTTP(w, r)
				return
			}

			http.Error(w, "Unauthorized", http.StatusUnauthorized)
			return
		}

		permissions, err := utils.GetUserPermissionsHelper(r.Context(), userId, workspaceId)
		if err != nil {
			http.Error(w, "Internal Server Error", http.StatusInternalServerError)
			return
		}

		permitted := false
		for _, permission := range permissions {
			if permission.ObjectType == repository.WorkspaceObjectType && permission.Level == repository.PermissionLevelAdmin {
				permitted = true
				break
			}

			// TODO: handle check for specific object id

			if ObjectType == permission.ObjectType && permission.Level&PermissionLevel == 0 {
				permitted = true
				break
			}
		}

		if !permitted {
			http.Error(w, "Unauthorized", http.StatusUnauthorized)
			return
		}

		next.ServeHTTP(w, r)
	})
}
