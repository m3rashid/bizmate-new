package main

import (
	"bizmate/middlewares"
	"bizmate/modules/hello"
	"log"
	"net/http"
)

const PORT = ":8000"

func main() {
	router := http.NewServeMux()

	router.Handle("/api/", http.StripPrefix("/api", hello.SetupHelloRoute()))

	server := http.Server{
		Addr:    PORT,
		Handler: middlewares.Stack(router),
	}

	log.Printf("Server is running at http://localhost%s", PORT)
	server.ListenAndServe()
}
