# API Gateway + Lambda TypeScript Project

A TypeScript project using AWS CDK to deploy an API Gateway connected to a Lambda function.

## Features

- Latest TypeScript (5.6+)
- ESM modules (not CommonJS)
- Node.js 22.x runtime
- Separate compilation to `dist/` folder
- No bundling - pure TypeScript compilation

## Setup

```bash
npm install
```

## Build

```bash
npm run build
```

## Deploy

```bash
npm run deploy
```

## Project Structure

- `web-api/src/` - Lambda source code
- `lib/` - CDK stack definitions
- `dist/` - Compiled JavaScript output
- `app.ts` - CDK app entry point