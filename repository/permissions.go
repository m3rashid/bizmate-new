package repository

type PermissionLevel int32

const (
	PermissionLevelNone PermissionLevel = 1 << iota
	PermissionLevelRead
	PermissionLevelCreate
	PermissionLevelUpdate
	PermissionLevelDelete
	PermissionLevelExport
	PermissionLevelAdmin
)

type ObjectType string

const (
	UserObjectType            ObjectType = "user"
	WorkspaceObjectType       ObjectType = "workspace"
	WorkspaceInviteObjectType ObjectType = "workspace_invite"
	PermissionObjectType      ObjectType = "permission"
	RoleObjectType            ObjectType = "role"
	FormObjectType            ObjectType = "form"
	ActivityObjectType        ObjectType = "activity"
	FormSubmissionObjectType  ObjectType = "form_submission"
	WorkflowObjectType        ObjectType = "workflow"
	DriveNodeObjectType       ObjectType = "drive_node"
)

type SingleRolePermission struct {
	ObjectType ObjectType      `json:"object_type" validate:"required"`
	ObjectID   int32           `json:"object_id"`
	UserID     int32           `json:"user_id"`
	Level      PermissionLevel `json:"level" validate:"required"`
}

type RolePermissions []SingleRolePermission
