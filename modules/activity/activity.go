package activity

import (
	"bizmate/repository"
	"bizmate/utils"
	"net/http"
)

func paginateWorkspaceActivity(w http.ResponseWriter, r *http.Request) {
	_, workspaceId := utils.GetUserAndWorkspaceIdsOrZero(r)
	if workspaceId == 0 {
		http.Error(w, "Unauthorized", http.StatusUnauthorized)
		return
	}

	paginationRes := utils.PaginationResponse[repository.Log]{}
	if err := paginationRes.ParseQuery(r, 50); err != nil {
		http.Error(w, "Incorrect parameters", http.StatusBadRequest)
		return
	}

	mongoConn, err := utils.GetMongoDB()
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	logs, err := repository.PaginateWorkspaceActivity(r.Context(), mongoConn, repository.PaginateWorkspaceActivityParams{
		Limit:       int64(paginationRes.Limit) + 1,
		Offset:      int64(paginationRes.CurrentPage-1) * int64(paginationRes.Limit),
		WorkspaceID: workspaceId,
	})
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	paginationRes.Docs = logs
	paginationRes.BuildPaginationResponse()

	w.Header().Set("Content-Type", "application/json")
	w.Write(utils.ToJson(paginationRes))
}

func paginateSingleUserActivity(w http.ResponseWriter, r *http.Request) {
	_, workspaceId := utils.GetUserAndWorkspaceIdsOrZero(r)
	if workspaceId == 0 {
		http.Error(w, "Unauthorized", http.StatusUnauthorized)
		return
	}

	paginationRes := utils.PaginationResponse[repository.Log]{}
	if err := paginationRes.ParseQuery(r, 50); err != nil {
		http.Error(w, "Incorrect parameters", http.StatusBadRequest)
		return
	}

	mongoConn, err := utils.GetMongoDB()
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	logs, err := repository.PaginateSingleUserActivity(r.Context(), mongoConn, repository.PaginateSingleUserActivityParams{
		Limit:       int64(paginationRes.Limit) + 1,
		Offset:      int64(paginationRes.CurrentPage-1) * int64(paginationRes.Limit),
		WorkspaceID: workspaceId,
		UserEmail:   r.URL.Query().Get("email"),
	})
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	paginationRes.Docs = logs
	paginationRes.BuildPaginationResponse()

	w.Header().Set("Content-Type", "application/json")
	w.Write(utils.ToJson(paginationRes))
}
