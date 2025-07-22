package hr

import (
	"bizmate/middlewares"
	"bizmate/repository"
	"net/http"
)

func SetupRoute() *http.ServeMux {
	router := http.NewServeMux()

	router.Handle(
		"GET /all",
		middlewares.AuthAndWorkspaceMiddleware(http.HandlerFunc(getUserPermissions)),
	)

	router.Handle(
		"GET /user-roles/{userId}/all",
		middlewares.AuthAndWorkspaceMiddleware(http.HandlerFunc(getUserRoles)),
	)

	router.Handle(
		"GET /user-bare-permissions/{userId}/all",
		middlewares.AuthAndWorkspaceMiddleware(http.HandlerFunc(getUserBarePermissionsOnly)),
	)

	router.Handle(
		"GET /users/all",
		middlewares.AuthAndWorkspaceMiddleware(http.HandlerFunc(paginateUsersInCurrentWorkspaceHandler)),
	)

	router.Handle(
		"GET /roles/all",
		middlewares.AuthAndWorkspaceMiddleware(http.HandlerFunc(getAllRolesByWorkspaceId)),
	)

	router.Handle(
		"GET /roles/one/{roleId}",
		middlewares.AuthAndWorkspaceMiddleware(http.HandlerFunc(getRoleById)),
	)

	router.Handle(
		"POST /roles/create",
		middlewares.AuthAndWorkspaceMiddleware(
			middlewares.CheckPermissionMiddleware(
				repository.RoleObjectType,
				repository.PermissionLevelCreate,
				http.HandlerFunc(createRole),
			),
		),
	)

	router.Handle(
		"POST /roles/update",
		middlewares.AuthAndWorkspaceMiddleware(
			middlewares.CheckPermissionMiddleware(
				repository.RoleObjectType, repository.PermissionLevelUpdate,
				http.HandlerFunc(updateRole),
			),
		),
	)

	router.Handle(
		"POST /roles/delete",
		middlewares.AuthAndWorkspaceMiddleware(
			middlewares.CheckPermissionMiddleware(
				repository.RoleObjectType, repository.PermissionLevelDelete,
				http.HandlerFunc(deleteRole),
			),
		),
	)

	router.Handle(
		"POST /roles/add-user",
		middlewares.AuthAndWorkspaceMiddleware(
			middlewares.CheckPermissionMiddleware(
				repository.PermissionObjectType, repository.PermissionLevelCreate,
				http.HandlerFunc(addUserToRole),
			),
		),
	)

	router.Handle(
		"POST /roles/remove-user",
		middlewares.AuthAndWorkspaceMiddleware(
			middlewares.CheckPermissionMiddleware(
				repository.RoleObjectType, repository.PermissionLevelDelete,
				http.HandlerFunc(removeUserFromRole),
			),
		),
	)

	router.Handle(
		"POST /add-bare-permission",
		middlewares.AuthAndWorkspaceMiddleware(
			middlewares.CheckPermissionMiddleware(
				repository.PermissionObjectType, repository.PermissionLevelCreate,
				http.HandlerFunc(addBarePermissionToUser),
			),
		),
	)

	router.Handle(
		"POST /remove-bare-permission",
		middlewares.AuthAndWorkspaceMiddleware(
			middlewares.CheckPermissionMiddleware(
				repository.PermissionObjectType, repository.PermissionLevelCreate,
				http.HandlerFunc(removeBarePermissionFromUser),
			),
		),
	)

	return router
}
