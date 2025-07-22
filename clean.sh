#!/bin/bash

make down

declare -a folders=( "node_modules" "coverage" "build" "dist" ".swc" "tmp" "prod" ".next" "tmp" "bin" ".data" "playwright-report" "e2e-reports" ".tanstack")

for i in "${folders[@]}"
do
  find . -name "$i" -type d -prune -exec rm -rf '{}' + || true
done

make gen
