// backend/ensure-db-exists.js
import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '.env') });

async function ensureDB() {
  const config = {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '1234',
  };

  const dbName = process.env.DB_NAME || 'devspectra_db';

  try {
    const connection = await mysql.createConnection(config);
    console.log(`Connected to MySQL at ${config.host}:${config.port} as ${config.user}`);
    
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\`;`);
    console.log(`Database \`${dbName}\` ensured.`);
    
    await connection.end();
    process.exit(0);
  } catch (err) {
    console.error('Error ensuring database exists:', err.message);
    process.exit(1);
  }
}

ensureDB();
