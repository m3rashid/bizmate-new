package feedback

import (
	"bizmate/middlewares"
	"net/http"
)

func SetupRoute() *http.ServeMux {
	router := http.NewServeMux()

	allowAnonymous := true
	allowWithoutWorkspace := true

	router.Handle(
		"POST /create",
		middlewares.AuthAndWorkspaceMiddleware(http.HandlerFunc(createFeedback), middlewares.AuthAndWorkspaceConfig{
			AllowAnonymous:        &allowAnonymous,
			AllowWithoutWorkspace: &allowWithoutWorkspace,
		}),
	)

	return router
}
