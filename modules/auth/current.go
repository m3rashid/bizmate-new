package auth

import (
	"bizmate/repository"
	"bizmate/utils"
	"net/http"
)

func currentUserHandler(w http.ResponseWriter, r *http.Request) {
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
	dbUser, err := queries.GetUserById(r.Context(), user.UserId)
	if err != nil {
		http.Error(w, "User not found", http.StatusNotFound)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	partialUser := utils.ToPartialUser(dbUser)
	w.Write(utils.ToJson(partialUser))
}
