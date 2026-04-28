const { Stack, Duration } = require('aws-cdk-lib');
const lambda = require('aws-cdk-lib/aws-lambda');
const ssm = require('aws-cdk-lib/aws-ssm');
const stepfunctions = require('aws-cdk-lib/aws-stepfunctions');
const tasks = require('aws-cdk-lib/aws-stepfunctions-tasks');

class MultiAccountAutomatedGovernedCloudPlatformStack extends Stack {
  constructor(scope, id, props) {
    super(scope, id, props);

    // 1. Create SSM Parameter
    const greetingParam = new ssm.StringParameter(this, 'AppGreeting', {
      parameterName: '/app/config/greeting',
      stringValue: 'Hello from CI/CD Automated Infrastructure!',
      description: 'Configuration greeting for Step Functions workflow'
    });

    // 2. Create Lambda Function (fixed timeout syntax)
    const workflowLambda = new lambda.Function(this, 'WorkflowLambda', {
      runtime: lambda.Runtime.NODEJS_18_X,
      handler: 'index.handler',
      code: lambda.Code.fromAsset('lambda'),
      timeout: Duration.seconds(30)  // Fixed: Use Duration.seconds()
    });

    // Grant Lambda permission to read SSM parameter
    greetingParam.grantRead(workflowLambda);

    // 3. Create Step Functions Workflow with Pass and Wait states
    const passState = new stepfunctions.Pass(this, 'InitializeWorkflow', {
      parameters: {
        startTime: stepfunctions.JsonPath.stringAt('$$.State.EnteredTime'),
        message: 'Workflow execution started'
      }
    });

    const waitState = new stepfunctions.Wait(this, 'WaitBeforeExecution', {
      time: stepfunctions.WaitTime.duration(Duration.seconds(3))  // Fixed: Use Duration.seconds()
    });

    const invokeLambdaTask = new tasks.LambdaInvoke(this, 'InvokeWorkflowLambda', {
      lambdaFunction: workflowLambda,
      outputPath: '$.Payload',
      retryAttempts: 2,
      catchErrors: [
        {
          errors: ['States.ALL'],
          resultPath: '$.errorInfo'
        }
      ]
    });

    // Chain the states
    const definition = passState
      .next(waitState)
      .next(invokeLambdaTask);

    // Create State Machine
    const stateMachine = new stepfunctions.StateMachine(this, 'WorkflowStateMachine', {
      definition: definition,
      timeout: Duration.minutes(5),  // Fixed: Use Duration.minutes()
      stateMachineName: 'CapstoneWorkflow'
    });

    // Output information
    const cfnOutput = require('aws-cdk-lib').CfnOutput;
    new cfnOutput(this, 'StateMachineArn', {
      value: stateMachine.stateMachineArn,
      description: 'Step Functions State Machine ARN'
    });

    new cfnOutput(this, 'LambdaFunctionName', {
      value: workflowLambda.functionName,
      description: 'Lambda Function Name'
    });

    new cfnOutput(this, 'SSMParameterName', {
      value: greetingParam.parameterName,
      description: 'SSM Parameter Name'
    });
  }
}

module.exports = { MultiAccountAutomatedGovernedCloudPlatformStack };
