package activity

import (
	"bizmate/middlewares"
	"bizmate/repository"
	"net/http"
)

func SetupRoute() *http.ServeMux {
	router := http.NewServeMux()

	router.Handle(
		"GET /all",
		middlewares.AuthAndWorkspaceMiddleware(
			middlewares.CheckPermissionMiddleware(
				repository.ActivityObjectType,
				repository.PermissionLevelRead,
				http.HandlerFunc(paginateWorkspaceActivity),
			),
		),
	)

	router.Handle(
		"GET /user/:email/all",
		middlewares.AuthAndWorkspaceMiddleware(
			middlewares.CheckPermissionMiddleware(
				repository.ActivityObjectType,
				repository.PermissionLevelRead,
				http.HandlerFunc(paginateSingleUserActivity),
			),
		),
	)

	return router
}
