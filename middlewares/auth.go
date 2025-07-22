package middlewares

import (
	"bizmate/cache"
	"bizmate/repository"
	"bizmate/utils"
	"context"
	"fmt"
	"net/http"
)

type AuthConfig struct {
	AllowAnonymous *bool
}

// This is not intended to be used as a global middleware.
// Only use in routes where you want to get the authenticated user.
func AuthMiddleware(next http.Handler, configs ...AuthConfig) http.Handler {
	if len(configs) == 0 {
		configs = append(configs, AuthConfig{})
	}

	config := configs[0]
	allowAnonymous := false
	if config.AllowAnonymous != nil {
		allowAnonymous = *config.AllowAnonymous
	}

	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		claims, err := utils.GetClaimsFromRequest(r)
		if err != nil {
			fmt.Println("AuthMiddleware 1", err)
			http.Error(w, "Unauthorized", http.StatusUnauthorized)
			return
		}

		if claims == nil {
			if allowAnonymous {
				next.ServeHTTP(w, r)
				return
			}
			http.Error(w, "Unauthorized", http.StatusUnauthorized)
			return
		}

		ctx := context.WithValue(r.Context(), utils.ContextUserKey, claims)
		next.ServeHTTP(w, r.WithContext(ctx))
	})
}

type AuthAndWorkspaceConfig struct {
	AllowAnonymous        *bool
	AllowWithoutWorkspace *bool
}

func AuthAndWorkspaceMiddleware(next http.Handler, configs ...AuthAndWorkspaceConfig) http.Handler {
	config := AuthAndWorkspaceConfig{}

	if len(configs) > 0 {
		config = configs[0]
	}

	allowAnonymous := false
	allowWithoutWorkspace := false

	if config.AllowAnonymous != nil {
		allowAnonymous = *config.AllowAnonymous
	}

	if config.AllowWithoutWorkspace != nil {
		allowWithoutWorkspace = *config.AllowWithoutWorkspace
	}

	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		claims, err := utils.GetClaimsFromRequest(r)
		if err != nil || claims == nil {
			if allowAnonymous {
				next.ServeHTTP(w, r)
				return
			}

			http.Error(w, "Unauthorized", http.StatusUnauthorized)
			return
		}

		workspaceId, err := utils.GetWorkspaceFromRequest(r)
		if err != nil {
			if allowWithoutWorkspace {
				next.ServeHTTP(w, r)
				return
			}

			http.Error(w, "Unauthorized", http.StatusUnauthorized)
			return
		}

		if err := checkIfUserExistsInThisWorkspace(r.Context(), claims.UserId, workspaceId); err != nil {
			http.Error(w, "Unauthorized", http.StatusUnauthorized)
			return
		}

		ctx := context.WithValue(r.Context(), utils.ContextUserKey, claims)
		ctx = context.WithValue(ctx, utils.ContextWorkspaceKey, workspaceId)

		next.ServeHTTP(w, r.WithContext(ctx))
	})
}

func checkIfUserExistsInThisWorkspace(ctx context.Context, userId, workspaceId int32) error {
	if cache.CheckIfUserExistsInThisWorkspace(userId, workspaceId) {
		return nil
	}

	pgConn, err := utils.GetPostgresDB()
	if err != nil {
		return err
	}

	queries := repository.New(pgConn)
	if _, err := queries.CheckUserExistsForTheWorkspace(ctx, repository.CheckUserExistsForTheWorkspaceParams{
		UserID:      userId,
		WorkspaceID: workspaceId,
	}); err != nil {
		return err
	}

	return nil
}
