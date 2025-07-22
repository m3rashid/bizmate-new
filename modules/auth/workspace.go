package auth

import (
	"bizmate/repository"
	"bizmate/utils"
	"context"
	"net/http"
)

func createWorkspace(ctx context.Context, body repository.CreateWorkspaceParams) (int32, error) {
	pgConn, err := utils.GetPostgresDB()
	if err != nil {
		return 0, err
	}

	queries := repository.New(pgConn)
	tx, err := pgConn.Begin(ctx)
	if err != nil {
		return 0, err
	}

	txQueries := queries.WithTx(tx)

	workspaceId, err := txQueries.CreateWorkspace(ctx, body)
	if err != nil {
		tx.Rollback(ctx)
		return 0, err
	}

	if err := txQueries.AddUserToWorkspace(ctx, repository.AddUserToWorkspaceParams{
		UserID:      body.CreatedByID,
		WorkspaceID: workspaceId,
	}); err != nil {
		tx.Rollback(ctx)
		return 0, err
	}

	if err := txQueries.AddBarePermissionToUser(ctx, repository.AddBarePermissionToUserParams{
		WorkspaceID: workspaceId,
		UserID:      body.CreatedByID,
		ObjectType:  repository.WorkspaceObjectType,
		Level:       repository.PermissionLevelAdmin,
	}); err != nil {
		tx.Rollback(ctx)
		return 0, err
	}

	if err := tx.Commit(ctx); err != nil {
		return 0, err
	}

	return workspaceId, nil
}

func createWorkspaceHandler(w http.ResponseWriter, r *http.Request) {
	userEmail := utils.GetUserEmailFromRequest(r)
	userId, _ := utils.GetUserAndWorkspaceIdsOrZero(r)
	if userId == 0 {
		http.Error(w, "Unauthorized", http.StatusUnauthorized)
		return
	}

	body := createWorkspaceBody{}
	if err := utils.ParseBodyAndValidate(w, r, &body); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	workspaceId, err := createWorkspace(r.Context(), repository.CreateWorkspaceParams{
		Name:        body.Name,
		ColorTheme:  body.ColorTheme,
		ColorMode:   &body.ColorMode,
		Description: &body.Description,
		CreatedByID: userId,
	})
	if err != nil {
		http.Error(w, "Failed to create workspace", http.StatusInternalServerError)
		return
	}

	go utils.LogInfo(create_workspace, userEmail, workspaceId, repository.WorkspaceObjectType, repository.LogData{"workspace_id": workspaceId, "name": body.Name, "color_theme": body.ColorTheme, "color_mode": body.ColorMode, "description": body.Description})
	w.WriteHeader(http.StatusNoContent)
}

func deleteWorkspaceHandler(w http.ResponseWriter, r *http.Request) {
	userId, workspaceId := utils.GetUserAndWorkspaceIdsOrZero(r)
	if userId == 0 || workspaceId == 0 {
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
	if _, err = queries.DeleteWorkspaceById(r.Context(), workspaceId); err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	w.WriteHeader(http.StatusNoContent)
}

func updateWorkspaceHandler(w http.ResponseWriter, r *http.Request) {
	userEmail := utils.GetUserEmailFromRequest(r)
	userId, workspaceId := utils.GetUserAndWorkspaceIdsOrZero(r)
	if userId == 0 || workspaceId == 0 {
		http.Error(w, "Unauthorized", http.StatusUnauthorized)
		return
	}

	body := createWorkspaceBody{}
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
	if err := queries.UpdateWorkspaceSettings(r.Context(), repository.UpdateWorkspaceSettingsParams{
		ID:          workspaceId,
		Name:        body.Name,
		ColorTheme:  body.ColorTheme,
		ColorMode:   &body.ColorMode,
		Description: &body.Description,
	}); err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	go utils.LogInfo(create_workspace, userEmail, workspaceId, repository.WorkspaceObjectType, repository.LogData{"workspace_id": workspaceId, "name": body.Name, "color_theme": body.ColorTheme, "color_mode": body.ColorMode, "description": body.Description})
	w.WriteHeader(http.StatusNoContent)
}
