package web

import (
	"embed"
	"io/fs"
	"net/http"
)

//go:embed dist/*
var DistFs embed.FS

func BuildHttpFs() (http.FileSystem, error) {
	dist, err := fs.Sub(DistFs, "dist")
	if err != nil {
		return nil, err
	}

	return http.FS(dist), nil
}
