import crypto from 'crypto';
import bcrypt from 'bcryptjs';
import pool from '../config/database.js';
import { sendOTPEmail, sendRegistrationAdminEmail } from '../utils/emailService.js';

function generateOTP(length = 6) {
  return Array.from({ length }, () => Math.floor(Math.random() * 10)).join('');
}

// POST /api/auth/register
export async function register(req, res) {
  try {
    const { full_name, email, password, phone, gender, state } = req.body;

    if (!full_name?.trim() || !email?.trim() || !password) {
      return res.status(400).json({ success: false, message: 'Name, email and password are required.' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ success: false, message: 'Invalid email address.' });
    }

    // Check if already registered & verified
    const [existing] = await pool.query(
      'SELECT id, is_verified FROM users WHERE email = ?',
      [email.toLowerCase()]
    );
    if (existing.length > 0 && existing[0].is_verified) {
      return res.status(409).json({ success: false, message: 'Email already registered and verified.' });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Upsert user (verified immediately as requested)
    if (existing.length === 0) {
      await pool.query(
        'INSERT INTO users (full_name, email, password, phone, gender, state, is_verified) VALUES (?, ?, ?, ?, ?, ?, TRUE)',
        [full_name.trim(), email.toLowerCase(), hashedPassword, phone || null, gender || null, state || null]
      );
    } else {
      await pool.query(
        'UPDATE users SET full_name=?, password=?, phone=?, gender=?, state=?, is_verified=TRUE, updated_at=NOW() WHERE email=?',
        [full_name.trim(), hashedPassword, phone || null, gender || null, state || null, email.toLowerCase()]
      );
    }

    // Generate & store OTP
    const otp = generateOTP(parseInt(process.env.OTP_LENGTH) || 6);
    const expiresAt = new Date(Date.now() + (parseInt(process.env.OTP_EXPIRY_MINUTES) || 5) * 60 * 1000);

    // Invalidate old OTPs for this email
    await pool.query('UPDATE otps SET is_used=TRUE WHERE email=? AND is_used=FALSE', [email.toLowerCase()]);

    await pool.query(
      'INSERT INTO otps (email, otp, expires_at) VALUES (?, ?, ?)',
      [email.toLowerCase(), otp, expiresAt]
    );

    // Log OTP for easy access (in case email fails or for development)
    console.log(`\n🔑 [AUTH] OTP for ${email}: ${otp}\n`);

    // Send OTP email (graceful failure)
    try {
      await sendOTPEmail(email, full_name.trim(), otp);
    } catch (emailErr) {
      console.error('⚠️ Failed to send OTP email:', emailErr.message);
    }

    return res.json({ success: true, message: 'Registration saved. OTP sent to your email.' });
  } catch (err) {
    console.error('Register error:', err);
    return res.status(500).json({ success: false, message: 'Server error. Please try again.' });
  }
}

// POST /api/auth/verify-otp
export async function verifyOTP(req, res) {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({ success: false, message: 'Email and OTP are required.' });
    }

    // Find valid OTP
    const [rows] = await pool.query(
      `SELECT id FROM otps 
       WHERE email=? AND otp=? AND is_used=FALSE AND expires_at > NOW()
       ORDER BY created_at DESC LIMIT 1`,
      [email.toLowerCase(), otp.toString().trim()]
    );

    if (rows.length === 0) {
      return res.status(400).json({ success: false, message: 'Invalid or expired OTP. Please try again.' });
    }

    // Mark OTP used
    await pool.query('UPDATE otps SET is_used=TRUE WHERE id=?', [rows[0].id]);

    // Mark user verified
    await pool.query('UPDATE users SET is_verified=TRUE WHERE email=?', [email.toLowerCase()]);

    // Get user details for admin email
    const [users] = await pool.query('SELECT * FROM users WHERE email=?', [email.toLowerCase()]);
    if (users.length > 0) {
      await sendRegistrationAdminEmail(users[0]).catch(e => console.error('Admin email error:', e));
    }

    return res.json({ success: true, message: 'Email verified successfully! Welcome to Dev Spectra.' });
  } catch (err) {
    console.error('Verify OTP error:', err);
    return res.status(500).json({ success: false, message: 'Server error. Please try again.' });
  }
}

// POST /api/auth/resend-otp
export async function resendOTP(req, res) {
  try {
    const { email } = req.body;
    if (!email) return res.status(400).json({ success: false, message: 'Email required.' });

    const [users] = await pool.query('SELECT full_name FROM users WHERE email=?', [email.toLowerCase()]);
    if (users.length === 0) {
      return res.status(404).json({ success: false, message: 'Email not found. Please register first.' });
    }

    const otp = generateOTP(parseInt(process.env.OTP_LENGTH) || 6);
    const expiresAt = new Date(Date.now() + (parseInt(process.env.OTP_EXPIRY_MINUTES) || 5) * 60 * 1000);

    await pool.query('UPDATE otps SET is_used=TRUE WHERE email=? AND is_used=FALSE', [email.toLowerCase()]);
    await pool.query(
      'INSERT INTO otps (email, otp, expires_at) VALUES (?, ?, ?)',
      [email.toLowerCase(), otp, expiresAt]
    );

    await sendOTPEmail(email, users[0].full_name, otp);
    return res.json({ success: true, message: 'New OTP sent successfully.' });
  } catch (err) {
    console.error('Resend OTP error:', err);
    return res.status(500).json({ success: false, message: 'Server error.' });
  }
}
// POST /api/auth/login
export async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required.' });
    }

    const [users] = await pool.query(
      'SELECT id, full_name, email, password, is_verified FROM users WHERE email = ?',
      [email.toLowerCase()]
    );

    if (users.length === 0) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    const user = users[0];
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    if (!user.is_verified) {
      return res.status(403).json({ success: false, message: 'Please verify your email before logging in.' });
    }

    return res.json({
      success: true,
      message: 'Login successful!',
      user: {
        id: user.id,
        name: user.full_name,
        email: user.email
      }
    });
  } catch (err) {
    console.error('Login error:', err);
    return res.status(500).json({ success: false, message: 'Server error. Please try again.' });
  }
}
