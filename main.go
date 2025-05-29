package main

import (
	"bizmate/middlewares"
	"bizmate/modules/auth"
	"bizmate/modules/hello"
	"bizmate/modules/hr"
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
	apiRouter.Handle("/api/hr/", http.StripPrefix("/api/hr", hr.SetupRoute()))

	PORT := "0.0.0.0:" + utils.Env.Port
	server := http.Server{
		Addr:    PORT,
		Handler: middlewares.Stack(apiRouter),
	}

	log.Printf("Server is running at http://localhost%s", PORT)
	server.ListenAndServe()
}
