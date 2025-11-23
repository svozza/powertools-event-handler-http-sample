import { APIGatewayProxyEvent, APIGatewayProxyResult, Context } from 'aws-lambda';
import {Router} from '@aws-lambda-powertools/event-handler/http';
import { S3 } from '@aws-sdk/client-s3';
import { Readable } from 'node:stream';

const app = new Router();

const s3Client = new S3({});
const Bucket = process.env.BUCKET_NAME;

export const handler = async (event: APIGatewayProxyEvent, context: Context): Promise<APIGatewayProxyResult> => {
    const path = event.path;
    const method = event.httpMethod;

    if (method === 'GET' && path === '/todo') {
        return {
            statusCode: 200,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify([
                { id: 1, title: 'Learn Powertools', completed: false },
                { id: 2, title: 'Build API', completed: true },
                { id: 3, title: 'Deploy to AWS', completed: false }
            ])
        };
    } else if (method === 'GET' && path === '/image') {
        const {Body} = await s3Client.getObject({
            Bucket,
            Key: 'logo.png'
        });
        const body = await Body?.transformToByteArray() ?? [];

        return {
            statusCode: 200,
            headers: { 'Content-Type': 'image/png' },
            body: Buffer.from(body).toString('base64'),
            isBase64Encoded: true
        };
    } else if (method === 'GET' && path === '/xml') {
        return {
            statusCode: 200,
            headers: { 'Content-Type': 'application/xml' },
            body: `<?xml version="1.0" encoding="UTF-8"?>
        <response>
          <status>success</status>
          <data>
            <message>Hello from XML API</message>
            <timestamp>${new Date().toISOString()}</timestamp>
            <server>AWS Lambda</server>
          </data>
        </response>`
        };
    } else if (method === 'GET' && path === '/hello-world') {
        return {
            statusCode: 200,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                message: 'Hello World!'
            })
        };
    } else {
        return {
            statusCode: 404,
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ error: 'Not Found' })
        };
    }
};
