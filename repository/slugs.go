package repository

type SlugUniqueType uint64

const (
	SlugTypeUser SlugUniqueType = iota + 1
	SlugTypeRole
	SlugTypeWorkspace
	SlugTypeWorkflow
	SlugTypeForm
	SlugTypeFormSubmission
)

var AllSlugTypes = []SlugUniqueType{
	SlugTypeUser,
	SlugTypeRole,
	SlugTypeWorkspace,
	SlugTypeWorkflow,
	SlugTypeForm,
	SlugTypeFormSubmission,
}
