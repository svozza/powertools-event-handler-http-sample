import { Stack, StackProps, CfnOutput } from 'aws-cdk-lib';
import { Construct } from 'constructs';
import { Function, Runtime, Code } from 'aws-cdk-lib/aws-lambda';
import { RestApi, LambdaIntegration } from 'aws-cdk-lib/aws-apigateway';
import { Bucket } from 'aws-cdk-lib/aws-s3';
import { ApplicationLoadBalancer, ApplicationProtocol, ListenerAction } from 'aws-cdk-lib/aws-elasticloadbalancingv2';
import { LambdaTarget } from 'aws-cdk-lib/aws-elasticloadbalancingv2-targets';
import { Vpc } from 'aws-cdk-lib/aws-ec2';

export class ApiGatewayLambdaStack extends Stack {
  constructor(scope: Construct, id: string, props?: StackProps) {
    super(scope, id, props);

    const bucket = new Bucket(this, 'ImageBucket');

    const lambdaFunction = new Function(this, 'ApiHandler', {
      runtime: Runtime.NODEJS_22_X,
      handler: 'src/index.handler',
      code: Code.fromAsset('dist/web-api'),
      memorySize: 1024,
      environment: {
        BUCKET_NAME: bucket.bucketName,
      },
    });

    bucket.grantRead(lambdaFunction);

    const api = new RestApi(this, 'Api', {
      restApiName: 'Powertools Event Handler API',
    });

    api.root.addProxy({
      defaultIntegration: new LambdaIntegration(lambdaFunction),
    });

    new CfnOutput(this, 'ApiUrl', {
      value: api.url,
      description: 'API Gateway URL',
    });

    new CfnOutput(this, 'BucketName', {
      value: bucket.bucketName,
      description: 'S3 Bucket Name for images',
    });

    const vpc = new Vpc(this, 'Vpc', {
      maxAzs: 2,
    });

    const alb = new ApplicationLoadBalancer(this, 'ALB', {
      vpc,
      internetFacing: true,
    });

    const listener = alb.addListener('Listener', {
      port: 80,
      protocol: ApplicationProtocol.HTTP,
      defaultAction: ListenerAction.fixedResponse(200, {
        contentType: 'application/json',
        messageBody: JSON.stringify({ message: 'Fixed response from ALB' }),
      }),
    });

    // listener.addTargets('LambdaTarget', {
    //   targets: [new LambdaTarget(lambdaFunction)],
    // });

    new CfnOutput(this, 'AlbUrl', {
      value: `http://${alb.loadBalancerDnsName}`,
      description: 'ALB URL',
    });
  }
}