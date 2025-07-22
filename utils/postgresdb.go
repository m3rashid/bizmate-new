package utils

import (
	"context"

	"github.com/jackc/pgx/v5/pgxpool"
	_ "github.com/lib/pq"
)

var postgresDbPool *pgxpool.Pool

const NoRowsInResultSet = "no rows in result set"

func GetPostgresDB() (*pgxpool.Pool, error) {
	if postgresDbPool == nil {
		db, err := getPostgresDbConnection()
		if err != nil {
			return nil, err
		}
		postgresDbPool = db
	}

	return postgresDbPool, nil
}

func getPostgresDbConnection() (*pgxpool.Pool, error) {
	pool, err := pgxpool.New(context.Background(), Env.PostgresUrl)
	if err != nil {
		return nil, err
	}
	return pool, nil
}

func pingDataBaseToCheckTableExists(tableName string) error {
	db, err := GetPostgresDB()
	if err != nil {
		return err
	}

	rows, err := db.Query(context.Background(), "SELECT 1 FROM "+tableName)
	if err != nil {
		return err
	}

	rows.Close()
	return nil
}

func PingDatabaseToCheck() error {
	tables := []string{"users", "workspaces", "roles"}
	for _, table := range tables {
		err := pingDataBaseToCheckTableExists(table)
		if err != nil {
			return err
		}
	}
	return nil
}
