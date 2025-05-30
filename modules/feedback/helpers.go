package feedback

type createFeedbackRequest struct {
	Email    string `json:"email" validate:"required,email"`
	Name     string `json:"name" validate:"required,min=3,max=255"`
	Feedback string `json:"feedback" validate:"required,min=3,max=1024"`
	Route    string `json:"route" validate:"required,min=3,max=255"`
}
