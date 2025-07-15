package utils

import (
	"context"

	"github.com/aws/aws-sdk-go-v2/aws"
	"github.com/aws/aws-sdk-go-v2/config"
	"github.com/aws/aws-sdk-go-v2/service/s3"
)

var awsConfig *aws.Config

func newConfig(ctx context.Context) (aws.Config, error) {
	if awsConfig == nil {
		cfg, err := config.LoadDefaultConfig(ctx, func(options *config.LoadOptions) error {
			options.Region = Env.AwsRegion
			options.BaseEndpoint = Env.AwsEndpoint
			options.SharedConfigProfile = ""
			return nil
		})

		if err != nil {
			return aws.Config{}, err
		}
		awsConfig = &cfg
	}

	return *awsConfig, nil
}

func GetAwsS3Client(ctx context.Context) (*s3.Client, error) {
	cfg, err := newConfig(ctx)
	if err != nil {
		return nil, err
	}

	s3Client := s3.NewFromConfig(cfg)
	return s3Client, nil
}
