import pool from './src/config/database.js';

async function checkSchema() {
  try {
    const [rows] = await pool.query('DESCRIBE users');
    console.log('Users table schema:');
    console.table(rows);
    process.exit(0);
  } catch (err) {
    console.error('Error checking schema:', err.message);
    process.exit(1);
  }
}

checkSchema();
