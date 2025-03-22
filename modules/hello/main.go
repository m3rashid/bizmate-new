package hello

import (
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
	if err := utils.ParseBodyAndValidate(r, &body); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	fmt.Printf("Body: %+v\n", body)

	w.Header().Set("Content-Type", "application/json")
	w.Write([]byte(`{"message": "Hello, World!"}`))
}

func queryHander(w http.ResponseWriter, r *http.Request) {
	type Query struct {
		Query string `query:"q" validate:"required"`
		Page  int    `query:"page" validate:"required"`
	}
	query := Query{}
	utils.QueryParser(r, &query)

	fmt.Printf("Query: %+v\n", query)

	w.Header().Set("Content-Type", "text/plain")
	w.Write([]byte("Query received"))
}

func SetupHelloRoute() *http.ServeMux {
	router := http.NewServeMux()

	router.Handle("POST /", http.HandlerFunc(sayHello))

	router.Handle("POST /panic", http.HandlerFunc(panicHandler))

	router.Handle("POST /json", http.HandlerFunc(jsonHandler))

	router.Handle("POST /query", http.HandlerFunc(queryHander))

	return router
}
