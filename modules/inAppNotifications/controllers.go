package inAppNotifications

import (
	"bizmate/repository"
	"bizmate/utils"
	"net/http"
)

func paginateInAppNotifications(w http.ResponseWriter, r *http.Request) {
	paginationRes := utils.PaginationResponse[repository.InAppNotification]{}
	if err := paginationRes.ParseQuery(r, 50); err != nil {
		http.Error(w, "Incorrect parameters", http.StatusBadRequest)
		return
	}

	userId, workspaceId := utils.GetUserAndWorkspaceIdsOrZero(r)
	if userId == 0 || workspaceId == 0 {
		http.Error(w, "Unauthorized", http.StatusUnauthorized)
		return
	}

	pgConn, err := utils.GetPostgresDB()
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	queries := repository.New(pgConn)
	notifications, err := queries.GetUserInAppWorkspaceNotifications(r.Context(), repository.GetUserInAppWorkspaceNotificationsParams{
		Limit:       int32(paginationRes.Limit) + 1,
		Offset:      int32(paginationRes.CurrentPage-1) * int32(paginationRes.Limit),
		UserID:      userId,
		WorkspaceID: workspaceId,
	})
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	paginationRes.Docs = notifications
	paginationRes.BuildPaginationResponse()

	w.Header().Set("Content-Type", "application/json")
	w.Write(utils.ToJson(paginationRes))
}
