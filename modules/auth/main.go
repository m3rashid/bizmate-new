package auth

import (
	"bizmate/middlewares"
	"net/http"
)

func SetupRoute() *http.ServeMux {
	router := http.NewServeMux()

	router.Handle("GET /", middlewares.AuthMiddleware(http.HandlerFunc(currentUserHandler)))

	router.Handle("POST /login", http.HandlerFunc(credentialsLoginHandler))

	router.Handle("POST /register", http.HandlerFunc(credentialsRegisterHandler))

	return router
}
