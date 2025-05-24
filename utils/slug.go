package utils

import (
	"bizmate/repository"
	"errors"
	"slices"

	"github.com/sqids/sqids-go"
)

var newSqIdOptions = sqids.Options{
	MinLength: 6,
}

// takes in a database ID and converts it to a url friendly slug
func NewSlugFromId(slugType repository.SlugUniqueType, sqlId int32) (string, error) {
	s, err := sqids.New(newSqIdOptions)
	if err != nil {
		return "", err
	}

	id, err := s.Encode([]uint64{
		uint64(slugType), // this is internally a uint64: so not a problem
		uint64(sqlId),    // this is not a problem now: because sqlId will always be a positive value
	})
	if err != nil {
		return "", err
	}

	return id, nil
}

// Takes a slug generated from sqid and decode it back to its internal values
func IdsFromSlug(slug string) (repository.SlugUniqueType, int32, error) {
	s, err := sqids.New(newSqIdOptions)
	if err != nil {
		return 0, 0, err
	}

	nums := s.Decode(slug)
	if len(nums) != 2 { // length of nums would always be 2 -> [0]:slugUniqueType {uint64}, [1]:sqlId{int32}
		return 0, 0, errors.New("invalid Ids")
	}

	// validate slug-type
	slugUniqueType := repository.SlugUniqueType(nums[0])
	sqlId := int32(nums[1])

	if !slices.Contains(repository.AllSlugTypes, slugUniqueType) || sqlId < 0 {
		return 0, 0, errors.New("invalid slug type")
	}

	return slugUniqueType, sqlId, nil
}
