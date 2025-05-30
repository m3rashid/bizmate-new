package forms

import (
	"bizmate/middlewares"
	"bizmate/repository"
	"net/http"
)

func SetupRoute() *http.ServeMux {
	router := http.NewServeMux()

	router.Handle(
		"GET /one/{formId}",
		middlewares.AuthMiddleware(http.HandlerFunc(getOneForm)),
	)

	router.Handle(
		"POST /create",
		middlewares.AuthAndWorkspaceMiddleware(
			middlewares.CheckPermissionMiddleware(
				repository.FormObjectType, repository.PermissionLevelCreate,
				http.HandlerFunc(createNewForm),
			),
		),
	)

	router.Handle(
		"POST /{formId}/update-form-body",
		middlewares.AuthAndWorkspaceMiddleware(
			middlewares.CheckPermissionMiddleware(
				repository.FormObjectType, repository.PermissionLevelUpdate,
				http.HandlerFunc(updateFormBody),
			),
		),
	)

	router.Handle(
		"POST /update",
		middlewares.AuthAndWorkspaceMiddleware(
			middlewares.CheckPermissionMiddleware(
				repository.FormObjectType, repository.PermissionLevelUpdate,
				http.HandlerFunc(updateFormById),
			),
		),
	)

	router.Handle(
		"GET /all",
		middlewares.AuthAndWorkspaceMiddleware(
			middlewares.CheckPermissionMiddleware(
				repository.FormObjectType, repository.PermissionLevelRead,
				http.HandlerFunc(paginateForms),
			),
		),
	)

	router.Handle(
		"GET /analysis/{formId}",
		middlewares.AuthAndWorkspaceMiddleware(http.HandlerFunc(getFormResponseAnalysis)),
	)

	router.Handle(
		"POST /delete/{formId}",
		middlewares.AuthMiddleware(
			middlewares.CheckPermissionMiddleware(
				repository.FormObjectType, repository.PermissionLevelDelete,
				http.HandlerFunc(deleteFormById),
			),
		),
	)

	router.Handle(
		"POST /response/{formId}/submit",
		middlewares.AuthMiddleware(http.HandlerFunc(submitFormResponse)),
	)

	router.Handle(
		"GET /response/{formId}/count",
		middlewares.AuthAndWorkspaceMiddleware(
			middlewares.CheckPermissionMiddleware(
				repository.FormSubmissionObjectType, repository.PermissionLevelRead,
				http.HandlerFunc(getFormResponseCount),
			),
		),
	)

	router.Handle(
		"GET /response/{formId}/all",
		middlewares.AuthAndWorkspaceMiddleware(
			middlewares.CheckPermissionMiddleware(
				repository.FormSubmissionObjectType, repository.PermissionLevelRead,
				http.HandlerFunc(paginateFormResponses),
			),
		),
	)

	return router
}
