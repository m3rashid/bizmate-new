package repository

type AuthProvider string

const (
	AuthProviderCredentials AuthProvider = "credentials"
	AuthProviderGoogle      AuthProvider = "google"
	AuthProviderGithub      AuthProvider = "github"
)
