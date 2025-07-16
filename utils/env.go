package utils

import (
	"fmt"
	"os"

	"github.com/joho/godotenv"
)

type Environment struct {
	Port                string
	AppName             string
	ServerMode          string
	IsProduction        *bool
	SeedDefaultPassword string
	SessionSecret       string
	ClientUrl           string

	PostgresUrl       string
	MongoUrl          string
	MongoDatabaseName string

	GoogleOauthClientId     string
	GoogleOauthClientSecret string
	GoogleOauthRedirectUri  string

	GithubOauthClientId     string
	GithubOauthClientSecret string
	GithubOauthRedirectUri  string

	AwsRegion          string
	AwsBucketName      string
	AwsAccessKeyId     string
	AwsSecretAccessKey string
	AwsEndpoint        string

	// GmailPassword           string
	// GmailAddress            string

	// StripePublicKey  string
	// StripePrivateKey string
}

var Env Environment

func getEnv(key string, defaultValue ...string) string {
	value := os.Getenv(key)
	if value == "" && len(defaultValue) > 0 {
		return defaultValue[0]
	}

	return value
}

func SetupEnv() {
	err := godotenv.Load(".env.local") // this will fail in production because we set environment variables in the server directly
	if err != nil {
		fmt.Println("Error loading .env file", err)
	}

	serverMode := getEnv("SERVER_MODE", "development")
	isProduction := serverMode == "production"

	serverEnv := Environment{
		Port:                getEnv("PORT", "4000"),
		AppName:             getEnv("APP_NAME", "Bizmate"),
		ServerMode:          serverMode,
		IsProduction:        &isProduction,
		SeedDefaultPassword: getEnv("SEED_DEFAULT_PASSWORD"),
		SessionSecret:       getEnv("SESSION_SECRET", "dev_secret_key"),
		ClientUrl:           getEnv("WEB_CLIENT_ORIGIN", "http://localhost:3000"),

		PostgresUrl:       getEnv("POSTGRES_URI", "postgres://genos:password@localhost:5432/bizmatedb"),
		MongoUrl:          getEnv("MONGO_URI", "mongodb://genos:password@localhost:27017/bizmatedb"),
		MongoDatabaseName: getEnv("MONGO_DATABASE_NAME", "bizmatedb"),

		GoogleOauthClientId:     getEnv("GOOGLE_OAUTH_CLIENT_ID"),
		GoogleOauthClientSecret: getEnv("GOOGLE_OAUTH_CLIENT_SECRET"),
		GoogleOauthRedirectUri:  getEnv("GOOGLE_OAUTH_REDIRECT_URI"),

		GithubOauthClientId:     getEnv("GITHUB_OAUTH_CLIENT_ID"),
		GithubOauthClientSecret: getEnv("GITHUB_OAUTH_CLIENT_SECRET"),
		GithubOauthRedirectUri:  getEnv("GITHUB_OAUTH_REDIRECT_URI"),

		// GmailPassword:           getEnv("GMAIL_PASSWORD"),
		// GmailAddress:            getEnv("GMAIL_ADDRESS"),

		// StripePublicKey:  getEnv("STRIPE_PUBLIC_KEY"),
		// StripePrivateKey: getEnv("STRIPE_PRIVATE_KEY"),

		// AwsRegion:          getEnv("AWS_REGION"),
		// AwsBucketName:      getEnv("AWS_BUCKET_NAME"),
		// AwsAccessKeyId:     getEnv("AWS_ACCESS_KEY_ID"),
		// AwsSecretAccessKey: getEnv("AWS_SECRET_ACCESS_KEY"),
	}
	Env = serverEnv
}
