package auth

import (
	"bizmate/repository"
	"bizmate/utils"
	"context"
	"net/http"
)

func getUserWorkspaceInvites(w http.ResponseWriter, r *http.Request) {
	user := r.Context().Value(utils.ContextUserKey).(*utils.ResultClaims)
	if user == nil {
		http.Error(w, "Unauthorized", http.StatusUnauthorized)
		return
	}

	pgConn, err := utils.GetPostgresDB()
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	queries := repository.New(pgConn)
	invites, err := queries.GetWorkspaceInviteByEmail(r.Context(), user.Email)
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	w.Write(utils.ToJson(invites))
}

func acceptOrRejectWorkspaceInviteMutate(ctx context.Context, user *utils.ResultClaims, reqBody acceptOrRejectWorkspaceInviteReq) error {
	pgConn, err := utils.GetPostgresDB()
	if err != nil {
		return err
	}

	queries := repository.New(pgConn)

	if *reqBody.Accepted {
		tx, err := pgConn.Begin(ctx)
		if err != nil {
			return err
		}

		txQueries := queries.WithTx(tx)

		invite, err := txQueries.GetInviteById(ctx, repository.GetInviteByIdParams{})
		if err != nil {
			tx.Rollback(ctx)
			return err
		}

		if err := txQueries.AddUserToWorkspace(ctx, repository.AddUserToWorkspaceParams{
			UserID:      user.UserId,
			WorkspaceID: invite.WorkspaceID,
		}); err != nil {
			tx.Rollback(ctx)
			return err
		}

		if err := txQueries.DeleteWorkspaceInvite(ctx, repository.DeleteWorkspaceInviteParams{
			WorkspaceID: invite.WorkspaceID,
			Email:       user.Email,
		}); err != nil {
			tx.Rollback(ctx)
			return err
		}

		if err := tx.Commit(ctx); err != nil {
			tx.Rollback(ctx)
			return err
		}
	} else {
		if err := queries.DeleteWorkspaceInvite(ctx, repository.DeleteWorkspaceInviteParams{
			WorkspaceID: reqBody.WorkspaceID,
			Email:       user.Email,
		}); err != nil {
			return err
		}
	}

	return nil
}

func acceptOrRejectWorkspaceInvite(w http.ResponseWriter, r *http.Request) {
	claims, err := utils.GetClaimsFromRequest(r)
	if err != nil {
		http.Error(w, "Unauthorized", http.StatusUnauthorized)
		return
	}

	reqBody := acceptOrRejectWorkspaceInviteReq{}
	if err := utils.ParseBodyAndValidate(w, r, &reqBody); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	if err := acceptOrRejectWorkspaceInviteMutate(r.Context(), claims, reqBody); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	go utils.LogInfo(accept_workspace_invite, claims.Email, reqBody.WorkspaceID, repository.WorkspaceObjectType)
	w.WriteHeader(http.StatusNoContent)
}
