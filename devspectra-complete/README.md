# DevSpectra Pro — Full Stack Application

## Project Structure

```
devspectra-complete/
├── frontend/          ← React + Vite frontend
│   ├── src/
│   │   ├── App.jsx              ← Enhanced: cursor-triggered hero animation
│   │   ├── Navbar.jsx           ← Enhanced: OTP registration flow
│   │   ├── pages/
│   │   │   ├── About.jsx        ← Enhanced: float animation on images
│   │   │   ├── Services.jsx     ← Enhanced: colored cards, modern SVG icons, process boxes
│   │   │   ├── Careers.jsx      ← Enhanced: image slider, colored perks, apply forms with resume upload
│   │   │   └── Contact.jsx      ← Enhanced: modern icons, success popup, backend API
│   │   └── components/
│   │       └── VoiceChatbot.jsx ← Grok API (Gemini removed)
│   ├── package.json
│   └── vite.config.js           ← API proxy to :5000
│
└── backend/           ← Node.js + Express + MySQL
    ├── src/
    │   ├── server.js
    │   ├── config/database.js   ← Auto-creates all 6 tables
    │   ├── controllers/
    │   │   ├── authController.js    ← Register + OTP verify (5 min expiry)
    │   │   └── contactController.js ← Contact, Inquiry, Job Apply, General Apply
    │   ├── routes/
    │   │   ├── auth.js
    │   │   ├── contact.js
    │   │   └── chatbot.js       ← Grok API proxy
    │   └── utils/
    │       ├── emailService.js  ← Gmail SMTP (all email templates)
    │       └── s3Upload.js      ← AWS S3 resume storage
    ├── .env                     ← ⚠️ Fill in your credentials
    └── package.json
```

---

## Quick Start

### Step 1 — MySQL Setup
```sql
CREATE DATABASE devspectra_db;
```
Tables are auto-created when the backend starts.

### Step 2 — Backend Setup
```bash
cd backend
npm install
# Edit .env with your credentials (see below)
npm run dev
```
Backend runs at `http://localhost:5000`

### Step 3 — Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Frontend runs at `http://localhost:5173`

---

## .env Configuration

Edit `backend/.env`:

```env
# Database
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=devspectra_db

# Gmail SMTP (App Password)
# 1. Go to Google Account → Security → 2-Step Verification → App passwords
# 2. Create app password for "Mail" → copy the 16-char password
SMTP_USER=your_gmail@gmail.com
SMTP_PASS=xxxx xxxx xxxx xxxx   ← 16-char App Password (no spaces)

# Admin email (receives all form submissions)
ADMIN_EMAIL=chittu7695@gmail.com

# AWS S3 (for resume storage)
AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key
AWS_REGION=ap-south-1
AWS_S3_BUCKET=devspectra-resumes

# Grok API (xAI)
# Get from: https://console.x.ai
GROK_API_KEY=xai-xxxxxxxxxxxxxxxxxxxx
```

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register user → sends OTP email |
| POST | `/api/auth/verify-otp` | Verify 6-digit OTP (5 min expiry) |
| POST | `/api/auth/resend-otp` | Resend OTP |
| POST | `/api/contact/message` | Quick message → email to user + admin |
| POST | `/api/contact/inquiry` | Project inquiry → email to user + admin |
| POST | `/api/careers/apply` | Job application with resume upload |
| POST | `/api/careers/general-apply` | Open application with resume upload |
| POST | `/api/chatbot/grok` | Grok AI chatbot proxy |
| GET  | `/health` | Health check |

---

## Features Implemented

### Home Page
- ✅ Registration with OTP via Gmail SMTP
- ✅ "Register Successfully" popup → OTP dashed input boxes
- ✅ 5-minute OTP expiry + Resend (60s cooldown)
- ✅ Cursor-triggered 3D tilt animation on hero image

### About Page
- ✅ Smooth up-down float animation on images (CSS keyframes)
- ✅ Colored value cards with modern SVG icons

### Services Page
- ✅ Enhanced service cards with subtitles + color gradients
- ✅ Modern SVG icons replacing emoji
- ✅ Colored process boxes (gradient backgrounds)
- ✅ "Get Started" → Project Inquiry (contact page)
- ✅ "Contact Us" → Quick Message (contact page)

### Careers Page
- ✅ Hero image slider with dot indicators
- ✅ Colored perk cards with modern SVG icons
- ✅ Apply Now form: resume upload (10MB), experience dropdown (0/1+/3+/5+)
- ✅ Web Developer + Backend Developer job cards added
- ✅ General "Open Application" form with all fields
- ✅ Success popup + email to user + admin after all submissions
- ✅ Colored "How We Work" boxes
- ✅ "Get in Touch" button removed from CTA

### Contact Page
- ✅ Modern SVG icons for contact info items
- ✅ Project Inquiry → backend API → success popup + emails
- ✅ Quick Message → backend API → success popup + emails

### Voice Chatbot
- ✅ Gemini API removed
- ✅ Grok API integrated via backend proxy
- ✅ Same UI preserved

### Backend
- ✅ Node.js + Express + MySQL
- ✅ Gmail SMTP with App Password
- ✅ AWS S3 resume storage
- ✅ Rate limiting on all endpoints
- ✅ Input validation + error handling
- ✅ All API keys in .env (never in frontend code)

---

## Gmail App Password — Step by Step

1. Go to [myaccount.google.com](https://myaccount.google.com)
2. Security → 2-Step Verification (must be enabled)
3. Scroll down → **App passwords**
4. Select app: **Mail**, device: **Other** → type "DevSpectra"
5. Click Generate → copy the 16-character password
6. Paste into `.env` as `SMTP_PASS` (no spaces)

---

## AWS S3 Setup

1. Create S3 bucket: `devspectra-resumes` in region `ap-south-1`
2. Block Public Access: ON (files accessed via pre-signed URLs or direct S3 URL)
3. Create IAM user with `AmazonS3FullAccess` policy
4. Generate Access Key + Secret → add to `.env`
