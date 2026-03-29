// register-karthic.js
import fetch from 'node-fetch';

async function register() {
  const res = await fetch('http://localhost:5000/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      full_name: 'Karthik Pandian',
      email: 'karthik-p@example.com',
      password: 'Password123',
      phone: '9876543210',
      gender: 'Male',
      state: 'Tamil Nadu'
    })
  });
  const data = await res.json();
  console.log(data);
}

register();
