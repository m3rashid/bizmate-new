package transformers

import (
	"bizmate/repository"
	"bizmate/utils"
)

type TransformedRole struct {
	repository.Role
	ID          string `json:"id"`
	WorkspaceID string `json:"workspace_id"`
	CreatedByID string `json:"created_by_id"`
}

func TransformRole(role repository.Role) (TransformedRole, error) {
	roleId, err := utils.NewSlugFromId(repository.SlugTypeRole, role.ID)
	if err != nil {
		return TransformedRole{}, err
	}

	workspaceId, err := utils.NewSlugFromId(repository.SlugTypeWorkspace, role.WorkspaceID)
	if err != nil {
		return TransformedRole{}, err
	}

	createdById, err := utils.NewSlugFromId(repository.SlugTypeUser, role.CreatedByID)
	if err != nil {
		return TransformedRole{}, err
	}

	return TransformedRole{
		Role:        role,
		ID:          roleId,
		WorkspaceID: workspaceId,
		CreatedByID: createdById,
	}, nil
}
