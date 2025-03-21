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

build:
	@echo "Building bizmate"
	cd web && pnpm i && pnpm build && cd ..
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
