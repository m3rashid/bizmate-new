package drive

import (
	"bizmate/middlewares"
	"bizmate/repository"
	"net/http"
)

func SetupRoute() *http.ServeMux {
	router := http.NewServeMux()

	router.Handle(
		"GET /",
		middlewares.AuthAndWorkspaceMiddleware(
			middlewares.CheckPermissionMiddleware(
				repository.DriveNodeObjectType,
				repository.PermissionLevelRead,
				http.HandlerFunc(paginateRootDriveNodesHandler),
			),
		),
	)

	router.Handle(
		"GET /trash",
		middlewares.AuthAndWorkspaceMiddleware(
			middlewares.CheckPermissionMiddleware(
				repository.DriveNodeObjectType,
				repository.PermissionLevelRead,
				http.HandlerFunc(paginateTrashDriveNodesHandler),
			),
		),
	)

	router.Handle(
		"GET /{parentId}",
		middlewares.AuthAndWorkspaceMiddleware(
			middlewares.CheckPermissionMiddleware(
				repository.DriveNodeObjectType,
				repository.PermissionLevelRead,
				http.HandlerFunc(paginateDriveNodesByParentIdHandler),
			),
		),
	)

	router.Handle(
		"POST /",
		middlewares.AuthAndWorkspaceMiddleware(
			middlewares.CheckPermissionMiddleware(
				repository.DriveNodeObjectType,
				repository.PermissionLevelCreate,
				http.HandlerFunc(createDriveFolderHandler),
			),
		),
	)

	router.Handle(
		"POST /delete",
		middlewares.AuthAndWorkspaceMiddleware(
			middlewares.CheckPermissionMiddleware(
				repository.DriveNodeObjectType,
				repository.PermissionLevelDelete,
				http.HandlerFunc(deleteDriveNodeHandler),
			),
		),
	)

	router.Handle(
		"POST /restore",
		middlewares.AuthAndWorkspaceMiddleware(
			middlewares.CheckPermissionMiddleware(
				repository.DriveNodeObjectType,
				repository.PermissionLevelUpdate,
				http.HandlerFunc(restoreDriveNodeHandler),
			),
		),
	)

	return router
}
