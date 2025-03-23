package hello

import (
	"bizmate/middlewares"
	"bizmate/utils"
	"fmt"
	"net/http"
)

func sayHello(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "text/plain")
	w.Write([]byte("Hello, World!"))
}

func panicHandler(w http.ResponseWriter, r *http.Request) {
	panic("Panic!")
}

func jsonHandler(w http.ResponseWriter, r *http.Request) {
	type Body struct {
		Message string `json:"message" validate:"required"`
		Nested  struct {
			Number int `json:"number" validate:"required"`
		} `json:"nested" validate:"required"`
	}

	body := Body{}
	if err := utils.ParseBodyAndValidate(w, r, &body); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	w.Write(fmt.Appendf(nil, `{"message": "%s", "nested": {"number": %d}}`, body.Message, body.Nested.Number))
}

func queryHander(w http.ResponseWriter, r *http.Request) {
	type Query struct {
		Query string `query:"q" validate:"required"`
		Page  int    `query:"page" validate:"required"`
	}

	query := Query{}
	if err := utils.ParseQueryAndValidate(r, &query); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	w.Write(fmt.Appendf(nil, `{"query": "%s", "page": %d}`, query.Query, query.Page))
}

func authHandler(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "text/plain")
	w.Write([]byte("Authenticated!"))
}

func SetupHelloRoute() *http.ServeMux {
	router := http.NewServeMux()

	router.Handle("GET /", http.HandlerFunc(sayHello))

	router.Handle("POST /panic", http.HandlerFunc(panicHandler))

	router.Handle("POST /json", http.HandlerFunc(jsonHandler))

	router.Handle("POST /query", http.HandlerFunc(queryHander))

	router.Handle("POST /auth", middlewares.AuthMiddleware(http.HandlerFunc(authHandler)))

	return router
}
