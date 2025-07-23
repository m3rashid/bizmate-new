package inAppNotifications

import (
	"bizmate/middlewares"
	"net/http"
)

func SetupRoute() *http.ServeMux {
	router := http.NewServeMux()

	router.Handle("GET /all", middlewares.AuthAndWorkspaceMiddleware(http.HandlerFunc(paginateInAppNotifications)))

	return router
}
