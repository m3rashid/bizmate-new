package middlewares

import (
	"bizmate/utils"
	"net/http"
	"slices"
)

var allowedDevOrigins = []string{
	"", // origin referring self
	"http://localhost:3000",
	"http://localhost:4000",
	"http://localhost:5173",
}

var allowedProdOrigins = []string{
	"", // origin referring self
	"https://bizmate.m3rashid.in",
}

func responseHeadersMiddleware(next http.Handler) http.Handler {
	var allowedOrigins []string
	if *utils.Env.IsProduction {
		allowedOrigins = allowedProdOrigins
	} else {
		allowedOrigins = allowedDevOrigins
	}

	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Del("X-Powered-By")

		w.Header().Set("X-Content-Type-Options", "nosniff")
		w.Header().Set("X-Frame-Options", "DENY")
		w.Header().Set("X-XSS-Protection", "1; mode=block")

		w.Header().Set("Access-Control-Allow-Credentials", "true")
		w.Header().Set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS")
		w.Header().Set(
			"Access-Control-Allow-Headers",
			"Accept, Content-Type, Content-Length, Accept-Encoding, Authorization, X-Workspace-Id",
		)

		origin := r.Header.Get("Origin")

		if slices.Contains(allowedOrigins, origin) {
			w.Header().Set("Access-Control-Allow-Origin", origin)
		} else {
			w.Header().Set("Access-Control-Allow-Origin", "")
			w.WriteHeader(http.StatusForbidden)
			return
		}

		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusOK)
			return
		}

		next.ServeHTTP(w, r)
	})
}
