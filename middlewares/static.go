package middlewares

import (
	"bizmate/web"
	"net/http"
	"path"
	"strconv"
	"strings"
)

var distFs http.FileSystem

func init() {
	webFs, err := web.BuildHttpFs()
	if err != nil {
		panic(err)
	}
	distFs = webFs
}

func spaFileServerMiddleware(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.Method != http.MethodGet {
			next.ServeHTTP(w, r)
			return
		}

		urlPath := path.Clean(r.URL.Path)
		filePath := strings.TrimPrefix(urlPath, "/")

		if filePath == "" {
			filePath = "index.html"
		}

		file, err := distFs.Open(filePath)
		if err == nil {
			file.Close()

			if filePath == "index.html" {
				w.Header().Set("Cache-Control", "no-store, no-cache")
			} else {
				w.Header().Set("Cache-Control", "public, max-age=31536000, immutable")
			}

			http.FileServer(distFs).ServeHTTP(w, r)
			return
		}

		indexFile, err := distFs.Open("index.html")
		if err != nil {
			http.NotFound(w, r)
			return
		}
		defer indexFile.Close()

		stat, err := indexFile.Stat()
		if err != nil {
			http.NotFound(w, r)
			return
		}

		w.Header().Set("Content-Type", "text/html; charset=utf-8")
		w.Header().Set("Cache-Control", "no-store, no-cache")
		w.Header().Set("Content-Length", strconv.FormatInt(stat.Size(), 10))

		http.ServeContent(w, r, "index.html", stat.ModTime(), indexFile)
	})
}
