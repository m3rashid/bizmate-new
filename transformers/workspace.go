package transformers

import (
	"bizmate/repository"
	"bizmate/utils"
)

type TransformedWorkspace struct {
	repository.Workspace
	ID          string `json:"id"`
	CreatedByID string `json:"created_by_id"`
}

func TransformWorkspace(ws repository.Workspace) (TransformedWorkspace, error) {
	createdById, err := utils.NewSlugFromId(repository.SlugTypeUser, ws.CreatedByID)
	if err != nil {
		return TransformedWorkspace{}, err
	}

	wsId, err := utils.NewSlugFromId(repository.SlugTypeWorkspace, ws.ID)
	if err != nil {
		return TransformedWorkspace{}, err
	}
	return TransformedWorkspace{Workspace: ws, CreatedByID: createdById, ID: wsId}, nil
}

func TransformWorkspaces(wss []repository.Workspace) ([]TransformedWorkspace, error) {
	var res = make([]TransformedWorkspace, len(wss))

	for i := range wss {
		tws, err := TransformWorkspace(wss[i])
		if err != nil {
			return res, err
		}
		res[i] = tws
	}
	return res, nil
}
