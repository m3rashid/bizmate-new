package auth

import (
	"bizmate/utils"
	"encoding/json"
	"net/http"

	"golang.org/x/oauth2"
	"golang.org/x/oauth2/google"
)

func getGoogleOAuthConfig() *oauth2.Config {
	return &oauth2.Config{
		Endpoint:     google.Endpoint,
		ClientID:     utils.Env.GoogleOauthClientId,
		RedirectURL:  utils.Env.GoogleOauthRedirectUri,
		ClientSecret: utils.Env.GoogleOauthClientSecret,
		Scopes: []string{
			"https://www.googleapis.com/auth/userinfo.email",
			"https://www.googleapis.com/auth/userinfo.profile",
		},
	}
}

func getGoogleAuthorizeUrl(w http.ResponseWriter, r *http.Request) {
	googleOauthConfig := getGoogleOAuthConfig()

	authURL := googleOauthConfig.AuthCodeURL("state-token", oauth2.AccessTypeOffline, oauth2.SetAuthURLParam("prompt", "consent"))
	w.Header().Set("Content-Type", "application/json")

	json.NewEncoder(w).Encode(map[string]string{"authorizeUrl": authURL})
}

func googleOauthCallback(w http.ResponseWriter, r *http.Request) {
	baseUri := "http://localhost:3000/auth"

	state := r.URL.Query().Get("state")
	if state != "state-token" {
		http.Redirect(w, r, baseUri+"/failure?error=no_state", http.StatusBadRequest)
		return
	}

	code := r.URL.Query().Get("code")
	googleOauthConfig := getGoogleOAuthConfig()

	token, err := googleOauthConfig.Exchange(r.Context(), code)
	if err != nil {
		http.Redirect(w, r, baseUri+"/failure?error=exchange_failed", http.StatusInternalServerError)
		return
	}

	userInfoResp, err := http.Get("https://www.googleapis.com/oauth2/v2/userinfo?access_token=" + token.AccessToken)
	if err != nil {
		http.Redirect(w, r, baseUri+"/failure?error=exchange_failed", http.StatusInternalServerError)
		return
	}
	defer userInfoResp.Body.Close()

	var userInfo struct {
		Email string `json:"email"`
		Name  string `json:"name"`
	}
	if err := json.NewDecoder(userInfoResp.Body).Decode(&userInfo); err != nil {
		http.Redirect(w, r, baseUri+"/failure?error=user_not_found", http.StatusInternalServerError)
		return
	}

	// TODO: check the user in the database, if not exists: create user

	jwtToken, err := utils.GenerateJWT(utils.PartialUser{UserId: 1, Name: userInfo.Name, Email: userInfo.Email})
	if err != nil {
		http.Redirect(w, r, baseUri+"/failure?error=error", http.StatusInternalServerError)
		return
	}

	http.Redirect(w, r, baseUri+"/success?token="+jwtToken, http.StatusTemporaryRedirect)
}
