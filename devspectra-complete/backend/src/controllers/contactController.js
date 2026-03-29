// src/controllers/contactController.js
import pool from '../config/database.js';
import {
  sendContactUserEmail, sendContactAdminEmail,
  sendInquiryUserEmail, sendInquiryAdminEmail,
  sendJobAppUserEmail, sendJobAppAdminEmail,
  sendGeneralAppUserEmail, sendGeneralAppAdminEmail,
} from '../utils/emailService.js';
import { uploadResumeLocally } from '../utils/localUpload.js';

// POST /api/contact/message
export async function sendMessage(req, res) {
  try {
    const { name, email, service, message } = req.body;
    if (!name?.trim() || !email?.trim() || !message?.trim()) {
      return res.status(400).json({ success: false, message: 'Name, email, and message are required.' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ success: false, message: 'Invalid email address.' });
    }

    const ip = req.ip || req.headers['x-forwarded-for'] || 'unknown';
    await pool.query(
      'INSERT INTO contact_messages (name, email, service, message, ip_address) VALUES (?, ?, ?, ?, ?)',
      [name.trim(), email.toLowerCase(), service || null, message.trim(), ip]
    );

    // Fire-and-forget emails
    sendContactUserEmail({ name, email, message }).catch(e => console.error('Contact user email:', e));
    sendContactAdminEmail({ name, email, service, message }).catch(e => console.error('Contact admin email:', e));

    return res.json({ success: true, message: 'Message sent! We will respond within 24 hours.' });
  } catch (err) {
    console.error('Contact error:', err);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
}

// POST /api/contact/inquiry
export async function submitInquiry(req, res) {
  try {
    const { name, email, phone, company, project_type, budget, timeline, requirements } = req.body;
    if (!name?.trim() || !email?.trim() || !requirements?.trim()) {
      return res.status(400).json({ success: false, message: 'Name, email, and requirements are required.' });
    }
    if (requirements.trim().length < 20) {
      return res.status(400).json({ success: false, message: 'Requirements must be at least 20 characters.' });
    }

    const ip = req.ip || req.headers['x-forwarded-for'] || 'unknown';
    await pool.query(
      `INSERT INTO project_inquiries (name, email, phone, company, project_type, budget, timeline, requirements, ip_address)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [name.trim(), email.toLowerCase(), phone || null, company || null, project_type || null, budget || null, timeline || null, requirements.trim(), ip]
    );

    sendInquiryUserEmail({ name, email, project_type, budget, timeline, company }).catch(e => console.error('Inquiry user email:', e));
    sendInquiryAdminEmail({ name, email, phone, company, project_type, budget, timeline, requirements }).catch(e => console.error('Inquiry admin email:', e));

    return res.json({ success: true, message: 'Inquiry submitted! Our team will reach out within 24 hours.' });
  } catch (err) {
    console.error('Inquiry error:', err);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
}

// POST /api/careers/apply  (multipart/form-data with resume file)
export async function submitJobApplication(req, res) {
  try {
    const { job_title, first_name, last_name, email, phone, experience, education, portfolio, reason } = req.body;

    if (!first_name?.trim() || !last_name?.trim() || !email?.trim() || !job_title?.trim()) {
      return res.status(400).json({ success: false, message: 'First name, last name, email, and job title are required.' });
    }
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Resume is required (PDF/DOC, max 10MB).' });
    }

    // Upload resume to S3
    let resume_url = null;
    const resumeBuffer = req.file.buffer;
    const resumeFilename = req.file.originalname;
    try {
      resume_url = await uploadResumeLocally(resumeBuffer, resumeFilename, 'job-applications');
    } catch (localErr) {
      console.error('Local upload failed:', localErr.message);
      // Continue without URL, attach to email directly
    }

    const ip = req.ip || req.headers['x-forwarded-for'] || 'unknown';
    await pool.query(
      `INSERT INTO job_applications (job_title, first_name, last_name, email, phone, experience, education, portfolio, reason, resume_url, resume_filename, ip_address)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [job_title, first_name.trim(), last_name.trim(), email.toLowerCase(), phone || null, experience || null, education || null, portfolio || null, reason || null, resume_url, resumeFilename, ip]
    );

    const appData = { job_title, first_name, last_name, email, phone, experience, portfolio, reason, resume_url };
    sendJobAppUserEmail(appData).catch(e => console.error('Job user email:', e));
    sendJobAppAdminEmail(appData, resumeBuffer, resumeFilename).catch(e => console.error('Job admin email:', e));

    return res.json({ success: true, message: 'Application submitted! Our HR team will review and respond within 5–7 days.' });
  } catch (err) {
    console.error('Job application error:', err);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
}

// POST /api/careers/general-apply  (multipart/form-data with resume file)
export async function submitGeneralApplication(req, res) {
  try {
    const { name, email, phone, role_description, experience, linkedin_portfolio } = req.body;

    if (!name?.trim() || !email?.trim() || !role_description?.trim()) {
      return res.status(400).json({ success: false, message: 'Name, email, and role description are required.' });
    }
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'Resume is required (PDF/DOC, max 10MB).' });
    }

    let resume_url = null;
    const resumeBuffer = req.file.buffer;
    const resumeFilename = req.file.originalname;
    try {
      resume_url = await uploadResumeLocally(resumeBuffer, resumeFilename, 'general-applications');
    } catch (localErr) {
      console.error('Local upload failed:', localErr.message);
    }

    const ip = req.ip || req.headers['x-forwarded-for'] || 'unknown';
    await pool.query(
      `INSERT INTO general_applications (name, email, phone, role_description, experience, linkedin_portfolio, resume_url, resume_filename, ip_address)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [name.trim(), email.toLowerCase(), phone || null, role_description.trim(), experience || null, linkedin_portfolio || null, resume_url, resumeFilename, ip]
    );

    const appData = { name, email, phone, role_description, experience, linkedin_portfolio, resume_url };
    sendGeneralAppUserEmail(appData).catch(e => console.error('General user email:', e));
    sendGeneralAppAdminEmail(appData, resumeBuffer, resumeFilename).catch(e => console.error('General admin email:', e));

    return res.json({ success: true, message: 'Application submitted! We will reach out if there is a match.' });
  } catch (err) {
    console.error('General application error:', err);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
}
