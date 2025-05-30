package transformers

import (
	"bizmate/repository"
	"bizmate/utils"
	"fmt"
)

type TransformedWorkflow struct {
	repository.Workflow
	ID          string `json:"id"`
	WorkspaceID string `json:"workspace_id"`
	CreatedByID string `json:"created_by_id"`
	Status      string `json:"status"`
	TriggerType string `json:"trigger_type"`
}

func GetWorkflowIdFromSlug(slug string) (int32, error) {
	slugType, workflowId, err := utils.IdsFromSlug(slug)
	if err != nil {
		return 0, err
	}

	if slugType != repository.SlugTypeWorkflow {
		return 0, fmt.Errorf("invalid slug type: %d", slugType)
	}

	return workflowId, nil
}

func TransformWorkflow(workflow repository.Workflow) (TransformedWorkflow, error) {
	workflowId, err := utils.NewSlugFromId(repository.SlugTypeWorkflow, workflow.ID)
	if err != nil {
		return TransformedWorkflow{}, err
	}

	workspaceId, err := utils.NewSlugFromId(repository.SlugTypeWorkspace, workflow.WorkspaceID)
	if err != nil {
		return TransformedWorkflow{}, err
	}

	createdById, err := utils.NewSlugFromId(repository.SlugTypeUser, workflow.CreatedByID)
	if err != nil {
		return TransformedWorkflow{}, err
	}

	return TransformedWorkflow{
		Workflow:    workflow,
		ID:          workflowId,
		WorkspaceID: workspaceId,
		CreatedByID: createdById,
		Status:      workflow.Status.String(),
		TriggerType: workflow.TriggerType.String(),
	}, nil
}
