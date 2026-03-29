import fetch from 'node-fetch';

async function testDeepAnalysis() {
  const query = "Can you provide a deep analysis of your web design and cloud-native services? How do they specifically help a business grow?";
  console.log(`Testing query: "${query}"`);

  try {
    const res = await fetch('http://localhost:5000/api/chatbot/grok', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messages: [{ role: 'user', content: query }]
      })
    });

    const data = await res.json();
    console.log('\n--- RESPONSE START ---');
    console.log(data.reply);
    console.log('--- RESPONSE END ---\n');

    if (data.reply.length > 200) {
      console.log('✅ Depth verification passed (Long, detailed response).');
    } else {
      console.log('❌ Depth verification failed (Response might be too short).');
    }
  } catch (err) {
    console.error('Error during test:', err.message);
  }
}

testDeepAnalysis();
