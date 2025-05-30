package feedback

import (
	"bizmate/repository"
	"bizmate/utils"
	"net/http"
)

func createFeedback(w http.ResponseWriter, r *http.Request) {
	userId, workspaceId := utils.GetUserAndWorkspaceIdsOrZero(r)

	body := createFeedbackRequest{}
	if err := utils.ParseBodyAndValidate(w, r, &body); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	pgConn, err := utils.GetPostgresDB()
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	queries := repository.New(pgConn)
	if err := queries.CreateFeedback(r.Context(), repository.CreateFeedbackParams{
		UserID:      &userId,
		WorkspaceID: &workspaceId,
		Email:       body.Email,
		Name:        body.Name,
		Feedback:    body.Feedback,
		Route:       body.Route,
	}); err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	w.WriteHeader(http.StatusCreated)
}
