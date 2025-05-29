package utils

import (
	"fmt"
	"net/http"
)

type PaginationRequestQuery struct {
	Page  int32 `query:"page"`
	Limit int32 `query:"limit"`
}

type PaginationResponse[T any] struct {
	Docs            []T   `json:"docs"`
	Limit           int32 `json:"limit"`
	Count           int   `json:"count"`
	TotalDocs       int64 `json:"totalDocs"`
	CurrentPage     int32 `json:"page"`
	HasNextPage     bool  `json:"hasNextPage"`
	HasPreviousPage bool  `json:"hasPreviousPage"`
}

func (pgRes *PaginationResponse[T]) ParseQuery(r *http.Request, maxLimit int32) error {
	reqQuery := PaginationRequestQuery{}
	if err := parseQueries(r, &reqQuery); err != nil {
		fmt.Println(err)
	}

	pageNo := reqQuery.Page
	if pageNo == 0 {
		pageNo = 1
	}

	pageLimit := min(reqQuery.Limit, maxLimit)
	if reqQuery.Limit == 0 {
		pageLimit = 10
	}

	pgRes.Limit = pageLimit
	pgRes.CurrentPage = pageNo
	return nil
}

func (pgRes *PaginationResponse[T]) BuildPaginationResponse() {
	pgRes.Count = len(pgRes.Docs)
	pgRes.HasNextPage = pgRes.TotalDocs > int64(pgRes.Limit*pgRes.CurrentPage)
	pgRes.HasPreviousPage = pgRes.CurrentPage > 1
	if pgRes.Docs == nil {
		pgRes.Docs = []T{}
	}
}
