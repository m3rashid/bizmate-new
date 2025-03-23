package auth

import (
	"fmt"

	"golang.org/x/crypto/bcrypt"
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
	Name        string `json:"name" validate:"required"`
	Description string `json:"description"`
}

type deleteWorkspaceBody struct {
	WorkspaceId int32 `json:"workspace_id" validate:"required"`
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
