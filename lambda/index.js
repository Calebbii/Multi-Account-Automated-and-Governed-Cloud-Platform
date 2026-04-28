// aws-sdk is now installed locally
const AWS = require('aws-sdk');
const ssm = new AWS.SSM();

exports.handler = async (event) => {
    console.log('Lambda function started!');
    console.log('Event:', JSON.stringify(event, null, 2));
    
    try {
        const params = {
            Name: '/app/config/greeting',
            WithDecryption: false
        };
        
        console.log('Fetching SSM parameter:', params.Name);
        const result = await ssm.getParameter(params).promise();
        const greeting = result.Parameter.Value;
        
        console.log('✅ Retrieved from SSM:', greeting);
        
        return {
            statusCode: 200,
            status: 'Success',
            greeting: greeting,
            timestamp: new Date().toISOString()
        };
    } catch (error) {
        console.error('❌ Error:', error.message);
        throw error;
    }
};
