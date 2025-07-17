package hr

import (
	"bizmate/repository"
	"bizmate/transformers"
	"bizmate/utils"
	"net/http"
	"strconv"
)

func createRole(w http.ResponseWriter, r *http.Request) {
	userId, workspaceId := utils.GetUserAndWorkspaceIdsOrZero(r)
	userEmail := utils.GetUserEmailFromRequest(r)

	reqBody := createRoleReqBody{}
	if err := utils.ParseBodyAndValidate(w, r, &reqBody); err != nil {
		go utils.LogError(create_role, userEmail, workspaceId, repository.RoleObjectType, repository.LogData{"error": err.Error()})
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	pgConn, err := utils.GetPostgresDB()
	if err != nil {
		http.Error(w, "Internal server error", http.StatusInternalServerError)
		return
	}

	queries := repository.New(pgConn)
	if err := queries.CreateRole(r.Context(), repository.CreateRoleParams{
		Name:        reqBody.Name,
		Description: &reqBody.Description,
		WorkspaceID: workspaceId,
		Permissions: reqBody.Permissions,
		CreatedByID: userId,
	}); err != nil {
		go utils.LogError(create_role, userEmail, workspaceId, repository.RoleObjectType, repository.LogData{"error": err.Error()})
		http.Error(w, "Failed to create role", http.StatusInternalServerError)
		return
	}

	go utils.LogInfo(create_role, userEmail, workspaceId, repository.RoleObjectType, repository.LogData{"role_name": reqBody.Name})
	w.WriteHeader(http.StatusNoContent)
}

func getRoleById(w http.ResponseWriter, r *http.Request) {
	roleId := r.PathValue("roleId")
	if roleId == "" {
		http.Error(w, "Role ID is required", http.StatusBadRequest)
		return
	}

	roleIdInt32, err := strconv.ParseInt(roleId, 10, 32)
	if err != nil {
		http.Error(w, "Invalid Role ID", http.StatusBadRequest)
		return
	}

	_, workspaceId := utils.GetUserAndWorkspaceIdsOrZero(r)
	pgConn, err := utils.GetPostgresDB()
	if err != nil {
		http.Error(w, "Internal server error", http.StatusInternalServerError)
		return
	}

	queries := repository.New(pgConn)
	role, err := queries.GetRoleById(r.Context(), repository.GetRoleByIdParams{
		WorkspaceID: workspaceId,
		ID:          int32(roleIdInt32),
	})
	if err != nil {
		http.Error(w, "Failed to get role", http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	w.Write(utils.ToJson(role))
}

func getAllRolesByWorkspaceId(w http.ResponseWriter, r *http.Request) {
	_, workspaceId := utils.GetUserAndWorkspaceIdsOrZero(r)

	paginationRes := utils.PaginationResponse[transformers.TransformedRole]{}
	if err := paginationRes.ParseQuery(r, 50); err != nil {
		http.Error(w, "Incorrect Parameters", http.StatusBadRequest)
		return
	}

	pgConn, err := utils.GetPostgresDB()
	if err != nil {
		http.Error(w, "Internal server error", http.StatusInternalServerError)
		return
	}

	queries := repository.New(pgConn)
	roles, err := queries.GetAllRolesByWorkspaceId(r.Context(), workspaceId)
	if err != nil {
		http.Error(w, "Failed to get roles", http.StatusInternalServerError)
		return
	}

	transformedRoles := make([]transformers.TransformedRole, len(roles))
	for i := range roles {
		transformedRoles[i], err = transformers.TransformRole(roles[i])
		if err != nil {
			http.Error(w, "Internal Server Error", http.StatusInternalServerError)
			return
		}
	}

	paginationRes.Docs = transformedRoles
	paginationRes.BuildPaginationResponse()

	w.Header().Set("Content-Type", "application/json")
	w.Write(utils.ToJson(paginationRes))
}

func updateRole(w http.ResponseWriter, r *http.Request) {
	_, workspaceId := utils.GetUserAndWorkspaceIdsOrZero(r)
	userEmail := utils.GetUserEmailFromRequest(r)

	reqBody := updateRoleReqBody{}
	if err := utils.ParseBodyAndValidate(w, r, &reqBody); err != nil {
		go utils.LogError(update_role, userEmail, workspaceId, repository.RoleObjectType, repository.LogData{"error": err.Error()})
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	if reqBody.RoleId == 0 {
		go utils.LogError(update_role, userEmail, workspaceId, repository.RoleObjectType, repository.LogData{"error": "Invalid Role ID"})
		http.Error(w, "Invalid Role ID", http.StatusBadRequest)
		return
	}

	pgConn, err := utils.GetPostgresDB()
	if err != nil {
		http.Error(w, "Internal server error", http.StatusInternalServerError)
		return
	}

	queries := repository.New(pgConn)
	if err := queries.UpdateRole(r.Context(), repository.UpdateRoleParams{
		ID:          reqBody.RoleId,
		Name:        reqBody.Name,
		Description: &reqBody.Description,
		Permissions: reqBody.Permissions,
		WorkspaceID: workspaceId,
	}); err != nil {
		go utils.LogError(update_role, userEmail, workspaceId, repository.RoleObjectType, repository.LogData{"error": err.Error()})
		http.Error(w, "Failed to update role", http.StatusInternalServerError)
		return
	}

	go utils.LogInfo(update_role, userEmail, workspaceId, repository.RoleObjectType, repository.LogData{"role_name": reqBody.Name})
	w.WriteHeader(http.StatusNoContent)
}

func deleteRole(w http.ResponseWriter, r *http.Request) {
	_, workspaceId := utils.GetUserAndWorkspaceIdsOrZero(r)
	userEmail := utils.GetUserEmailFromRequest(r)

	reqBody := deleteRoleReqBody{}
	if err := utils.ParseBodyAndValidate(w, r, &reqBody); err != nil {
		go utils.LogError(delete_role, userEmail, workspaceId, repository.RoleObjectType, repository.LogData{"error": err.Error()})
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	if reqBody.RoleId == 0 {
		go utils.LogError(delete_role, userEmail, workspaceId, repository.RoleObjectType, repository.LogData{"error": "Invalid Role ID"})
		http.Error(w, "Invalid Role ID", http.StatusBadRequest)
		return
	}

	pgConn, err := utils.GetPostgresDB()
	if err != nil {
		http.Error(w, "Internal server error", http.StatusInternalServerError)
		return
	}

	queries := repository.New(pgConn)
	if err := queries.DeleteRole(r.Context(), repository.DeleteRoleParams{
		WorkspaceID: workspaceId,
		ID:          reqBody.RoleId,
	}); err != nil {
		go utils.LogError(delete_role, userEmail, workspaceId, repository.RoleObjectType, repository.LogData{"error": err.Error()})
		http.Error(w, "Failed to delete role", http.StatusInternalServerError)
		return
	}

	go utils.LogInfo(delete_role, userEmail, workspaceId, repository.RoleObjectType, repository.LogData{"role_id": reqBody.RoleId})
	w.WriteHeader(http.StatusNoContent)
}

func addUserToRole(w http.ResponseWriter, r *http.Request) {
	_, workspaceId := utils.GetUserAndWorkspaceIdsOrZero(r)
	userEmail := utils.GetUserEmailFromRequest(r)

	reqBody := addRemoveUserToRoleReqBody{}
	if err := utils.ParseBodyAndValidate(w, r, &reqBody); err != nil {
		go utils.LogError(add_user_to_role, userEmail, workspaceId, repository.RoleObjectType, repository.LogData{"error": err.Error()})
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	if reqBody.RoleId == 0 || reqBody.UserId == 0 {
		go utils.LogError(add_user_to_role, userEmail, workspaceId, repository.RoleObjectType, repository.LogData{"error": "Invalid Role ID or User ID"})
		http.Error(w, "Invalid Role ID or User ID", http.StatusBadRequest)
		return
	}

	pgConn, err := utils.GetPostgresDB()
	if err != nil {
		http.Error(w, "Internal server error", http.StatusInternalServerError)
		return
	}

	queries := repository.New(pgConn)
	if err := queries.AddUserToRole(r.Context(), repository.AddUserToRoleParams{
		UserID:      reqBody.UserId,
		RoleID:      reqBody.RoleId,
		WorkspaceID: workspaceId,
	}); err != nil {
		go utils.LogError(add_user_to_role, userEmail, workspaceId, repository.RoleObjectType, repository.LogData{"error": err.Error()})
		http.Error(w, "Failed to add user to role", http.StatusInternalServerError)
		return
	}

	go utils.LogInfo(add_user_to_role, userEmail, workspaceId, repository.RoleObjectType, repository.LogData{"role_id": reqBody.RoleId, "user_id": reqBody.UserId})
	w.WriteHeader(http.StatusNoContent)
}

func removeUserFromRole(w http.ResponseWriter, r *http.Request) {
	_, workspaceId := utils.GetUserAndWorkspaceIdsOrZero(r)
	userEmail := utils.GetUserEmailFromRequest(r)

	reqBody := addRemoveUserToRoleReqBody{}
	if err := utils.ParseBodyAndValidate(w, r, &reqBody); err != nil {
		go utils.LogError(remove_user_from_role, userEmail, workspaceId, repository.RoleObjectType, repository.LogData{"error": err.Error()})
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	if reqBody.RoleId == 0 || reqBody.UserId == 0 {
		go utils.LogError(remove_user_from_role, userEmail, workspaceId, repository.RoleObjectType, repository.LogData{"error": "Invalid Role ID or User ID"})
		http.Error(w, "Invalid Role ID or User ID", http.StatusBadRequest)
		return
	}

	pgConn, err := utils.GetPostgresDB()
	if err != nil {
		http.Error(w, "Internal server error", http.StatusInternalServerError)
		return
	}

	queries := repository.New(pgConn)
	if err := queries.RemoveUserFromRole(r.Context(), repository.RemoveUserFromRoleParams{
		UserID:      reqBody.UserId,
		RoleID:      reqBody.RoleId,
		WorkspaceID: workspaceId,
	}); err != nil {
		go utils.LogError(remove_user_from_role, userEmail, workspaceId, repository.RoleObjectType, repository.LogData{"error": err.Error()})
		http.Error(w, "Failed to remove user from role", http.StatusInternalServerError)
		return
	}

	go utils.LogInfo(remove_user_from_role, userEmail, workspaceId, repository.RoleObjectType, repository.LogData{"role_id": reqBody.RoleId, "user_id": reqBody.UserId})
	w.WriteHeader(http.StatusNoContent)
}

func addBarePermissionToUser(w http.ResponseWriter, r *http.Request) {
	_, workspaceId := utils.GetUserAndWorkspaceIdsOrZero(r)
	userEmail := utils.GetUserEmailFromRequest(r)

	reqBody := addBarePermissionReqBody{}
	if err := utils.ParseBodyAndValidate(w, r, &reqBody); err != nil {
		go utils.LogError(add_bare_permission_to_user, userEmail, workspaceId, repository.RoleObjectType, repository.LogData{"error": err.Error()})
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	if reqBody.UserId == 0 {
		go utils.LogError(add_bare_permission_to_user, userEmail, workspaceId, repository.RoleObjectType, repository.LogData{"error": "Invalid User ID"})
		http.Error(w, "Invalid User ID", http.StatusBadRequest)
		return
	}

	pgConn, err := utils.GetPostgresDB()
	if err != nil {
		http.Error(w, "Internal server error", http.StatusInternalServerError)
		return
	}

	queries := repository.New(pgConn)
	if err := queries.AddBarePermissionToUser(r.Context(), repository.AddBarePermissionToUserParams{
		UserID:      reqBody.UserId,
		WorkspaceID: workspaceId,
		ObjectType:  reqBody.ObjectType,
		ObjectID:    &reqBody.ObjectId,
		Level:       reqBody.Level,
	}); err != nil {
		go utils.LogError(add_bare_permission_to_user, userEmail, workspaceId, repository.RoleObjectType, repository.LogData{"error": err.Error()})
		http.Error(w, "Failed to add permission", http.StatusInternalServerError)
		return
	}

	go utils.LogInfo(add_bare_permission_to_user, userEmail, workspaceId, repository.RoleObjectType, repository.LogData{"user_id": reqBody.UserId, "object_type": reqBody.ObjectType, "object_id": reqBody.ObjectId, "level": reqBody.Level})
	w.WriteHeader(http.StatusNoContent)
}

func removeBarePermissionFromUser(w http.ResponseWriter, r *http.Request) {
	_, workspaceId := utils.GetUserAndWorkspaceIdsOrZero(r)
	userEmail := utils.GetUserEmailFromRequest(r)

	reqBody := addBarePermissionReqBody{}
	if err := utils.ParseBodyAndValidate(w, r, &reqBody); err != nil {
		go utils.LogError(remove_bare_permission_from_user, userEmail, workspaceId, repository.RoleObjectType, repository.LogData{"error": err.Error()})
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	if reqBody.UserId == 0 {
		go utils.LogError(remove_bare_permission_from_user, userEmail, workspaceId, repository.RoleObjectType, repository.LogData{"error": "Invalid User ID"})
		http.Error(w, "Invalid User ID", http.StatusBadRequest)
		return
	}

	pgConn, err := utils.GetPostgresDB()
	if err != nil {
		http.Error(w, "Internal server error", http.StatusInternalServerError)
		return
	}

	queries := repository.New(pgConn)
	if err := queries.RemoveBarePermissionFromUser(r.Context(), repository.RemoveBarePermissionFromUserParams{
		UserID:      reqBody.UserId,
		WorkspaceID: workspaceId,
		Level:       reqBody.Level,
		ObjectType:  reqBody.ObjectType,
		ObjectID:    &reqBody.ObjectId,
	}); err != nil {
		go utils.LogError(remove_bare_permission_from_user, userEmail, workspaceId, repository.RoleObjectType, repository.LogData{"error": err.Error()})
		http.Error(w, "Failed to remove permission", http.StatusInternalServerError)
		return
	}

	go utils.LogInfo(remove_bare_permission_from_user, userEmail, workspaceId, repository.RoleObjectType, repository.LogData{"user_id": reqBody.UserId, "object_type": reqBody.ObjectType, "object_id": reqBody.ObjectId, "level": reqBody.Level})
	w.WriteHeader(http.StatusNoContent)
}

func getUserRoles(w http.ResponseWriter, r *http.Request) {
	_, workspaceId := utils.GetUserAndWorkspaceIdsOrZero(r)
	if workspaceId == 0 {
		http.Error(w, http.StatusText(http.StatusUnauthorized), http.StatusUnauthorized)
		return
	}

	userId := r.PathValue("userId")
	if userId == "" {
		http.Error(w, "User ID is required", http.StatusBadRequest)
		return
	}

	userIdInt64, err := strconv.ParseInt(userId, 10, 32)
	if err != nil {
		http.Error(w, "Invalid User ID", http.StatusBadRequest)
		return
	}

	pgConn, err := utils.GetPostgresDB()
	if err != nil {
		http.Error(w, "Internal server error", http.StatusInternalServerError)
		return
	}

	queries := repository.New(pgConn)
	roles, err := queries.GetRolesByUserId(
		r.Context(),
		repository.GetRolesByUserIdParams{
			WorkspaceID: workspaceId,
			UserID:      int32(userIdInt64),
		},
	)
	if err != nil {
		http.Error(w, "Failed to get user roles", http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	w.Write(utils.ToJson(roles))
}
