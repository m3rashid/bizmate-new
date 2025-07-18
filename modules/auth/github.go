package auth

import (
	"bizmate/repository"
	"bizmate/utils"
	"encoding/json"
	"net/http"
	"net/url"

	"golang.org/x/oauth2"
	"golang.org/x/oauth2/github"
)

func getGithubOAuthConfig() *oauth2.Config {
	return &oauth2.Config{
		Endpoint:     github.Endpoint,
		ClientID:     utils.Env.GithubOauthClientId,
		ClientSecret: utils.Env.GithubOauthClientSecret,
		RedirectURL:  utils.Env.GithubOauthRedirectUri,
		Scopes:       []string{"read:user", "user:email"},
	}
}

func getGithubAuthorizeUrl(w http.ResponseWriter, r *http.Request) {
	githubOauthConfig := getGithubOAuthConfig()
	state := getStateWithNextQuery(r.URL.Query().Get("next"))

	authURL := githubOauthConfig.AuthCodeURL(state, oauth2.AccessTypeOffline)
	w.Header().Set("Content-Type", "application/json")

	http.Redirect(w, r, authURL, http.StatusTemporaryRedirect)
}

func githubOauthCallback(w http.ResponseWriter, r *http.Request) {
	baseUri := utils.Env.ClientUrl + "/auth"
	state := r.URL.Query().Get("state")

	next, err := getNextFromState(state)
	if err != nil {
		http.Redirect(w, r, baseUri+"/failure?error=no_state", http.StatusTemporaryRedirect)
		return
	}

	code := r.URL.Query().Get("code")
	githubOauthConfig := getGithubOAuthConfig()

	token, err := githubOauthConfig.Exchange(r.Context(), code)
	if err != nil {
		http.Redirect(w, r, baseUri+"/failure?error=exchange_failed", http.StatusTemporaryRedirect)
		return
	}

	req, _ := http.NewRequest("GET", "https://api.github.com/user", nil)
	req.Header.Set("Authorization", "Bearer "+token.AccessToken)
	client := &http.Client{}
	userInfoResp, err := client.Do(req)
	if err != nil {
		http.Redirect(w, r, baseUri+"/failure?error=exchange_failed", http.StatusTemporaryRedirect)
		return
	}
	defer userInfoResp.Body.Close()

	userInfo := githubOauthUserBody{}
	if err := json.NewDecoder(userInfoResp.Body).Decode(&userInfo); err != nil {
		http.Redirect(w, r, baseUri+"/failure?error=user_not_found", http.StatusTemporaryRedirect)
		return
	}

	if len(userInfo.Email) == 0 {
		emailReq, _ := http.NewRequest("GET", "https://api.github.com/user/emails", nil)
		emailReq.Header.Set("Authorization", "Bearer "+token.AccessToken)
		emailResp, err := client.Do(emailReq)
		if err != nil {
			http.Redirect(w, r, baseUri+"/failure?error=user_not_found", http.StatusTemporaryRedirect)
			return
		}
		defer emailResp.Body.Close()

		var emails []githubOauthEmail
		if err := json.NewDecoder(emailResp.Body).Decode(&emails); err != nil {
			http.Redirect(w, r, baseUri+"/failure?error=user_not_found", http.StatusTemporaryRedirect)
			return
		}

		for _, email := range emails {
			err := utils.ValidateData(&email)
			if err != nil {
				continue
			}

			if email.Verified && email.Primary {
				userInfo.Email = email.Email
				break
			}
		}

		if len(userInfo.Email) == 0 {
			http.Redirect(w, r, baseUri+"/failure?error=no_primary_email", http.StatusTemporaryRedirect)
			return
		}
	}

	jwtToken, err := createUserAfterOauth(r.Context(), NewUserBody{
		email:         userInfo.Email,
		name:          userInfo.Name,
		oauthUsername: userInfo.Username,
		avatarUrl:     userInfo.AvatarUrl,
		provider:      repository.AuthProviderGithub,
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
