package utils

import (
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

const (
	_required string = "required"
	_min      string = "min"
	_max      string = "max"
	_email    string = "email"
	_phone    string = "phone"
)

func formatValidatorError(valErrors validator.ValidationErrors) string {
	allErrors := []string{}
	for _, validationErr := range valErrors {
		tagName := validationErr.Tag()
		fieldName := validationErr.Field()
		validationParam := validationErr.Param()

		errorMsg := ""
		switch tagName {
		case _required:
			errorMsg = fmt.Sprintf("%s %s", fieldName, "is required")
		case _min:
			errorMsg = fmt.Sprintf("%s %s %s %s", fieldName, "length must be greater than", validationParam, "characters")
		case _max:
			errorMsg = fmt.Sprintf("%s %s %s %s", fieldName, "length must be less than", validationParam, "characters")
		case _email:
			errorMsg = fmt.Sprintf("%s %s", fieldName, "must be a valid email address")
		case _phone:
			errorMsg = fmt.Sprintf("%s %s", fieldName, "must be a valid phone number")
		default:
			errorMsg = fmt.Sprintf("%s %s", fieldName, "is invalid")
		}

		allErrors = append(allErrors, errorMsg)
	}

	return strings.Join(allErrors, "\n")
}

func ParseBodyAndValidate[T any](r *http.Request, validated *T) error {
	body, err := io.ReadAll(r.Body)
	if err != nil {
		return err
	}

	fmt.Println("body", string(body))
	if err := json.Unmarshal(body, &validated); err != nil {
		fmt.Println("json.Unmarshal error") // TODO: fix this
		return err
	}

	validate := validator.New()
	if err := validate.Struct(validated); err != nil {
		if validationErrors, ok := err.(validator.ValidationErrors); ok {
			return errors.New(formatValidatorError(validationErrors))
		}
		return errors.New("invalid data provided")
	}

	return nil
}
