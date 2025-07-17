#!/bin/bash

AWS_ACCOUNT=000000000000
AWS_REGION=us-east-1

# create an s3 bucket
awslocal s3api create-bucket --bucket bizmate-localstack-bucket
