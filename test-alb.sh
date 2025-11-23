#!/bin/bash

if [ $# -gt 1 ]; then
  echo "Error: Too many arguments. Usage: $0 <path>"
  exit 1
fi

ALB_URL="http://ApiGat-ALBAE-Zi4vST9yBKLU-262185673.eu-west-1.elb.amazonaws.com"

curl -i "${ALB_URL}/${1}"
