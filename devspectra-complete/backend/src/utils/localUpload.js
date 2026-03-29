// src/utils/localUpload.js
import fs from 'fs/promises';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const UPLOAD_BASE_DIR = path.join(__dirname, '../../uploads');

export async function uploadResumeLocally(fileBuffer, originalName, folder = 'resumes') {
  const ext = path.extname(originalName) || '.pdf';
  const filename = `${uuidv4()}${ext}`;
  const targetDir = path.join(UPLOAD_BASE_DIR, folder);

  // Ensure directory exists
  await fs.mkdir(targetDir, { recursive: true });

  const filePath = path.join(targetDir, filename);
  await fs.writeFile(filePath, fileBuffer);

  // Return a relative URL that can be served by express
  return `/uploads/${folder}/${filename}`;
}
