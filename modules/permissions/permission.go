package permissions

import (
	"bizmate/repository"
	"bizmate/utils"
	"net/http"
	"strconv"
)

func getUserBarePermissionsOnly(w http.ResponseWriter, r *http.Request) {
	_, workspaceId := utils.GetUserAndWorkspaceIdsOrZero(r)
	if workspaceId == 0 {
		http.Error(w, "Unauthorized", http.StatusUnauthorized)
		return
	}

	userIdStr := r.PathValue("userId")
	if userIdStr == "" {
		http.Error(w, "User ID is required", http.StatusBadRequest)
		return
	}

	userIdInt32, err := strconv.ParseInt(userIdStr, 10, 32)
	if err != nil {
		http.Error(w, "Invalid User ID format", http.StatusBadRequest)
		return
	}
	userId := int32(userIdInt32)

	pgConn, err := utils.GetPostgresDB()
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	queries := repository.New(pgConn)
	barePermissions, err := queries.GetUserBarePermissions(
		r.Context(),
		repository.GetUserBarePermissionsParams{
			UserID:      userId,
			WorkspaceID: workspaceId,
		},
	)
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	w.Write(utils.ToJson(barePermissions))
}

func getUserPermissions(w http.ResponseWriter, r *http.Request) {
	userId, workspaceId := utils.GetUserAndWorkspaceIdsOrZero(r)
	if userId == 0 || workspaceId == 0 {
		http.Error(w, "Unauthorized", http.StatusUnauthorized)
		return
	}

	permissions, err := utils.GetUserPermissionsHelper(r.Context(), userId, workspaceId)
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	w.Write(utils.ToJson(permissions))
}
