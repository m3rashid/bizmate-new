package repository

import "fmt"

type WorkflowStatus uint

const (
	WorkflowStatusDraft WorkflowStatus = iota
	WorkflowStatusInactive
	WorkflowStatusActive
	WorkflowStatusDeleted
)

func (ws WorkflowStatus) String() string {
	switch ws {
	case WorkflowStatusDraft:
		return "draft"
	case WorkflowStatusInactive:
		return "inactive"
	case WorkflowStatusActive:
		return "active"
	case WorkflowStatusDeleted:
		return "deleted"
	default:
		return "unknown"
	}
}

func StringToWorkflowStatus(status string) (WorkflowStatus, error) {
	switch status {
	case "draft":
		return WorkflowStatusDraft, nil
	case "inactive":
		return WorkflowStatusInactive, nil
	case "active":
		return WorkflowStatusActive, nil
	case "deleted":
		return WorkflowStatusDeleted, nil
	default:
		return 0, fmt.Errorf("invalid workflow status: %s", status)
	}
}

type WorkflowTriggerType uint

const (
	WorkflowTriggerTypeManual WorkflowTriggerType = iota + 1
	WorkflowTriggerTypeFormSubmission
	WorkflowTriggerTypeCron
)

func (wt WorkflowTriggerType) String() string {
	switch wt {
	case WorkflowTriggerTypeManual:
		return "manual"
	case WorkflowTriggerTypeFormSubmission:
		return "form_submission"
	case WorkflowTriggerTypeCron:
		return "cron"
	default:
		return "unknown"
	}
}

func StringToWorkflowTriggerType(triggerType string) (WorkflowTriggerType, error) {
	switch triggerType {
	case "manual":
		return WorkflowTriggerTypeManual, nil
	case "form_submission":
		return WorkflowTriggerTypeFormSubmission, nil
	case "cron":
		return WorkflowTriggerTypeCron, nil
	default:
		return 0, fmt.Errorf("invalid workflow trigger type: %s", triggerType)
	}
}
