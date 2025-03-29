include $(PWD)/.env.local

.PHONY: default dev up down gen clean external-deps build new-migration migrate-up migrate-down help

default: build

dev:
	make up
	air

up:
	docker compose up -d

down:
	docker compose down

gen:
	sqlc generate

clean:
	@command mkdir .data
	@command sudo chown -R $(shell whoami):$(shell whoami) .data
	./clean.sh

external-deps:
	@echo "========== Install sqlc for typesafe database queries =========="
	@echo "Use 'go install github.com/sqlc-dev/sqlc/cmd/sqlc@latest' or go to https://docs.sqlc.dev/en/latest/overview/install.html for more details"
	@echo ""
	@echo "============ Install goose for database migrations ============="
	@echo "Use 'curl -fsSL https://raw.githubusercontent.com/pressly/goose/master/install.sh | sh' or go to https://pressly.github.io/goose/installation for more details"
	@echo ""
	@echo "================== Install air for hot reload ==================" 
	@echo "Use 'go install github.com/air-verse/air@latest'"
	@echo ""
	@echo "================= Install nodejs for web app ==================="
	@echo "Use 'curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash - && sudo apt-get install -y nodejs'"
	@echo ""
	@echo "=================== Install pnpm for web app ===================="
	@echo "Use 'npm install -g pnpm'"
	@echo ""

build:
	@echo "Checking if dependencies are met"
	@command -v sqlc > /dev/null || (echo "sqlc not found. Run 'make external-deps' to ensure all external dependencies" && exit 1)
	@command -v goose > /dev/null || (echo "goose not found. Run 'make external-deps' to ensure all external dependencies" && exit 1)
	@command -v air > /dev/null || (echo "air not found. Run 'make external-deps' to ensure all external dependencies" && exit 1)
	@command -v node > /dev/null || (echo "node not found. Run 'curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash - && sudo apt-get install -y nodejs' to ensure all external dependencies" && exit 1)
	@command -v pnpm > /dev/null || (echo "pnpm not found. Run 'npm install -g pnpm' to ensure all external dependencies" && exit 1)
	@echo "All dependencies are met. Proceeding with build"
	@echo ""
	@echo "Building web app"
	cd web && pnpm i && pnpm build && cd ..
	@echo ""
	@command go mod tidy
	@echo ""
	@echo "Building bizmate server"
	(rm -rf bin/bizmate || true) && go build -o bin/bizmate .

new-migration:
	goose -dir db/migrations create $(name) sql

migrate-up:
	goose -dir db/migrations postgres $(POSTGRES_URI) up

migrate-down:
	goose -dir db/migrations postgres $(POSTGRES_URI) down

help:
	@echo "Available targets"
	@echo "  up            - Start the application"
	@echo "  down          - Stop the application"
	@echo "  gen           - Generate sqlc files"
	@echo "  clean         - Clean the project"
	@echo "  external-deps - Install external dependencies"
	@echo "  build         - Build the project"
	@echo "  new-migration - Create a new migration"
	@echo "  migrate-up    - Run all pending migrations"
	@echo "  migrate-down  - Rollback the last migration"
	@echo "  help          - Show this help message"
