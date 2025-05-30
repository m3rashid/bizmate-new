package workflows

import (
	"bizmate/repository"
	"bizmate/utils"
	"net/http"
)

type createWorkflowRequest struct {
	Name        string `json:"name" validate:"required,min=3,max=255"`
	Description string `json:"description" validate:"max=1024"`
	TriggerType string `json:"trigger_type" validate:"required"`
	ActionType  string `json:"action_type" validate:"required,min=3,max=255"`
}

type createWorkflowRequestBody struct {
	createWorkflowRequest
	TriggerType repository.WorkflowTriggerType
}

func validateCreateWorkflowRequest(w http.ResponseWriter, r *http.Request) (createWorkflowRequestBody, error) {
	body := createWorkflowRequest{}
	if err := utils.ParseBodyAndValidate(w, r, &body); err != nil {
		return createWorkflowRequestBody{}, err
	}

	triggerType, err := repository.StringToWorkflowTriggerType(body.TriggerType)
	if err != nil {
		return createWorkflowRequestBody{}, err
	}

	return createWorkflowRequestBody{
		createWorkflowRequest: body,
		TriggerType:           triggerType,
	}, nil
}

type updateWorkflowRequest struct {
	Name        string `json:"name" validate:"required,min=3,max=255"`
	Description string `json:"description" validate:"max=1024"`
	TriggerType string `json:"trigger_type" validate:"required"`
	ActionType  string `json:"action_type" validate:"required,min=3,max=255"`
	Status      string `json:"status" validate:"required"`
}

type updateWorkflowRequestBody struct {
	updateWorkflowRequest
	TriggerType repository.WorkflowTriggerType
	Status      repository.WorkflowStatus
}

func validateUpdateWorkflowRequest(w http.ResponseWriter, r *http.Request) (updateWorkflowRequestBody, error) {
	body := updateWorkflowRequest{}
	if err := utils.ParseBodyAndValidate(w, r, &body); err != nil {
		return updateWorkflowRequestBody{}, err
	}

	triggerType, err := repository.StringToWorkflowTriggerType(body.TriggerType)
	if err != nil {
		return updateWorkflowRequestBody{}, err
	}

	status, err := repository.StringToWorkflowStatus(body.Status)
	if err != nil {
		return updateWorkflowRequestBody{}, err
	}

	return updateWorkflowRequestBody{
		updateWorkflowRequest: body,
		TriggerType:           triggerType,
		Status:                status,
	}, nil
}
