package utils

import (
	"bizmate/repository"
	"fmt"
	"net/http"
	"strconv"
	"strings"
	"time"

	"github.com/golang-jwt/jwt/v5"
)

type PartialUser struct {
	UserId int32  `json:"id"`
	Name   string `json:"name"`
	Email  string `json:"email"`
	// AvatarUrl *string `json:"avatar_url"` // todo: tbd
}

type Claims struct {
	PartialUser
	jwt.RegisteredClaims
}

type contextKey string

const ContextUserKey contextKey = "user"
const ContextWorkspaceKey contextKey = "workspace"

func GetClaimsFromRequest(r *http.Request) (*Claims, error) {
	authHeader := r.Header.Get("Authorization")
	if authHeader == "" {
		return nil, nil
	}

	parts := strings.Split(authHeader, " ")
	if len(parts) != 2 || parts[0] != "Bearer" {
		return nil, nil
	}

	claims := Claims{}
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

	return &claims, nil
}

func GenerateJWT(user PartialUser) (string, error) {
	now := time.Now()
	claims := &Claims{
		PartialUser: user,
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
		return 0, nil
	}

	i32, err := strconv.ParseInt(workspaceId, 10, 32)
	return int32(i32), err
}

func ToPartialUser(user repository.User) PartialUser {
	return PartialUser{
		UserId: user.ID,
		Name:   user.Name,
		Email:  user.Email,
	}
}

func GetUserAndWorkspaceIdsOrZero(r *http.Request) (userId int32, workspaceId int32) {
	claims, err := GetClaimsFromRequest(r)
	if err != nil {
		return 0, 0
	}

	wId, err := GetWorkspaceFromRequest(r)
	if err != nil {
		return 0, 0
	}

	return claims.UserId, wId
}
