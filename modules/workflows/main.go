package workflows

import (
	"bizmate/middlewares"
	"bizmate/repository"
	"net/http"
)

func SetupRoute() *http.ServeMux {
	router := http.NewServeMux()

	router.Handle(
		"GET /{workflowSlug}",
		middlewares.AuthMiddleware(
			middlewares.CheckPermissionMiddleware(
				repository.WorkflowObjectType, repository.PermissionLevelRead,
				http.HandlerFunc(getOneWorkflow)),
		),
	)

	router.Handle(
		"POST /create",
		middlewares.AuthAndWorkspaceMiddleware(
			middlewares.CheckPermissionMiddleware(
				repository.WorkflowObjectType, repository.PermissionLevelCreate,
				http.HandlerFunc(createNewWorkflow),
			),
		),
	)

	router.Handle(
		"POST /{workflowSlug}/update",
		middlewares.AuthAndWorkspaceMiddleware(
			middlewares.CheckPermissionMiddleware(
				repository.WorkflowObjectType, repository.PermissionLevelUpdate,
				http.HandlerFunc(updateWorkflow),
			),
		),
	)

	router.Handle(
		"GET /all",
		middlewares.AuthAndWorkspaceMiddleware(
			middlewares.CheckPermissionMiddleware(
				repository.WorkflowObjectType, repository.PermissionLevelRead,
				http.HandlerFunc(paginateWorkflows),
			),
		),
	)

	return router
}
