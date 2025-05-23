package auth

import (
	"bizmate/repository"
	"bizmate/utils"
	"context"
	"fmt"
	"net/http"
)

func createWorkspace(ctx context.Context, ws repository.CreateWorkspaceParams) (repository.Workspace, error) {
	pgConn, err := utils.GetPostgresDB()
	if err != nil {
		return repository.Workspace{}, err
	}

	tx, err := pgConn.Begin(ctx)
	if err != nil {
		return repository.Workspace{}, err
	}
	defer tx.Rollback(ctx)

	queries := repository.New(pgConn)
	qtx := queries.WithTx(tx)

	workspaceId, err := qtx.CreateWorkspace(ctx, ws)
	if err != nil {
		return repository.Workspace{}, err
	}

	wsSlug := createUniqueWorkspaceSlug()
	workspace, err := qtx.UpdateWorkspace(ctx, repository.UpdateWorkspaceParams{Slug: wsSlug, ID: workspaceId})
	if err != nil {
		return repository.Workspace{}, err
	}

	tx.Commit(ctx)
	return workspace, nil
}

func createWorkspaceHandler(w http.ResponseWriter, r *http.Request) {
	user := r.Context().Value(utils.ContextUserKey).(*utils.Claims)
	if user == nil {
		http.Error(w, "Unauthorized", http.StatusUnauthorized)
		return
	}

	body := createWorkspaceBody{}
	if err := utils.ParseBodyAndValidate(w, r, &body); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	workspace, err := createWorkspace(r.Context(), repository.CreateWorkspaceParams{
		Slug:        "",
		Name:        body.Name,
		Color:       body.Color,
		Description: &body.Description,
		CreatedByID: user.UserId,
	})
	if err != nil {
		fmt.Println(err)
		http.Error(w, "Could not create workspace", http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	w.Write(utils.ToJson(workspace))
}

func deleteWorkspaceHandler(w http.ResponseWriter, r *http.Request) {
	user := r.Context().Value(utils.ContextUserKey).(*utils.Claims)
	if user == nil {
		http.Error(w, "Unauthorized", http.StatusUnauthorized)
		return
	}

	body := deleteWorkspaceBody{}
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
	if _, err = queries.DeleteWorkspaceById(r.Context(), body.WorkspaceId); err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	w.WriteHeader(http.StatusNoContent)
}

func updateWorkspaceHandler(w http.ResponseWriter, r *http.Request) {}
