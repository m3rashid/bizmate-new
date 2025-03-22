package main

import (
	"bizmate/middlewares"
	"bizmate/modules/hello"
	"bizmate/utils"
	"log"
	"net/http"
)

const PORT = ":8000"

func main() {
	utils.SetupEnv()
	apiRouter := http.NewServeMux()

	apiRouter.Handle("/api/hello/", http.StripPrefix("/api/hello", hello.SetupHelloRoute()))

	server := http.Server{
		Addr:    PORT,
		Handler: middlewares.CreateRouterStack(apiRouter),
	}

	log.Printf("Server is running at http://localhost%s", PORT)
	server.ListenAndServe()
}
