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

	AwsRegion          string
	AwsBucketName      string
	AwsAccessKeyId     string
	AwsSecretAccessKey string
	AwsEndpoint        string

	GoogleOauthClientId     string
	GoogleOauthClientSecret string
	GoogleOauthRedirectUri  string

	GithubOauthClientId     string
	GithubOauthClientSecret string
	GithubOauthRedirectUri  string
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

	Env = Environment{
		Port:                getEnv("PORT", "4000"),
		AppName:             getEnv("APP_NAME", "Bizmate"),
		ServerMode:          serverMode,
		IsProduction:        &isProduction,
		SeedDefaultPassword: getEnv("SEED_DEFAULT_PASSWORD", "password123"),
		SessionSecret:       getEnv("SESSION_SECRET", "dev_secret_key"),
		ClientUrl:           getEnv("WEB_CLIENT_ORIGIN", "http://localhost:3000"),

		PostgresUrl:       getEnv("POSTGRES_URI", "postgres://genos:password@localhost:5432/bizmatedb"),
		MongoUrl:          getEnv("MONGO_URI", "mongodb://genos:password@localhost:27017/bizmatedb?authSource=admin"),
		MongoDatabaseName: getEnv("MONGO_DATABASE_NAME", "bizmatedb"),

		AwsRegion:          getEnv("AWS_REGION", "us-east-1"),
		AwsBucketName:      getEnv("AWS_BUCKET_NAME", "bizmate-localstack-bucket"),
		AwsAccessKeyId:     getEnv("AWS_ACCESS_KEY_ID", "000000000000"),
		AwsSecretAccessKey: getEnv("AWS_SECRET_ACCESS_KEY", "000000000000"),
		AwsEndpoint:        getEnv("AWS_ENDPOINT", "http://localhost:4566"),

		GoogleOauthClientId:     getEnv("GOOGLE_OAUTH_CLIENT_ID"),
		GoogleOauthClientSecret: getEnv("GOOGLE_OAUTH_CLIENT_SECRET"),
		GoogleOauthRedirectUri:  getEnv("GOOGLE_OAUTH_REDIRECT_URI"),

		GithubOauthClientId:     getEnv("GITHUB_OAUTH_CLIENT_ID"),
		GithubOauthClientSecret: getEnv("GITHUB_OAUTH_CLIENT_SECRET"),
		GithubOauthRedirectUri:  getEnv("GITHUB_OAUTH_REDIRECT_URI"),
	}
}
