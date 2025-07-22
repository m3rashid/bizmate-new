package main

import (
	"bizmate/middlewares"
	"bizmate/modules/activity"
	"bizmate/modules/auth"
	"bizmate/modules/drive"
	"bizmate/modules/feedback"
	"bizmate/modules/forms"
	"bizmate/modules/hr"
	"bizmate/modules/workflows"
	"bizmate/utils"
	"log"
	"net/http"
	"os"
)

func init() {
	utils.SetupEnv()
}

func main() {
	err := utils.PingDatabaseToCheck()
	if err != nil {
		log.Fatalf("Error pinging database: %v", err)
		os.Exit(1)
	}

	utils.InitLogsLocalPubSub()

	apiRouter := http.NewServeMux()
	apiRouter.Handle("/api/auth/", http.StripPrefix("/api/auth", auth.SetupRoute()))
	apiRouter.Handle("/api/hr/", http.StripPrefix("/api/hr", hr.SetupRoute()))
	apiRouter.Handle("/api/forms/", http.StripPrefix("/api/forms", forms.SetupRoute()))
	apiRouter.Handle("/api/workflows/", http.StripPrefix("/api/workflows", workflows.SetupRoute()))
	apiRouter.Handle("/api/feedback/", http.StripPrefix("/api/feedback", feedback.SetupRoute()))
	apiRouter.Handle("/api/activity/", http.StripPrefix("/api/activity", activity.SetupRoute()))
	apiRouter.Handle("/api/drive/", http.StripPrefix("/api/drive", drive.SetupRoute()))

	PORT := "0.0.0.0:" + utils.Env.Port
	server := http.Server{
		Addr:    PORT,
		Handler: middlewares.Stack(apiRouter),
	}

	log.Printf("Server is running at http://localhost%s", PORT)
	server.ListenAndServe()
}
