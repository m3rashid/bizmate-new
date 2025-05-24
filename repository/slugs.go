package repository

type SlugUniqueType uint64

const (
	SlugTypeUser SlugUniqueType = iota + 1
	SlugTypeWorkspace
)

var AllSlugTypes = []SlugUniqueType{
	SlugTypeUser,
	SlugTypeWorkspace,
}
