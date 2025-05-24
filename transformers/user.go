package transformers

import (
	"bizmate/repository"
	"bizmate/utils"
)

type TransformedUser struct {
	repository.User
	ID string `json:"id"`
}

func TransformUser(user repository.User) (TransformedUser, error) {
	userId, err := utils.NewSlugFromId(repository.SlugTypeUser, user.ID)
	if err != nil {
		return TransformedUser{}, err
	}
	return TransformedUser{User: user, ID: userId}, nil
}
