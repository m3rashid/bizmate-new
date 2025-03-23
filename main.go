package main

import (
	"bizmate/middlewares"
	"bizmate/modules/auth"
	"bizmate/modules/hello"
	"bizmate/utils"
	"log"
	"net/http"
)

func init() {
	utils.SetupEnv()
}

func main() {
	apiRouter := http.NewServeMux()

	apiRouter.Handle("/api/hello/", http.StripPrefix("/api/hello", hello.SetupRoute()))
	apiRouter.Handle("/api/auth/", http.StripPrefix("/api/auth", auth.SetupRoute()))

	PORT := ":" + utils.Env.Port
	server := http.Server{
		Addr:    PORT,
		Handler: middlewares.CreateRouterStack(apiRouter),
	}

	log.Printf("Server is running at http://localhost%s", PORT)
	server.ListenAndServe()
}
