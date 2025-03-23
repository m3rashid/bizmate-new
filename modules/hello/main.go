package hello

import (
	"bizmate/middlewares"
	"net/http"
)

func SetupRoute() *http.ServeMux {
	router := http.NewServeMux()

	router.Handle("GET /", http.HandlerFunc(sayHello))

	router.Handle("POST /panic", http.HandlerFunc(panicHandler))

	router.Handle("POST /json", http.HandlerFunc(jsonHandler))

	router.Handle("POST /query", http.HandlerFunc(queryHander))

	router.Handle("POST /auth", middlewares.AuthMiddleware(http.HandlerFunc(authHandler)))

	return router
}
