package auth

import (
	"bizmate/repository"
	"bizmate/utils"
	"encoding/json"
	"net/http"
	"net/url"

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

	state := getStateWithNextQuery(r.URL.Query().Get("next"))

	authURL := googleOauthConfig.AuthCodeURL(state, oauth2.AccessTypeOffline, oauth2.SetAuthURLParam("prompt", "consent"))
	http.Redirect(w, r, authURL, http.StatusTemporaryRedirect)
}

func googleOauthCallback(w http.ResponseWriter, r *http.Request) {
	baseUri := utils.Env.ClientUrl + "/auth"
	state := r.URL.Query().Get("state")

	next, err := getNextFromState(state)
	if err != nil {
		http.Redirect(w, r, baseUri+"/failure?error=no_state", http.StatusTemporaryRedirect)
		return
	}

	code := r.URL.Query().Get("code")
	googleOauthConfig := getGoogleOAuthConfig()

	token, err := googleOauthConfig.Exchange(r.Context(), code)
	if err != nil {
		http.Redirect(w, r, baseUri+"/failure?error=exchange_failed", http.StatusTemporaryRedirect)
		return
	}

	userInfoResp, err := http.Get("https://www.googleapis.com/oauth2/v2/userinfo?access_token=" + token.AccessToken)
	if err != nil {
		http.Redirect(w, r, baseUri+"/failure?error=exchange_failed", http.StatusTemporaryRedirect)
		return
	}
	defer userInfoResp.Body.Close()

	googleOauthUser := googleOauthUserBody{}
	if err := json.NewDecoder(userInfoResp.Body).Decode(&googleOauthUser); err != nil {
		http.Redirect(w, r, baseUri+"/failure?error=user_not_found", http.StatusTemporaryRedirect)
		return
	}

	if err := utils.ValidateData(&googleOauthUser); err != nil {
		http.Redirect(w, r, baseUri+"/failure?error=user_not_found", http.StatusTemporaryRedirect)
		return
	}

	jwtToken, err := createUserAfterOauth(r.Context(), NewUserBody{
		name:      googleOauthUser.Name,
		email:     googleOauthUser.Email,
		avatarUrl: googleOauthUser.AvatarUrl,
		provider:  repository.AuthProviderGoogle,
	})
	if err != nil {
		http.Redirect(w, r, baseUri+"/failure?error=error", http.StatusTemporaryRedirect)
		return
	}

	successUrl := baseUri + "/success?token=" + jwtToken
	if next != "" {
		successUrl += "&next=" + url.QueryEscape(next)
	}

	http.Redirect(w, r, successUrl, http.StatusTemporaryRedirect)
}
