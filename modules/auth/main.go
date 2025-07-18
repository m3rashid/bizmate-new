package auth

import (
	"bizmate/middlewares"
	"net/http"
)

func SetupRoute() *http.ServeMux {
	router := http.NewServeMux()

	router.Handle("GET /", middlewares.AuthMiddleware(http.HandlerFunc(currentUserHandler)))

	router.Handle("POST /login", http.HandlerFunc(credentialsLoginHandler))

	router.Handle("POST /register", http.HandlerFunc(credentialsRegisterHandler))

	router.Handle(
		"GET /check-user-workspace",
		middlewares.AuthAndWorkspaceMiddleware(
			http.HandlerFunc(checkIfUserExistsInWorkspaceHandler),
		),
	)

	router.Handle(
		"GET /user-workspaces",
		middlewares.AuthMiddleware(http.HandlerFunc(getCurrentUserWorkspaceHandler)),
	)

	router.Handle(
		"GET /workspace-users",
		middlewares.AuthAndWorkspaceMiddleware(http.HandlerFunc(paginateUsersInCurrentWorkspaceHandler)),
	)

	router.Handle(
		"GET /workspace-roles",
		middlewares.AuthAndWorkspaceMiddleware(http.HandlerFunc(paginateRolesInCurrentWorkspaceHandler)),
	)

	router.Handle(
		"GET /workspace-invites",
		middlewares.AuthMiddleware(http.HandlerFunc(getUserWorkspaceInvites)),
	)

	router.Handle(
		"GET /accept-reject-workspace-invite",
		middlewares.AuthMiddleware(http.HandlerFunc(acceptOrRejectWorkspaceInvite)),
	)

	router.Handle(
		"POST /revoke-workspace-invite",
		middlewares.AuthMiddleware(http.HandlerFunc(revokeWorkspaceInviteHandler)),
	)

	router.Handle(
		"POST /create-workspace",
		middlewares.AuthMiddleware(http.HandlerFunc(createWorkspaceHandler)),
	)

	router.Handle(
		"DELETE /delete-workspace",
		middlewares.AuthMiddleware(http.HandlerFunc(deleteWorkspaceHandler)),
	)

	router.Handle(
		"POST /add-user-to-workspace",
		middlewares.AuthAndWorkspaceMiddleware(http.HandlerFunc(addUserToWorkspaceHandler)),
	)

	router.Handle(
		"POST /remove-user-from-workspace",
		middlewares.AuthAndWorkspaceMiddleware(http.HandlerFunc(removeUserFromWorkspaceHandler)),
	)

	router.Handle(
		"POST /update-workspace-settings",
		middlewares.AuthAndWorkspaceMiddleware(http.HandlerFunc(updateWorkspaceSettingsHandler)),
	)

	router.Handle("GET /google/oauth-flow", http.HandlerFunc(getGoogleAuthorizeUrl))

	router.Handle("GET /google/callback", http.HandlerFunc(googleOauthCallback))

	router.Handle("GET /github/oauth-flow", http.HandlerFunc(getGithubAuthorizeUrl))

	router.Handle("GET /github/callback", http.HandlerFunc(githubOauthCallback))

	return router
}
