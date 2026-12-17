const express = require('express');
const crypto = require('crypto');
const router = express.Router();
const jwt = require('jsonwebtoken');
const rateLimit = require('express-rate-limit');
const nodemailer = require('nodemailer');

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || 'vrunddarji2005@gmail.com';
const OTP_TTL_MS = 5 * 60 * 1000; // 5 minutes
const MAX_OTP_ATTEMPTS = 5;

// In-memory single-use OTP challenge store: challengeId -> { otpHash, expiresAt, attempts }
const otpStore = new Map();

function getMailTransporter() {
  const user = process.env.EMAIL_USER;
  const pass = process.env.EMAIL_PASS;
  if (!user || !pass || pass === 'your-gmail-app-password-here') {
    return null;
  }
  return nodemailer.createTransport({
    service: 'gmail',
    auth: { user, pass },
    connectionTimeout: 10000,
    greetingTimeout: 10000,
    socketTimeout: 15000,
  });
}

async function sendOtpEmail({ to, otp }) {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 480px; margin: 0 auto; background: #0d0f1a; color: #e8eaf0; padding: 28px; border-radius: 12px; border: 1px solid rgba(108,99,255,0.3);">
      <h2 style="color: #6c63ff; margin-top: 0;">Admin Panel Verification</h2>
      <p style="color: #9ca3af; font-size: 14px;">Use this one-time password to complete your admin login. It expires in <strong>5 minutes</strong>.</p>
      <div style="font-size: 32px; font-weight: 800; letter-spacing: 8px; text-align: center; padding: 16px; margin: 20px 0; background: rgba(108,99,255,0.12); border: 1px solid rgba(108,99,255,0.35); border-radius: 8px; color: #ffffff;">
        ${otp}
      </div>
      <p style="color: #6b7280; font-size: 12px; margin-bottom: 0;">If you did not attempt to log in, please change your admin password immediately.</p>
    </div>
  `;

  // 1. Prefer HTTPS email API (Resend) — works on Render free tier where SMTP ports are blocked
  if (process.env.RESEND_API_KEY) {
    const resp = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: process.env.RESEND_FROM || 'Portfolio Admin <onboarding@resend.dev>',
        to: [to],
        subject: `[Admin Login OTP] ${otp}`,
        html,
      }),
    });
    if (!resp.ok) {
      const errText = await resp.text();
      throw new Error(`Resend API error (${resp.status}): ${errText}`);
    }
    return;
  }

  // 2. Fallback to Gmail SMTP (works locally)
  const transporter = getMailTransporter();
  if (!transporter) {
    throw new Error('MAIL_NOT_CONFIGURED');
  }

  await transporter.sendMail({
    from: `"Portfolio Admin Security" <${process.env.EMAIL_USER}>`,
    to,
    subject: `[Admin Login OTP] ${otp}`,
    html,
  });
}

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many login attempts. Please try again later.' },
});

const otpLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, message: 'Too many OTP verification attempts. Please try again later.' },
});

function safeCompare(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function hashOtp(otp, secret) {
  return crypto.createHmac('sha256', secret).update(String(otp)).digest('hex');
}

function cleanupExpiredOtps() {
  const now = Date.now();
  for (const [id, entry] of otpStore.entries()) {
    if (now > entry.expiresAt) {
      otpStore.delete(id);
    }
  }
}

router.post('/login', loginLimiter, async (req, res) => {
  try {
    const { password } = req.body;
    const adminPassword = process.env.ADMIN_PASSWORD;
    const jwtSecret = process.env.JWT_SECRET;

    if (!adminPassword || !jwtSecret) {
      console.warn('ADMIN_PASSWORD or JWT_SECRET is not set in `.env`!');
      return res.status(500).json({ success: false, message: 'Server configuration error.' });
    }

    if (!safeCompare(password, adminPassword)) {
      return res.status(401).json({ success: false, message: 'Invalid credentials.' });
    }

    if (!process.env.RESEND_API_KEY && !getMailTransporter()) {
      console.error('RESEND_API_KEY or EMAIL_USER/EMAIL_PASS is not configured for Admin OTP.');
      return res.status(500).json({ success: false, message: 'OTP email service is not configured on the server.' });
    }

    cleanupExpiredOtps();

    const otp = String(crypto.randomInt(100000, 1000000));
    const challengeId = crypto.randomUUID();

    otpStore.set(challengeId, {
      otpHash: hashOtp(otp, jwtSecret),
      expiresAt: Date.now() + OTP_TTL_MS,
      attempts: 0,
    });

    await sendOtpEmail({ to: ADMIN_EMAIL, otp });

    const otpToken = jwt.sign(
      { purpose: 'admin-otp', challengeId },
      jwtSecret,
      { expiresIn: '5m' }
    );

    res.json({
      success: true,
      requiresOtp: true,
      otpToken,
      message: 'OTP sent to your registered admin email.',
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ success: false, message: 'Failed to send OTP. Please try again.' });
  }
});

router.post('/verify-otp', otpLimiter, (req, res) => {
  try {
    const { otpToken, otp } = req.body;
    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
      return res.status(500).json({ success: false, message: 'Server configuration error.' });
    }

    if (!otpToken || !otp) {
      return res.status(400).json({ success: false, message: 'OTP and token are required.' });
    }

    let decoded;
    try {
      decoded = jwt.verify(otpToken, jwtSecret);
    } catch {
      return res.status(401).json({ success: false, message: 'OTP session expired. Please login again.' });
    }

    if (decoded.purpose !== 'admin-otp' || !decoded.challengeId) {
      return res.status(401).json({ success: false, message: 'Invalid OTP session.' });
    }

    const entry = otpStore.get(decoded.challengeId);
    if (!entry || Date.now() > entry.expiresAt) {
      otpStore.delete(decoded.challengeId);
      return res.status(401).json({ success: false, message: 'OTP expired or already used. Please login again.' });
    }

    entry.attempts += 1;
    if (entry.attempts > MAX_OTP_ATTEMPTS) {
      otpStore.delete(decoded.challengeId);
      return res.status(429).json({ success: false, message: 'Too many wrong OTP attempts. Please login again.' });
    }

    const submittedHash = hashOtp(String(otp).trim(), jwtSecret);
    if (!safeCompare(submittedHash, entry.otpHash)) {
      return res.status(401).json({ success: false, message: 'Invalid OTP.' });
    }

    otpStore.delete(decoded.challengeId);

    const token = jwt.sign(
      { role: 'admin' },
      jwtSecret,
      { expiresIn: '2h' }
    );

    res.json({ success: true, token });
  } catch (error) {
    console.error('OTP verify error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
