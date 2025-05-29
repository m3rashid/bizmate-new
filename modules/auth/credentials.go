package auth

import (
	"bizmate/repository"
	"bizmate/utils"
	"net/http"
)

func credentialsRegisterHandler(w http.ResponseWriter, r *http.Request) {
	body := credentialsRegisterBody{}
	if err := utils.ParseBodyAndValidate(w, r, &body); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	pgConn, err := utils.GetPostgresDB()
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	queries := repository.New(pgConn)
	dbUser, err := queries.GetUserByEmail(r.Context(), body.Email)
	if err == nil || dbUser.ID != 0 {
		http.Error(w, "User already exists", http.StatusConflict)
		return
	}

	hashedPassword, err := hashPassword(body.Password)
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	user, err := queries.CreateUser(r.Context(), repository.CreateUserParams{
		Name:         body.Name,
		Email:        body.Email,
		Password:     hashedPassword,
		Provider:     repository.AuthProviderCredentials,
		RefreshToken: "",
	})
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	partialUser := utils.ToPartialUser(user)
	token, err := utils.GenerateJWT(utils.JwtPartialUser{UserId: user.ID, Name: user.Name, Email: user.Email})
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	w.Write(utils.ToJson(map[string]any{"user": partialUser, "token": token}))
}

func credentialsLoginHandler(w http.ResponseWriter, r *http.Request) {
	body := credentialsLoginBody{}
	if err := utils.ParseBodyAndValidate(w, r, &body); err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	pgConn, err := utils.GetPostgresDB()
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	queries := repository.New(pgConn)
	dbUser, err := queries.GetUserByEmail(r.Context(), body.Email)
	if err != nil {
		http.Error(w, "Credentials do not match", http.StatusNotFound)
		return
	}

	if dbUser.Provider != repository.AuthProviderCredentials {
		http.Error(w, "Credentials do not match", http.StatusUnauthorized)
		return
	}

	if !comparePassword(body.Password, dbUser.Password) {
		http.Error(w, "Credentials do not match", http.StatusUnauthorized)
		return
	}

	partialUser := utils.ToPartialUser(dbUser)
	token, err := utils.GenerateJWT(utils.JwtPartialUser{UserId: dbUser.ID, Name: dbUser.Name, Email: dbUser.Email})
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	w.Write(utils.ToJson(map[string]any{"user": partialUser, "token": token}))
}
