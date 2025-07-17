package utils

import (
	"bizmate/repository"
	"errors"
	"fmt"
	"net/http"
	"strings"
	"time"

	"github.com/golang-jwt/jwt/v5"
)

type PartialUser struct {
	UserId string `json:"id"`
	Name   string `json:"name"`
	Email  string `json:"email"`
	// AvatarUrl *string `json:"avatar_url"` // todo: tbd
}

type InputClaims struct {
	PartialUser
	jwt.RegisteredClaims
}

type contextKey string

const ContextUserKey contextKey = "user"
const ContextWorkspaceKey contextKey = "workspace"

type JwtPartialUser struct {
	UserId int32  `json:"id"`
	Name   string `json:"name"`
	Email  string `json:"email"`
}

type ResultClaims struct {
	JwtPartialUser
	jwt.RegisteredClaims
}

func GetClaimsFromRequest(r *http.Request) (*ResultClaims, error) {
	authHeader := r.Header.Get("Authorization")
	if authHeader == "" {
		return nil, nil
	}

	parts := strings.Split(authHeader, " ")
	if len(parts) != 2 || parts[0] != "Bearer" {
		return nil, nil
	}

	claims := InputClaims{}
	tokenString := parts[1]

	token, err := jwt.ParseWithClaims(tokenString, &claims, func(token *jwt.Token) (any, error) {
		if _, ok := token.Method.(*jwt.SigningMethodHMAC); !ok {
			return nil, jwt.ErrSignatureInvalid
		}
		return []byte(Env.SessionSecret), nil
	})

	if err != nil {
		fmt.Println(err)
		return nil, err
	}

	if !token.Valid {
		return nil, jwt.ErrSignatureInvalid
	}

	userClaimType, userId, err := IdsFromSlug(claims.UserId)
	if err != nil || userClaimType != repository.SlugTypeUser {
		return nil, errors.New("invalid user id")
	}

	resultClaims := ResultClaims{
		JwtPartialUser: JwtPartialUser{
			UserId: userId,
			Name:   claims.Name,
			Email:  claims.Email,
		},
		RegisteredClaims: claims.RegisteredClaims,
	}

	return &resultClaims, nil
}

func GenerateJWT(user JwtPartialUser) (string, error) {
	now := time.Now()

	userId, err := NewSlugFromId(repository.SlugTypeUser, user.UserId)
	if err != nil {
		return "", err
	}

	claims := &InputClaims{
		PartialUser: PartialUser{UserId: userId, Name: user.Name, Email: user.Email},
		RegisteredClaims: jwt.RegisteredClaims{
			IssuedAt:  jwt.NewNumericDate(now),
			ExpiresAt: jwt.NewNumericDate(now.Add(24 * time.Hour)),
		},
	}

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
	tokenString, err := token.SignedString([]byte(Env.SessionSecret))
	if err != nil {
		return "", err
	}

	return "Bearer " + tokenString, nil
}

// This does not check auth token.
// It assumes that the token is already checked, and the user is authenticated
func GetWorkspaceFromRequest(r *http.Request) (int32, error) {
	workspaceId := r.Header.Get("X-Workspace-Id")
	if workspaceId == "" {
		return 0, errors.New("workspace id is required")
	}

	workspaceClaimType, wId, err := IdsFromSlug(workspaceId)
	if err != nil || workspaceClaimType != repository.SlugTypeWorkspace {
		return 0, errors.New("invalid workspace id")
	}

	return wId, nil
}

func ToPartialUser(user repository.User) PartialUser {
	userId, err := NewSlugFromId(repository.SlugTypeUser, user.ID)
	if err != nil {
		return PartialUser{}
	}

	return PartialUser{
		UserId: userId,
		Name:   user.Name,
		Email:  user.Email,
	}
}

func GetUserAndWorkspaceIdsOrZero(r *http.Request) (int32, int32) {
	claims, err := GetClaimsFromRequest(r)
	if err != nil {
		return 0, 0
	}

	workspaceId, err := GetWorkspaceFromRequest(r)
	if err != nil {
		return 0, 0
	}

	return claims.UserId, workspaceId
}

func GetUserEmailFromRequest(r *http.Request) string {
	claims, err := GetClaimsFromRequest(r)
	if err != nil {
		return ""
	}

	return claims.Email
}
