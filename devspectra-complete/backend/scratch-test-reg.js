// scratch-test-reg.js
import fetch from 'node-fetch';

async function testReg() {
  const email = `test-${Date.now()}@example.com`;
  console.log(`Registering: ${email}...`);
  try {
    const res = await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        full_name: 'Scratch Test User',
        email: email,
        phone: '1234567890',
        gender: 'Male',
        state: 'Tamil Nadu'
      })
    });
    const data = await res.json();
    console.log('Response:', data);
  } catch (err) {
    console.error('Error:', err.message);
  }
}

testReg();
