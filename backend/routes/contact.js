const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const rateLimit = require('express-rate-limit');
const nodemailer = require('nodemailer');
const Message = require('../models/Message');
const adminAuth = require('../middleware/adminAuth');

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { success: false, message: 'Too many requests. Please try again later.' },
});

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Create transporter — gracefully disabled if credentials missing
let transporter = null;
if (process.env.EMAIL_USER && process.env.EMAIL_PASS && process.env.EMAIL_PASS !== 'your-gmail-app-password-here') {
  transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
}

// POST /api/contact
router.post('/',
  contactLimiter,
  [
    body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 100 }),
    body('email').trim().isEmail().withMessage('Valid email is required'),
    body('subject').trim().notEmpty().withMessage('Subject is required').isLength({ max: 200 }),
    body('message').trim().notEmpty().withMessage('Message is required').isLength({ max: 5000 }),
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ success: false, errors: errors.array() });
      }

      const { name, email, subject, message } = req.body;

      // Save to MongoDB
      const newMessage = await Message.create({ name, email, subject, message });

      // Send email notification if transporter is configured
      if (transporter) {
        try {
          await transporter.sendMail({
            from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
            to: process.env.EMAIL_USER,
            replyTo: email,
            subject: `[Portfolio] ${subject}`,
            html: `
              <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0d0f1a; color: #e8eaf0; padding: 32px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.1);">
                <h2 style="color: #6c63ff; margin-top: 0;">New Portfolio Message</h2>
                <table style="width:100%; border-collapse: collapse;">
                  <tr><td style="padding: 8px 0; color: #9ca3af; width: 80px;">From:</td><td style="padding: 8px 0;"><strong>${escapeHtml(name)}</strong> &lt;${escapeHtml(email)}&gt;</td></tr>
                  <tr><td style="padding: 8px 0; color: #9ca3af;">Subject:</td><td style="padding: 8px 0;">${escapeHtml(subject)}</td></tr>
                </table>
                <hr style="border-color: rgba(255,255,255,0.1); margin: 16px 0;" />
                <p style="white-space: pre-wrap; line-height: 1.7;">${escapeHtml(message)}</p>
                <hr style="border-color: rgba(255,255,255,0.1); margin: 16px 0;" />
                <p style="color: #6b7280; font-size: 12px;">Sent from vrunddarji.dev portfolio contact form</p>
              </div>
            `,
          });
        } catch (emailErr) {
          console.error('Email send error (non-critical):', emailErr.message);
          // Don't fail the request if email fails — message is already saved
        }
      }

      res.status(201).json({
        success: true,
        message: 'Message sent successfully!',
        data: { id: newMessage._id },
      });
    } catch (error) {
      console.error('Contact form error:', error);
      res.status(500).json({ success: false, message: 'Server error. Please try again later.' });
    }
  }
);

// GET /api/contact — get active messages from the last 7 days (admin only)
// Older messages are soft-archived so they disappear from the Admin Panel but stay permanently in MongoDB.
router.get('/', adminAuth, async (req, res) => {
  try {
    const oneWeekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);

    await Message.updateMany(
      { createdAt: { $lt: oneWeekAgo }, archived: { $ne: true } },
      { $set: { archived: true } }
    );

    const messages = await Message.find({
      createdAt: { $gte: oneWeekAgo },
      archived: { $ne: true },
    }).sort({ createdAt: -1 });

    res.json({ success: true, data: messages });
  } catch (error) {
    console.error('Fetch messages error:', error);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

module.exports = router;
