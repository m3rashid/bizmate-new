package hr

import (
	"bizmate/repository"
	"bizmate/utils"
	"net/http"
)

func paginateUsersInCurrentWorkspaceHandler(w http.ResponseWriter, r *http.Request) {
	_, workspaceId := utils.GetUserAndWorkspaceIdsOrZero(r)
	if workspaceId == 0 {
		http.Error(w, "Unauthorized", http.StatusUnauthorized)
		return
	}

	paginationRes := utils.PaginationResponse[repository.PaginateUsersInWorkspaceRow]{}
	if err := paginationRes.ParseQuery(r, 50); err != nil {
		http.Error(w, "Incorrect Parameters", http.StatusBadRequest)
		return
	}

	pgConn, err := utils.GetPostgresDB()
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	queries := repository.New(pgConn)
	users, err := queries.PaginateUsersInWorkspace(r.Context(), repository.PaginateUsersInWorkspaceParams{
		WorkspaceID: workspaceId,
		Limit:       paginationRes.Limit + 1,
		Offset:      (paginationRes.CurrentPage - 1) * paginationRes.Limit,
	})
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	paginationRes.Docs = users
	paginationRes.BuildPaginationResponse()

	w.Header().Set("Content-Type", "application/json")
	w.Write(utils.ToJson(paginationRes))
}
