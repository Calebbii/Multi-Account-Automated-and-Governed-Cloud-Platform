# Multi-Account, Automated, and Governed Cloud Platform with CDK JavaScript

The `cdk.json` file tells the CDK Toolkit how to execute your app. The build step is not required when using JavaScript.

## Useful commands

* `npm run test`         perform the jest unit tests
* `npx cdk deploy`       deploy this stack to your default AWS account/region
* `npx cdk diff`         compare deployed stack with current state
* `npx cdk synth`        emits the synthesized CloudFormation template

## Architecture
- AWS CDK (JavaScript)
- SSM Parameter Store
- AWS Lambda  
- AWS Step Functions

---

## Screenshots

### 1. Successful CDK Deployment
![CDK Deploy Success](./images/CDK%20Deployment.png)

---

### 2. Step Functions Execution Graph
![Step Functions Workflow](./images/Step%20Functions%20Execution.png)
![Step Functions Workflow](./images/Step%20Functions%20Execution%20Graph.png)

---

### 3. CloudWatch Logs - SSM Parameter Retrieval
![Lambda Logs Showing SSM Value](./images/CloudWatch%20Logs%20-%20SSM%20Parameter%20Retrieval.png)

## How to Deploy
```bash
npm install
cdk bootstrap
cdk deploy
``` 