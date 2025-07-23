include $(PWD)/.env.local

.PHONY: build gen clean new-migration migrate-up migrate-down

build:
	@echo "Building web app"
	cd web && pnpm i && pnpm build && cd ..
	@command go mod tidy
	@echo ""
	@echo "Building bizmate server"
	(rm -rf bin/bizmate || true) && go build -o bin/bizmate 

gen:
	sqlc generate

clean:
	@command mkdir .data
	@command sudo chown -R $(shell whoami):$(shell whoami) .data
	@command ./clean.sh

new-migration:
	goose -dir db/migrations create $(name) sql

migrate-up:
	goose -dir db/migrations postgres $(POSTGRES_URI) up

migrate-down:
	goose -dir db/migrations postgres $(POSTGRES_URI) down

migrate-status:
	goose -dir db/migrations postgres $(POSTGRES_URI) status
