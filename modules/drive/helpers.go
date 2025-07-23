package drive

import (
	"bizmate/repository"
	"bizmate/utils"
	"errors"
	"net/http"
)

const (
	create_drive_folder = "create_drive_folder"
	create_drive_file   = "create_drive_file"
	delete_drive_node   = "delete_drive_node"
	restore_drive_node  = "restore_drive_node"
)

type createDriveFolderReqBody struct {
	Name     string `json:"name" validate:"required"`
	ParentID int32  `json:"parentId"`
}

type deleteRestoreDriveNodeReqBody struct {
	Id int32 `json:"id" validate:"required"`
}

func paginateLiveDriveNodes(r *http.Request, parentId int32) (utils.PaginationResponse[repository.DriveNode], error) {
	paginationRes := utils.PaginationResponse[repository.DriveNode]{}
	if err := paginationRes.ParseQuery(r, 50); err != nil {
		return paginationRes, err
	}

	_, workspaceId := utils.GetUserAndWorkspaceIdsOrZero(r)
	if workspaceId == 0 {
		return paginationRes, errors.New("unauthorized")
	}

	pgConn, err := utils.GetPostgresDB()
	if err != nil {
		return paginationRes, err
	}

	var driveNodes []repository.DriveNode
	queries := repository.New(pgConn)
	if parentId == 0 {
		driveNodes, err = queries.PaginateDriveNodesRoot(r.Context(), repository.PaginateDriveNodesRootParams{
			WorkspaceID: workspaceId,
			Limit:       paginationRes.Limit + 1,
			Offset:      (paginationRes.CurrentPage - 1) * paginationRes.Limit,
		})
	} else {
		driveNodes, err = queries.PaginateDriveNodesByParentId(r.Context(), repository.PaginateDriveNodesByParentIdParams{
			ParentID:    &parentId,
			WorkspaceID: workspaceId,
			Limit:       paginationRes.Limit + 1,
			Offset:      (paginationRes.CurrentPage - 1) * paginationRes.Limit,
		})
	}

	if err != nil {
		return paginationRes, err
	}

	paginationRes.Docs = driveNodes
	paginationRes.BuildPaginationResponse()

	return paginationRes, nil
}
