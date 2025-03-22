package middlewares

import (
	"context"
	"encoding/json"
	"net/http"
	"slices"
	"strings"
)

const ONE_MB = 1 << 20

var bodyParserAllowedMethods = []string{http.MethodPost, http.MethodPut, http.MethodPatch}

func bodyParserMiddleware(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if !slices.Contains(bodyParserAllowedMethods, r.Method) {
			next.ServeHTTP(w, r)
			return
		}

		r.Body = http.MaxBytesReader(w, r.Body, ONE_MB) // Limit body size to 1MB
		type contextKey string
		bodyDataKey := contextKey("bodyData")
		contentType := r.Header.Get("Content-Type")

		if strings.Contains(contentType, "application/json") { // only JSON is supported
			var data map[string]any
			if err := json.NewDecoder(r.Body).Decode(&data); err != nil {
				http.Error(w, "Error Parsing JSON: "+err.Error(), http.StatusBadRequest)
				return
			}

			ctx := r.Context()
			ctx = context.WithValue(ctx, bodyDataKey, data)
			r = r.WithContext(ctx)
		}

		next.ServeHTTP(w, r)
	})
}
