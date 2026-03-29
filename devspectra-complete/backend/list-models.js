import fetch from 'node-fetch';
import dotenv from 'dotenv';
dotenv.config();

async function listModels() {
  const apiKey = process.env.GROK_API_KEY;
  const url = 'https://api.x.ai/v1/models';
  
  try {
    const res = await fetch(url, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
      },
    });
    
    const data = await res.json();
    if (res.ok) {
      console.log('✅ Available Models:');
      console.table(data.data);
    } else {
      console.log(`❌ Failed to list models: ${JSON.stringify(data)}`);
    }
  } catch (err) {
    console.log(`❌ Error: ${err.message}`);
  }
}

listModels();
