
import serverless from 'serverless-http';
import app from '../../server/app.js';
import { connectDB } from '../../server/config/db.js';

const serverlessHandler = serverless(app);

export async function handler(event, context) {
  try {
    await connectDB();

    return await serverlessHandler(event, context);
  } catch (error) {
    console.error('Function error:', error);

    return {
      statusCode: 500,
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        message: 'Server error'
      })
    };
  }
}
