package workflows

import (
	"bizmate/repository"
	"bizmate/utils"
	"net/http"
	"strconv"
)

func getOneWorkflow(w http.ResponseWriter, r *http.Request) {
	workflowIdStr := r.PathValue("workflowId")
	if workflowIdStr == "" {
		http.Error(w, "Workflow ID is required", http.StatusBadRequest)
		return
	}

	workflowId, err := strconv.ParseInt(workflowIdStr, 10, 32)
	if err != nil {
		http.Error(w, "Invalid Workflow ID", http.StatusBadRequest)
		return
	}

	pgConn, err := utils.GetPostgresDB()
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	queries := repository.New(pgConn)
	workflow, err := queries.GetWorkflowById(r.Context(), int32(workflowId))
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	w.Write(utils.ToJson(workflow))
}

func createNewWorkflow(w http.ResponseWriter, r *http.Request) {
	userId, workspaceId := utils.GetUserAndWorkspaceIdsOrZero(r)
	if workspaceId == 0 || userId == 0 {
		http.Error(w, "Unauthorized", http.StatusUnauthorized)
		return
	}

	body, err := validateCreateWorkflowRequest(w, r)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	pgConn, err := utils.GetPostgresDB()
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	queries := repository.New(pgConn)
	if err = queries.CreateWorkflow(r.Context(), repository.CreateWorkflowParams{
		Name:        body.Name,
		Description: body.Description,
		TriggerType: body.TriggerType,
		ActionType:  body.ActionType,
		WorkspaceID: workspaceId,
		CreatedByID: userId,
		Status:      repository.WorkflowStatusDraft,
		// TODO: add nodes, edges, variables
	}); err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	w.WriteHeader(http.StatusCreated)
}

func updateWorkflow(w http.ResponseWriter, r *http.Request) {
	userId, workspaceId := utils.GetUserAndWorkspaceIdsOrZero(r)
	if workspaceId == 0 || userId == 0 {
		http.Error(w, "Unauthorized", http.StatusUnauthorized)
		return
	}

	workflowIdStr := r.PathValue("workflowId")
	if workflowIdStr == "" {
		http.Error(w, "Workflow ID is required", http.StatusBadRequest)
		return
	}

	body, err := validateUpdateWorkflowRequest(w, r)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	workflowId, err := strconv.ParseInt(workflowIdStr, 10, 32)
	if err != nil {
		http.Error(w, "Invalid Workflow ID", http.StatusBadRequest)
		return
	}

	pgConn, err := utils.GetPostgresDB()
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	queries := repository.New(pgConn)
	if err := queries.UpdateWorkflow(r.Context(), repository.UpdateWorkflowParams{
		ID:          int32(workflowId),
		Name:        body.Name,
		Description: body.Description,
		TriggerType: body.TriggerType,
		ActionType:  body.ActionType,
		Status:      body.Status,
		// TODO: add nodes, edges, variables
	}); err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	w.WriteHeader(http.StatusOK)
}

func paginateWorkflows(w http.ResponseWriter, r *http.Request) {
	_, workspaceId := utils.GetUserAndWorkspaceIdsOrZero(r)
	if workspaceId == 0 {
		http.Error(w, "Unauthorized", http.StatusUnauthorized)
		return
	}

	paginationRes := utils.PaginationResponse[repository.Workflow]{}
	if err := paginationRes.ParseQuery(r, 50); err != nil {
		http.Error(w, "Incorrect Parameters", http.StatusBadRequest)
		return
	}

	pgConn, err := utils.GetPostgresDB()
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	queries := repository.New(pgConn)
	workflows, err := queries.PaginateWorkflows(r.Context(), repository.PaginateWorkflowsParams{
		WorkspaceID: workspaceId,
		Limit:       paginationRes.Limit,
		Offset:      (paginationRes.CurrentPage - 1) * paginationRes.Limit,
	})
	if err != nil {
		http.Error(w, "Internal Server Error", http.StatusInternalServerError)
		return
	}

	paginationRes.Docs = workflows
	paginationRes.BuildPaginationResponse()

	w.Header().Set("Content-Type", "application/json")
	w.Write(utils.ToJson(paginationRes))
}
