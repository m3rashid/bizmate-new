package hello

import (
	"net/http"
)

func sayHello(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Content-Type", "text/plain")
	w.Write([]byte("Hello, World!"))
}

func panicHandler(w http.ResponseWriter, r *http.Request) {
	panic("Panic!")
}

func SetupHelloRoute() *http.ServeMux {
	router := http.NewServeMux()

	router.Handle("POST /hello", http.HandlerFunc(sayHello))

	router.Handle("POST /panic", http.HandlerFunc(panicHandler))

	return router
}
