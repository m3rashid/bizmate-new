package auth

import (
	"bizmate/repository"
	"bizmate/transformers"
	"bizmate/utils"
	"net/http"
)

func checkIfUserExistsInWorkspaceHandler(w http.ResponseWriter, r *http.Request) {
	userId, workspaceId := utils.GetUserAndWorkspaceIdsOrZero(r)

	if userId == 0 || workspaceId == 0 {
		http.Error(w, "Unauthorized", http.StatusUnauthorized)
		return
	}

	w.WriteHeader(http.StatusOK)
}

func getCurrentUserWorkspaceHandler(w http.ResponseWriter, r *http.Request) {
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
	workspaces, err := queries.GetCurrentUserWorkspaces(r.Context(), userId)
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	formatted, err := transformers.TransformWorkspaces(workspaces)
	if err != nil {
		http.Error(w, "Internal server Error", http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	w.Write(utils.ToJson(formatted))
}

func addUserToWorkspaceHandler(w http.ResponseWriter, r *http.Request) {
	userId, workspaceId := utils.GetUserAndWorkspaceIdsOrZero(r)
	userEmail := utils.GetUserEmailFromRequest(r)

	if userId == 0 || workspaceId == 0 {
		http.Error(w, "Unauthorized", http.StatusUnauthorized)
		return
	}

	body := updateUserToWorkspaceBody{}
	if err := utils.ParseBodyAndValidate(w, r, &body); err != nil {
		go utils.LogError(add_user_to_workspace, userEmail, workspaceId, repository.WorkspaceObjectType, repository.LogData{"error": err.Error()})
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	pgConn, err := utils.GetPostgresDB()
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	queries := repository.New(pgConn)
	if err = queries.AddUserToWorkspace(r.Context(), repository.AddUserToWorkspaceParams{
		UserID:      userId,
		WorkspaceID: workspaceId,
	}); err != nil {
		go utils.LogError(add_user_to_workspace, userEmail, workspaceId, repository.WorkspaceObjectType, repository.LogData{"error": err.Error()})
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	go utils.LogInfo(add_user_to_workspace, userEmail, workspaceId, repository.WorkspaceObjectType, repository.LogData{"user_id": body.UserId, "workspace_id": workspaceId})
	w.WriteHeader(http.StatusOK)
}

func removeUserFromWorkspaceHandler(w http.ResponseWriter, r *http.Request) {
	userId, workspace := utils.GetUserAndWorkspaceIdsOrZero(r)
	userEmail := utils.GetUserEmailFromRequest(r)

	if userId == 0 || workspace == 0 {
		http.Error(w, "Unauthorized", http.StatusUnauthorized)
		return
	}

	body := updateUserToWorkspaceBody{}
	if err := utils.ParseBodyAndValidate(w, r, &body); err != nil {
		go utils.LogError(remove_user_from_workspace, userEmail, workspace, repository.WorkspaceObjectType, repository.LogData{"error": err.Error()})
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	pgConn, err := utils.GetPostgresDB()
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	queries := repository.New(pgConn)
	if err = queries.RemoveUserFromWorkspace(r.Context(), repository.RemoveUserFromWorkspaceParams{
		UserID:      userId,
		WorkspaceID: workspace,
	}); err != nil {
		go utils.LogError(remove_user_from_workspace, userEmail, workspace, repository.WorkspaceObjectType, repository.LogData{"error": err.Error()})
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	go utils.LogInfo(remove_user_from_workspace, userEmail, workspace, repository.WorkspaceObjectType, repository.LogData{"user_id": body.UserId, "workspace_id": workspace})
	w.WriteHeader(http.StatusOK)
}

func paginateUsersInCurrentWorkspaceHandler(w http.ResponseWriter, r *http.Request) {
	userId, workspaceId := utils.GetUserAndWorkspaceIdsOrZero(r)
	if userId == 0 || workspaceId == 0 {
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

	transformedUsers := make([]transformers.TransformedUser, len(users))
	for i := range users {
		transformedUsers[i], err = transformers.TransformUser(repository.User{
			ID:          users[i].ID,
			Name:        users[i].Name,
			Email:       users[i].Email,
			Provider:    users[i].Provider,
			Deactivated: users[i].Deactivated,
			CreatedAt:   users[i].CreatedAt,
		})
		if err != nil {
			http.Error(w, "Internal Server Error", http.StatusInternalServerError)
			return
		}
	}

	paginationRes.Docs = users
	paginationRes.BuildPaginationResponse()

	w.Header().Set("Content-Type", "application/json")
	w.Write(utils.ToJson(paginationRes))
}

func updateWorkspaceSettingsHandler(w http.ResponseWriter, r *http.Request) {
	userId, workspaceId := utils.GetUserAndWorkspaceIdsOrZero(r)
	userEmail := utils.GetUserEmailFromRequest(r)

	if userId == 0 || workspaceId == 0 {
		http.Error(w, "Unauthorized", http.StatusUnauthorized)
		return
	}

	body := updateWorkspaceSettingsBody{}
	if err := utils.ParseBodyAndValidate(w, r, &body); err != nil {
		go utils.LogError(update_workspace_settings, userEmail, workspaceId, repository.WorkspaceObjectType, repository.LogData{"error": err.Error()})
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	pgConn, err := utils.GetPostgresDB()
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	queries := repository.New(pgConn)
	if err = queries.UpdateWorkspaceSettings(r.Context(), repository.UpdateWorkspaceSettingsParams{
		ID:          workspaceId,
		Name:        body.Name,
		Color:       body.Color,
		Description: &body.Description,
	}); err != nil {
		go utils.LogError(update_workspace_settings, userEmail, workspaceId, repository.WorkspaceObjectType, repository.LogData{"error": err.Error()})
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	go utils.LogInfo(update_workspace_settings, userEmail, workspaceId, repository.WorkspaceObjectType, repository.LogData{"workspace_id": workspaceId, "name": body.Name, "color": body.Color, "description": body.Description})
	w.WriteHeader(http.StatusOK)
}

func paginateRolesInCurrentWorkspaceHandler(w http.ResponseWriter, r *http.Request) {
	userId, workspaceId := utils.GetUserAndWorkspaceIdsOrZero(r)
	if userId == 0 || workspaceId == 0 {
		http.Error(w, "Unauthorized", http.StatusUnauthorized)
		return
	}

	paginationRes := utils.PaginationResponse[repository.Role]{}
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
	roles, err := queries.GetAllRolesByWorkspaceId(r.Context(), workspaceId)
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	paginationRes.Docs = roles
	paginationRes.BuildPaginationResponse()

	w.Header().Set("Content-Type", "application/json")
	w.Write(utils.ToJson(paginationRes))
}
