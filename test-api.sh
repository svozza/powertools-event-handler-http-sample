#!/bin/bash

if [ $# -gt 1 ]; then
  echo "Error: Too many arguments. Usage: $0 <path>"
  exit 1
fi

API_URL="https://5l9px6nlld.execute-api.eu-west-1.amazonaws.com/prod/"

curl -i "${API_URL}${1}"
