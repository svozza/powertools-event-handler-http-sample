#!/usr/bin/env node
import { App } from 'aws-cdk-lib';
import { ApiGatewayLambdaStack } from './lib/api-gateway-lambda-stack.js';

const app = new App();
new ApiGatewayLambdaStack(app, 'ApiGatewayLambdaStack');