package middlewares

import (
	"net/http"
	"strings"
)

type Middleware func(http.Handler) http.Handler

func createStack(middlewares ...Middleware) Middleware {
	return func(next http.Handler) http.Handler {
		for i := len(middlewares) - 1; i >= 0; i-- {
			x := middlewares[i]
			next = x(next)
		}
		return next
	}
}

func routerToMiddleware(router *http.ServeMux) Middleware {
	return func(next http.Handler) http.Handler {
		return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			if strings.HasPrefix(r.URL.Path, "/api") {
				router.ServeHTTP(w, r)
				return
			}

			if next != nil {
				next.ServeHTTP(w, r)
			} else {
				http.NotFound(w, r)
			}
		})
	}
}

func CreateRouterStack(router *http.ServeMux) http.Handler {
	return createStack(
		corsMiddleware,
		bodyParserMiddleware,
		logingMiddleware,
		routerToMiddleware(router),
		spaFileServerMiddleware,
		globalErrorHandlerMiddleware,
	)(nil)
}
