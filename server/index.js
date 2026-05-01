// Load .env from parent dir (local dev) or current dir; on Railway env vars are set via dashboard
const pathMod = require('path')
require('dotenv').config({ path: pathMod.resolve(__dirname, '../.env') })
require('dotenv').config({ path: pathMod.resolve(__dirname, '.env') })
const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const mongoose = require('mongoose')
const { body, validationResult } = require('express-validator')
const path = require('path')
const nodemailer = require('nodemailer')

const app = express()
const PORT = process.env.PORT || 5000

app.use(helmet())
app.use(cors({
  origin: process.env.CLIENT_URL || '*',
}))
app.use(express.json())

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error:', err))

// Nodemailer transporter (Gmail + App Password)
// Force IPv4 — Railway does not support outbound IPv6
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: (process.env.EMAIL_PASS || '').replace(/^"|"$/g, ''),
  },
  tls: { rejectUnauthorized: false },
  family: 4,
})

const contactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  inquiryType: { type: String, required: true },
  message: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
})
const Contact = mongoose.model('Contact', contactSchema)

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' })
})

const FILES_DIR = path.join(__dirname, 'files')

app.get('/api/download/pdf', (req, res) => {
  const file = path.join(FILES_DIR, 'Aman_Jhajharia_CV.pdf')
  res.download(file, 'Aman_Jhajharia_CV.pdf', (err) => {
    if (err) res.status(404).json({ error: 'CV PDF not found' })
  })
})

app.get('/api/download/docx', (req, res) => {
  const file = path.join(FILES_DIR, 'Aman_Jhajharia_CV.docx')
  res.download(file, 'Aman_Jhajharia_CV.docx', (err) => {
    if (err) res.status(404).json({ error: 'CV DOCX not found' })
  })
})

app.post(
  '/api/contact',
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('inquiryType').trim().notEmpty().withMessage('Inquiry type is required'),
    body('message')
      .trim()
      .isLength({ min: 10 })
      .withMessage('Message must be at least 10 characters'),
  ],
  async (req, res) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() })
    }

    try {
      const { name, email, inquiryType, message } = req.body
      const contact = new Contact({ name, email, inquiryType, message })
      await contact.save()

      // Send notification email to YOU
      const notificationPromise = transporter.sendMail({
        from: `"Portfolio Contact" <${process.env.EMAIL_USER}>`,
        to: process.env.EMAIL_USER,
        subject: `New Inquiry: ${inquiryType} from ${name}`,
        html: `
          <h2>New contact form submission</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Inquiry Type:</strong> ${inquiryType}</p>
          <p><strong>Message:</strong><br/>${message}</p>
        `,
      })

      // Send auto-reply email to the USER
      const autoReplyPromise = transporter.sendMail({
        from: `"Aman Jhajharia" <${process.env.EMAIL_USER}>`,
        to: email,
        subject: `Thank you for reaching out!`,
        html: `
          <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
            <h2>Hi ${name},</h2>
            <p>Thank you for reaching out regarding <strong>${inquiryType}</strong>.</p>
            <p>I have received your message and will get back to you as soon as possible to discuss how we can work together.</p>
            <br/>
            <p>Best regards,</p>
            <p><strong>Aman Jhajharia</strong><br/>
            Co-founder & Full-Stack Developer</p>
          </div>
        `,
      })

      // Wait for both emails to attempt sending (non-blocking errors)
      Promise.all([notificationPromise, autoReplyPromise]).catch((err) =>
        console.error('Email send failed:', err)
      )

      res.status(201).json({ message: 'Contact saved successfully' })
    } catch (err) {
      console.error(err)
      res.status(500).json({ error: 'Internal server error' })
    }
  }
)

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`)
})
