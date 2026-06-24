import { Router } from '@aws-lambda-powertools/event-handler/http';
import { S3 } from '@aws-sdk/client-s3';
import type { APIGatewayProxyEvent, APIGatewayProxyResult, Context } from 'aws-lambda';

const app = new Router();
const s3Client = new S3({});
const Bucket = process.env.BUCKET_NAME;

app.get('/todo', async () => {
    return [
        { id: 1, title: 'Learn Powertools', completed: false },
        { id: 2, title: 'Build API', completed: true },
        { id: 3, title: 'Deploy to AWS', completed: false },
    ];
});

app.get('/image', async ({ res }) => {
    const { Body } = await s3Client.getObject({ Bucket, Key: 'logo.png' });
    const bytes = await Body?.transformToByteArray() ?? new Uint8Array();
    res.headers.set('Content-Type', 'image/png');
    return bytes.buffer as ArrayBuffer;
});

app.get('/xml', async () => {
    return new Response(
        `<?xml version="1.0" encoding="UTF-8"?>
<response>
  <status>success</status>
  <data>
    <message>Hello from XML API</message>
    <timestamp>${new Date().toISOString()}</timestamp>
    <server>AWS Lambda</server>
  </data>
</response>`,
        { headers: { 'Content-Type': 'application/xml' } }
    );
});

app.get('/hello-world', async () => {
    return { message: 'Hello World!' };
});

app.notFound(async () => {
    return new Response(JSON.stringify({ error: 'Not Found' }), {
        status: 404,
        headers: { 'Content-Type': 'application/json' },
    });
});

export const handler = async (event: APIGatewayProxyEvent, context: Context): Promise<APIGatewayProxyResult> =>
    app.resolve(event, context);
