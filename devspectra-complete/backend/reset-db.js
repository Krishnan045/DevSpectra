import pool from './src/config/database.js';

async function resetSchema() {
  try {
    await pool.query('DROP TABLE IF EXISTS otps');
    await pool.query('DROP TABLE IF EXISTS users');
    await pool.query('DROP TABLE IF EXISTS contact_messages');
    await pool.query('DROP TABLE IF EXISTS project_inquiries');
    await pool.query('DROP TABLE IF EXISTS job_applications');
    await pool.query('DROP TABLE IF EXISTS general_applications');
    console.log('✅ All tables dropped. Restart backend to recreate.');
    process.exit(0);
  } catch (err) {
    console.error('Error dropping tables:', err.message);
    process.exit(1);
  }
}

resetSchema();
