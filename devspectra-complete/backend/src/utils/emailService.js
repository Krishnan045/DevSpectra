// src/utils/emailService.js
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config();

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT) || 587,
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
  tls: { rejectUnauthorized: false },
});

const BRAND_COLOR = '#7c3aed';
const BRAND_GRADIENT = 'linear-gradient(135deg, #7c3aed, #a855f7)';

function htmlWrapper(content, title) {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>${title}</title>
</head>
<body style="margin:0;padding:0;background:#f3f4f6;font-family:'DM Sans',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f3f4f6;padding:40px 20px;">
    <tr><td align="center">
      <table width="100%" style="max-width:600px;background:#fff;border-radius:20px;overflow:hidden;box-shadow:0 4px 24px rgba(124,58,237,0.1);">
        <tr>
          <td style="background:${BRAND_GRADIENT};padding:32px 40px;text-align:center;">
            <div style="font-size:28px;font-weight:900;color:#fff;letter-spacing:-0.03em;">
              ⟨/⟩ Dev Spectra
            </div>
            <div style="color:rgba(255,255,255,0.8);font-size:13px;margin-top:6px;">${title}</div>
          </td>
        </tr>
        <tr>
          <td style="padding:36px 40px;">
            ${content}
          </td>
        </tr>
        <tr>
          <td style="background:#f9fafb;padding:24px 40px;text-align:center;border-top:1px solid #e5e7eb;">
            <p style="margin:0;color:#9ca3af;font-size:12px;">© 2026 Dev Spectra · Chennai, Tamil Nadu · India</p>
            <p style="margin:4px 0 0;color:#9ca3af;font-size:12px;">hello@devspectra.com · +91 7689345291</p>
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

// OTP Email
export async function sendOTPEmail(email, name, otp) {
  const content = `
    <h2 style="margin:0 0 16px;color:#1e1340;font-size:22px;font-weight:800;">Welcome, ${name}! 👋</h2>
    <p style="color:#6b7280;line-height:1.7;margin:0 0 24px;">Your registration is almost complete. Use the OTP below to verify your email address.</p>
    <div style="text-align:center;margin:32px 0;">
      <div style="display:inline-block;background:linear-gradient(135deg,rgba(124,58,237,0.08),rgba(168,85,247,0.08));border:2px dashed ${BRAND_COLOR};border-radius:16px;padding:24px 48px;">
        <div style="font-size:42px;font-weight:900;letter-spacing:12px;color:${BRAND_COLOR};font-family:monospace;">${otp}</div>
      </div>
    </div>
    <p style="color:#6b7280;font-size:14px;text-align:center;line-height:1.7;">
      ⏱️ This OTP expires in <strong>5 minutes</strong>.<br/>
      If you didn't request this, please ignore this email.
    </p>
    <div style="margin-top:24px;padding:16px;background:#fef3c7;border-radius:10px;border:1px solid #fcd34d;">
      <p style="margin:0;color:#92400e;font-size:13px;">🔒 <strong>Security Tip:</strong> Never share this OTP with anyone. Dev Spectra will never ask for your OTP.</p>
    </div>
  `;
  await transporter.sendMail({
    from: `"Dev Spectra" <${process.env.SMTP_USER}>`,
    to: email,
    subject: `${otp} — Your Dev Spectra Verification OTP`,
    html: htmlWrapper(content, 'Email Verification'),
  });
}

// Registration Success (Admin)
export async function sendRegistrationAdminEmail(user) {
  const content = `
    <h2 style="margin:0 0 16px;color:#1e1340;">🆕 New User Registered</h2>
    <table style="width:100%;border-collapse:collapse;">
      ${Object.entries({ Name: user.full_name, Email: user.email, Phone: user.phone || 'N/A', Gender: user.gender || 'N/A', State: user.state || 'N/A' })
        .map(([k, v]) => `<tr><td style="padding:10px;background:#f9fafb;border:1px solid #e5e7eb;font-weight:600;color:#374151;width:140px;">${k}</td><td style="padding:10px;border:1px solid #e5e7eb;color:#1e1340;">${v}</td></tr>`)
        .join('')}
    </table>
  `;
  await transporter.sendMail({
    from: `"Dev Spectra Bot" <${process.env.SMTP_USER}>`,
    to: process.env.ADMIN_EMAIL,
    subject: `[Admin] New Registration: ${user.full_name}`,
    html: htmlWrapper(content, 'New Registration Alert'),
  });
}

// Contact message emails
export async function sendContactUserEmail(data) {
  const content = `
    <h2 style="margin:0 0 12px;color:#1e1340;">We received your message! ✅</h2>
    <p style="color:#6b7280;line-height:1.7;">Hi <strong>${data.name}</strong>, thank you for reaching out. Our team will respond within <strong>24 hours</strong>.</p>
    <div style="margin:24px 0;padding:20px;background:#f9fafb;border-radius:12px;border-left:4px solid ${BRAND_COLOR};">
      <p style="margin:0;color:#374151;font-style:italic;">"${data.message}"</p>
    </div>
  `;
  await transporter.sendMail({
    from: `"Dev Spectra" <${process.env.SMTP_USER}>`,
    to: data.email,
    subject: 'We received your message — Dev Spectra',
    html: htmlWrapper(content, 'Message Confirmation'),
  });
}

export async function sendContactAdminEmail(data) {
  const content = `
    <h2 style="margin:0 0 16px;color:#1e1340;">📩 New Contact Message</h2>
    <table style="width:100%;border-collapse:collapse;">
      ${Object.entries({ Name: data.name, Email: data.email, Service: data.service || 'N/A' })
        .map(([k, v]) => `<tr><td style="padding:10px;background:#f9fafb;border:1px solid #e5e7eb;font-weight:600;width:120px;">${k}</td><td style="padding:10px;border:1px solid #e5e7eb;">${v}</td></tr>`)
        .join('')}
    </table>
    <div style="margin:16px 0;padding:16px;background:#f9fafb;border-radius:8px;border:1px solid #e5e7eb;">
      <strong>Message:</strong><br/><p style="margin:8px 0 0;color:#374151;">${data.message}</p>
    </div>
  `;
  await transporter.sendMail({
    from: `"Dev Spectra Bot" <${process.env.SMTP_USER}>`,
    to: process.env.ADMIN_EMAIL,
    subject: `[Contact] ${data.name} — ${data.service || 'General'}`,
    html: htmlWrapper(content, 'Contact Form Submission'),
  });
}

// Project Inquiry emails
export async function sendInquiryUserEmail(data) {
  const content = `
    <h2 style="margin:0 0 12px;color:#1e1340;">Your Project Inquiry is Received! 🎉</h2>
    <p style="color:#6b7280;line-height:1.7;">Hi <strong>${data.name}</strong>, we've received your project inquiry. Our senior team will review it and reach you within <strong>24 hours</strong> with a tailored proposal.</p>
    <table style="width:100%;border-collapse:collapse;margin-top:20px;">
      ${Object.entries({ 'Project Type': data.project_type || 'N/A', Budget: data.budget || 'N/A', Timeline: data.timeline || 'N/A', Company: data.company || 'N/A' })
        .map(([k, v]) => `<tr><td style="padding:10px;background:#f9fafb;border:1px solid #e5e7eb;font-weight:600;width:140px;">${k}</td><td style="padding:10px;border:1px solid #e5e7eb;">${v}</td></tr>`)
        .join('')}
    </table>
  `;
  await transporter.sendMail({
    from: `"Dev Spectra" <${process.env.SMTP_USER}>`,
    to: data.email,
    subject: 'Project Inquiry Received — Dev Spectra',
    html: htmlWrapper(content, 'Project Inquiry Confirmation'),
  });
}

export async function sendInquiryAdminEmail(data) {
  const content = `
    <h2 style="margin:0 0 16px;color:#1e1340;">🚀 New Project Inquiry</h2>
    <table style="width:100%;border-collapse:collapse;">
      ${Object.entries({ Name: data.name, Email: data.email, Phone: data.phone || 'N/A', Company: data.company || 'N/A', 'Project Type': data.project_type || 'N/A', Budget: data.budget || 'N/A', Timeline: data.timeline || 'N/A' })
        .map(([k, v]) => `<tr><td style="padding:10px;background:#f9fafb;border:1px solid #e5e7eb;font-weight:600;width:140px;">${k}</td><td style="padding:10px;border:1px solid #e5e7eb;">${v}</td></tr>`)
        .join('')}
    </table>
    <div style="margin:16px 0;padding:16px;background:#f9fafb;border-radius:8px;border:1px solid #e5e7eb;">
      <strong>Requirements:</strong><br/><p style="margin:8px 0 0;color:#374151;">${data.requirements}</p>
    </div>
  `;
  await transporter.sendMail({
    from: `"Dev Spectra Bot" <${process.env.SMTP_USER}>`,
    to: process.env.ADMIN_EMAIL,
    subject: `[Inquiry] ${data.name} — ${data.project_type || 'Project'}`,
    html: htmlWrapper(content, 'Project Inquiry Alert'),
  });
}

// Job Application emails
export async function sendJobAppUserEmail(data) {
  const content = `
    <h2 style="margin:0 0 12px;color:#1e1340;">Application Received! 🎊</h2>
    <p style="color:#6b7280;line-height:1.7;">Hi <strong>${data.first_name}</strong>, we've received your application for <strong>${data.job_title}</strong>. Our HR team will review it and reach you within 5–7 business days.</p>
    <div style="margin:24px 0;padding:20px;background:linear-gradient(135deg,rgba(124,58,237,0.06),rgba(168,85,247,0.04));border-radius:12px;border:1px solid rgba(124,58,237,0.2);">
      <p style="margin:0;color:${BRAND_COLOR};font-weight:700;">Position: ${data.job_title}</p>
      <p style="margin:6px 0 0;color:#6b7280;font-size:14px;">Experience: ${data.experience}</p>
    </div>
    <p style="color:#6b7280;font-size:14px;">In the meantime, explore our <a href="#" style="color:${BRAND_COLOR};">work culture</a> to learn more about life at Dev Spectra.</p>
  `;
  await transporter.sendMail({
    from: `"Dev Spectra Careers" <${process.env.SMTP_USER}>`,
    to: data.email,
    subject: `Application Received: ${data.job_title} — Dev Spectra`,
    html: htmlWrapper(content, 'Application Confirmation'),
  });
}

export async function sendJobAppAdminEmail(data, resumeBuffer, resumeFilename) {
  const content = `
    <h2 style="margin:0 0 16px;color:#1e1340;">💼 New Job Application — ${data.job_title}</h2>
    <table style="width:100%;border-collapse:collapse;">
      ${Object.entries({ Name: `${data.first_name} ${data.last_name}`, Email: data.email, Phone: data.phone || 'N/A', Experience: data.experience || 'N/A', Portfolio: data.portfolio || 'N/A' })
        .map(([k, v]) => `<tr><td style="padding:10px;background:#f9fafb;border:1px solid #e5e7eb;font-weight:600;width:120px;">${k}</td><td style="padding:10px;border:1px solid #e5e7eb;">${v}</td></tr>`)
        .join('')}
    </table>
    <div style="margin:16px 0;padding:16px;background:#f9fafb;border-radius:8px;border:1px solid #e5e7eb;">
      <strong>Reason / Motivation:</strong><br/><p style="margin:8px 0 0;color:#374151;">${data.reason || 'N/A'}</p>
    </div>
    ${data.resume_url ? `<p style="color:#6b7280;font-size:13px;">📎 Resume URL: <a href="${data.resume_url}">${data.resume_url}</a></p>` : ''}
  `;
  const mailOptions = {
    from: `"Dev Spectra Bot" <${process.env.SMTP_USER}>`,
    to: process.env.ADMIN_EMAIL,
    subject: `[Application] ${data.first_name} ${data.last_name} — ${data.job_title}`,
    html: htmlWrapper(content, 'Job Application Alert'),
  };
  if (resumeBuffer) {
    mailOptions.attachments = [{ filename: resumeFilename || 'resume.pdf', content: resumeBuffer }];
  }
  await transporter.sendMail(mailOptions);
}

// General Application emails
export async function sendGeneralAppUserEmail(data) {
  const content = `
    <h2 style="margin:0 0 12px;color:#1e1340;">General Application Received! 🎊</h2>
    <p style="color:#6b7280;line-height:1.7;">Hi <strong>${data.name}</strong>, we've received your general application for: <strong>${data.role_description?.substring(0, 60)}...</strong>. Our team will review it and reach you if there's a match.</p>
  `;
  await transporter.sendMail({
    from: `"Dev Spectra Careers" <${process.env.SMTP_USER}>`,
    to: data.email,
    subject: 'General Application Received — Dev Spectra',
    html: htmlWrapper(content, 'General Application Confirmation'),
  });
}

export async function sendGeneralAppAdminEmail(data, resumeBuffer, resumeFilename) {
  const content = `
    <h2 style="margin:0 0 16px;color:#1e1340;">📬 New General Application</h2>
    <table style="width:100%;border-collapse:collapse;">
      ${Object.entries({ Name: data.name, Email: data.email, Phone: data.phone || 'N/A', Experience: data.experience || 'N/A', LinkedIn: data.linkedin_portfolio || 'N/A' })
        .map(([k, v]) => `<tr><td style="padding:10px;background:#f9fafb;border:1px solid #e5e7eb;font-weight:600;width:120px;">${k}</td><td style="padding:10px;border:1px solid #e5e7eb;">${v}</td></tr>`)
        .join('')}
    </table>
    <div style="margin:16px 0;padding:16px;background:#f9fafb;border-radius:8px;border:1px solid #e5e7eb;">
      <strong>Role Description:</strong><br/><p style="margin:8px 0 0;color:#374151;">${data.role_description || 'N/A'}</p>
    </div>
    ${data.resume_url ? `<p style="color:#6b7280;font-size:13px;">📎 Resume URL: <a href="${data.resume_url}">${data.resume_url}</a></p>` : ''}
  `;
  const mailOptions = {
    from: `"Dev Spectra Bot" <${process.env.SMTP_USER}>`,
    to: process.env.ADMIN_EMAIL,
    subject: `[General Application] ${data.name}`,
    html: htmlWrapper(content, 'General Application Alert'),
  };
  if (resumeBuffer) {
    mailOptions.attachments = [{ filename: resumeFilename || 'resume.pdf', content: resumeBuffer }];
  }
  await transporter.sendMail(mailOptions);
}

export default transporter;
