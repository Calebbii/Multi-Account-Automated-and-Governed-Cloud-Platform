#!/usr/bin/env node
const cdk = require('aws-cdk-lib');
const { MultiAccountAutomatedGovernedCloudPlatformStack } = require('../lib/multi-account_automated_governed_cloud_platform-stack');

const app = new cdk.App();
new MultiAccountAutomatedGovernedCloudPlatformStack(app, 'MultiAccountAutomatedGovernedCloudPlatformStack', {
  env: { 
    account: process.env.CDK_DEFAULT_ACCOUNT, 
    region: process.env.CDK_DEFAULT_REGION || 'us-east-1' 
  },
});

app.synth();
