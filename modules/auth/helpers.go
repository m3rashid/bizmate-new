package auth

import (
	"bizmate/repository"
	"bizmate/utils"
	"context"
	"database/sql"
	"errors"
	"fmt"
	"net/url"
	"strings"

	"golang.org/x/crypto/bcrypt"
)

const (
	user_login                 = "user_login"
	user_logout                = "user_logout"
	user_register              = "user_register"
	create_workspace           = "create_workspace"
	send_workspace_invite      = "send_workspace_invite"
	reject_workspace_invite    = "reject_workspace_invite"
	accept_workspace_invite    = "accept_workspace_invite"
	revoke_workspace_invite    = "revoke_workspace_invite"
	add_user_to_workspace      = "add_user_to_workspace"
	remove_user_from_workspace = "remove_user_from_workspace"
	update_workspace_settings  = "update_workspace_settings"
)

type credentialsLoginBody struct {
	Email    string `json:"email" validate:"required,email"`
	Password string `json:"password" validate:"required"`
}

type credentialsRegisterBody struct {
	credentialsLoginBody
	Name string `json:"name" validate:"required"`
}

type updateUserToWorkspaceBody struct {
	WorkspaceId int32 `json:"workspace_id" validate:"required"`
	UserId      int32 `json:"user_id" validate:"required"`
}

type createWorkspaceBody struct {
	Name        string `json:"name" validate:"required,min=3,max=15"`
	ColorTheme  string `json:"color_theme" validate:"required"`
	ColorMode   int32  `json:"color_mode" validate:"required"`
	Description string `json:"description"`
}

type deleteWorkspaceBody struct {
	WorkspaceId int32 `json:"workspace_id" validate:"required"`
}

type googleOauthUserBody struct {
	Email     string `json:"email" validate:"required,email"`
	Name      string `json:"name" validate:"required"`
	AvatarUrl string `json:"picture"`
}

type githubOauthUserBody struct {
	Email     string `json:"email" validate:"required,email"`
	Name      string `json:"name" validate:"required"`
	AvatarUrl string `json:"avatar_url"`
	Username  string `json:"login"`
}

type githubOauthEmail struct {
	Email    string `json:"email" validate:"required,email"`
	Primary  bool   `json:"primary"`
	Verified bool   `json:"verified"`
}

type acceptOrRejectWorkspaceInviteReq struct {
	WorkspaceID int32 `json:"workspaceId" validate:"required"`
	Accepted    *bool `json:"accepted" validate:"required"`
}

type updateWorkspaceSettingsBody struct {
	Name        string `json:"name" validate:"required,min=3,max=15"`
	ColorTheme  string `json:"color_theme" validate:"required"`
	ColorMode   int32  `json:"color_mode" validate:"required"`
	Description string `json:"description"`
}

type revokeWorkspaceInviteBody struct {
	Email string `json:"email" validate:"required,email"`
}

func comparePassword(plain, hash string) bool {
	if err := bcrypt.CompareHashAndPassword([]byte(hash), []byte(plain)); err != nil {
		fmt.Println(err)
		return false
	}
	return true
}

func hashPassword(password string) (string, error) {
	bytes, err := bcrypt.GenerateFromPassword([]byte(password), 14)
	if err != nil {
		return "", err
	}

	return string(bytes), nil
}

type NewUserBody struct {
	email         string
	name          string
	provider      repository.AuthProvider
	avatarUrl     string
	oauthUsername string
}

func getStateWithNextQuery(next string) string {
	state := "state-token"
	if next != "" {
		state = state + "|next=" + url.QueryEscape(next)
	}

	return state
}

func getNextFromState(state string) (string, error) {
	stateParts := strings.Split(state, "|")
	if len(stateParts) == 0 || stateParts[0] != "state-token" {
		return "", errors.New("no_state")
	}

	var next string
	for _, part := range stateParts[1:] {
		if after, ok := strings.CutPrefix(part, "next="); ok {
			nextEncoded := after
			var err error
			next, err = url.QueryUnescape(nextEncoded)
			if err != nil {
				next = "" // If decoding fails, ignore the next parameter
			}
			break
		}
	}

	return next, nil
}

func createUserAfterOauth(ctx context.Context, userBody NewUserBody) (string, error) {
	pgConn, err := utils.GetPostgresDB()
	if err != nil {
		return "", err
	}

	var user repository.User
	queries := repository.New(pgConn)

	dbUser, err := queries.GetUserByEmail(ctx, userBody.email)
	if err != nil && !errors.Is(err, sql.ErrNoRows) {
		return "", err
	}

	if dbUser.ID != 0 { // user was found
		user = dbUser
	} else { // user not found: create a new user
		newUser, err := queries.CreateUser(ctx, repository.CreateUserParams{
			Password:      "",
			RefreshToken:  "",
			Name:          userBody.name,
			Email:         userBody.email,
			Provider:      userBody.provider,
			AvatarUrl:     &userBody.avatarUrl,
			OauthUsername: &userBody.oauthUsername,
		})
		if err != nil {
			return "", err
		}

		user = newUser
	}

	return utils.GenerateJWT(utils.PartialUser{UserId: user.ID, Name: user.Name, Email: user.Email})
}
