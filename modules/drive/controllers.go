package drive

import (
	"bizmate/repository"
	"bizmate/utils"
	"fmt"
	"net/http"
	"strconv"
)

func paginateRootDriveNodesHandler(w http.ResponseWriter, r *http.Request) {
	paginationRes, err := paginateLiveDriveNodes(r, 0)
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	w.Write(utils.ToJson(paginationRes))
}

func paginateTrashDriveNodesRootHandler(w http.ResponseWriter, r *http.Request) {
	_, workspaceId := utils.GetUserAndWorkspaceIdsOrZero(r)
	if workspaceId == 0 {
		http.Error(w, "Unauthorized", http.StatusUnauthorized)
		return
	}

	paginationRes := utils.PaginationResponse[repository.DriveNode]{}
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
	driveNodes, err := queries.PaginateTrashDriveNodes(r.Context(), repository.PaginateTrashDriveNodesParams{
		WorkspaceID: workspaceId,
		Limit:       paginationRes.Limit + 1,
		Offset:      (paginationRes.CurrentPage - 1) * paginationRes.Limit,
	})
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	paginationRes.Docs = driveNodes
	paginationRes.BuildPaginationResponse()

	w.Header().Set("Content-Type", "application/json")
	w.Write(utils.ToJson(paginationRes))
}

func paginateTrashDriveNodesByParentIdHandler(w http.ResponseWriter, r *http.Request) {}

func paginateDriveNodesByParentIdHandler(w http.ResponseWriter, r *http.Request) {
	parentId, err := strconv.ParseInt(r.PathValue("parentId"), 10, 32)
	if err != nil {
		http.Error(w, "Parent ID is required", http.StatusBadRequest)
		return
	}

	paginationRes, err := paginateLiveDriveNodes(r, int32(parentId))
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	w.Write(utils.ToJson(paginationRes))
}

func createDriveFolderHandler(w http.ResponseWriter, r *http.Request) {
	userId, workspaceId := utils.GetUserAndWorkspaceIdsOrZero(r)
	userEmail := utils.GetUserEmailFromRequest(r)

	reqBody := createDriveFolderReqBody{}
	if err := utils.ParseBodyAndValidate(w, r, &reqBody); err != nil {
		go utils.LogError(create_drive_folder, userEmail, workspaceId, repository.DriveNodeObjectType, repository.LogData{"error": "Bad Request"})
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	pgConn, err := utils.GetPostgresDB()
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	var parentId *int32
	if reqBody.ParentID != 0 {
		parentId = &reqBody.ParentID
	}

	queries := repository.New(pgConn)
	if err := queries.CreateDriveFolder(r.Context(), repository.CreateDriveFolderParams{
		Name:        reqBody.Name,
		ParentID:    parentId,
		CreatedBy:   userId,
		WorkspaceID: workspaceId,
	}); err != nil {
		fmt.Println("2", err)
		go utils.LogError(create_drive_folder, userEmail, workspaceId, repository.DriveNodeObjectType, repository.LogData{"error": err.Error()})
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	go utils.LogInfo(create_drive_folder, userEmail, workspaceId, repository.DriveNodeObjectType, repository.LogData{"name": reqBody.Name, "parentId": reqBody.ParentID})
	w.WriteHeader(http.StatusNoContent)
}

func deleteDriveNodeHandler(w http.ResponseWriter, r *http.Request) {
	_, workspaceId := utils.GetUserAndWorkspaceIdsOrZero(r)
	userEmail := utils.GetUserEmailFromRequest(r)

	reqBody := deleteRestoreDriveNodeReqBody{}
	if err := utils.ParseBodyAndValidate(w, r, &reqBody); err != nil {
		go utils.LogError(delete_drive_node, userEmail, workspaceId, repository.DriveNodeObjectType, repository.LogData{"error": err.Error()})
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	pgConn, err := utils.GetPostgresDB()
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	queries := repository.New(pgConn)
	if err := queries.DeleteDriveNode(r.Context(), repository.DeleteDriveNodeParams{
		ID:          reqBody.Id,
		WorkspaceID: workspaceId,
	}); err != nil {
		go utils.LogError(delete_drive_node, userEmail, workspaceId, repository.DriveNodeObjectType, repository.LogData{"error": err.Error()})
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	go utils.LogInfo(delete_drive_node, userEmail, workspaceId, repository.DriveNodeObjectType, repository.LogData{"id": reqBody.Id})
	w.WriteHeader(http.StatusNoContent)
}

func restoreDriveNodeHandler(w http.ResponseWriter, r *http.Request) {
	_, workspaceId := utils.GetUserAndWorkspaceIdsOrZero(r)
	userEmail := utils.GetUserEmailFromRequest(r)

	reqBody := deleteRestoreDriveNodeReqBody{}
	if err := utils.ParseBodyAndValidate(w, r, &reqBody); err != nil {
		go utils.LogError(restore_drive_node, userEmail, workspaceId, repository.DriveNodeObjectType, repository.LogData{"error": err.Error()})
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	pgConn, err := utils.GetPostgresDB()
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	queries := repository.New(pgConn)
	if err := queries.RestoreDriveNode(r.Context(), repository.RestoreDriveNodeParams{
		ID:          reqBody.Id,
		WorkspaceID: workspaceId,
	}); err != nil {
		go utils.LogError(restore_drive_node, userEmail, workspaceId, repository.DriveNodeObjectType, repository.LogData{"error": err.Error()})
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	go utils.LogInfo(restore_drive_node, userEmail, workspaceId, repository.DriveNodeObjectType, repository.LogData{"id": reqBody.Id})
	w.WriteHeader(http.StatusNoContent)
}
