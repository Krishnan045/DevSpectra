import fetch from 'node-fetch';
import dotenv from 'dotenv';
dotenv.config();

async function testGrok() {
  const apiKey = process.env.GROK_API_KEY;
  const url = 'https://api.x.ai/v1/chat/completions';
  
  const models = ['grok-2-1212', 'grok-2-latest', 'grok-beta', 'grok-mini'];
  
  for (const model of models) {
    console.log(`Testing model: ${model}...`);
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: model,
          messages: [{ role: 'user', content: 'Say hello in 5 words' }],
          max_tokens: 50
        }),
      });
      
      const data = await res.json();
      if (res.ok) {
        console.log(`✅ ${model} worked! Reply: ${data.choices[0].message.content}`);
        return;
      } else {
        console.log(`❌ ${model} failed: ${JSON.stringify(data.error)}`);
      }
    } catch (err) {
      console.log(`❌ ${model} error: ${err.message}`);
    }
  }
}

testGrok();
