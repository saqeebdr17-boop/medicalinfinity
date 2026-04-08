/*
Simple Express server for alert notifications and configurations
Run: node backend/index.js (after installing dependencies: express nodemailer pg)
*/

const express = require('express');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
const cors = require('cors');
const alertConfigRoutes = require('./routes/alertConfigRoutes');
const patientReportRoutes = require('./routes/patientReportRoutes');

const app = express();

// Simple request logger to help diagnose API errors
app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

app.use(cors());
app.use(bodyParser.json());

// Mount alert configuration routes
app.use('/api/patient-alert-config', alertConfigRoutes);

// Mount patient report routes
app.use('/api/reports', patientReportRoutes);

// In-memory "database" for alerts
let alerts = [];
let nextId = 1;

/**
 * Helper: send an email using Nodemailer
 * For real usage configure SMTP credentials in environment variables.
 */
async function sendEmailNotification(toAddresses, subject, text) {
    // create a test account if none is provided (Ethereal)
    const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST || 'smtp.ethereal.email',
        port: process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT) : 587,
        secure: false, // upgrade later with STARTTLS
        auth: {
            user: process.env.SMTP_USER || '',
            pass: process.env.SMTP_PASS || ''
        }
    });

    const info = await transporter.sendMail({
        from: process.env.EMAIL_FROM || 'no-reply@healthsystem.com',
        to: toAddresses,
        subject,
        text
    });

    console.log('Email sent:', info.messageId);
    return info;
}

/**
 * Create a new alert entry. If alertType is "critical" it will be
 * marked high priority and an email is sent immediately.
 */
function createAlertNotification({ patientId, doctorId, title, message, alertType }) {
    const id = nextId++;
    const createdAt = new Date().toISOString();
    const priority = alertType === 'critical' ? 'high' : 'normal';
    const status = 'unread';

    const alert = { id, patientId, doctorId, title, message, alertType, priority, status, createdAt };
    alerts.push(alert);

    // send email to patient and doctor
    if (alertType === 'critical') {
        const recipients = [];
        if (patientId) recipients.push(`patient+${patientId}@example.com`);
        if (doctorId) recipients.push(`doctor+${doctorId}@example.com`);
        if (recipients.length) {
            sendEmailNotification(
                recipients.join(','),
                `[CRITICAL] ${title}`,
                message
            ).catch(err => console.error('Failed to send email for critical alert', err));
        }
    }

    return alert;
}

function markNotificationAsRead(id) {
    const alert = alerts.find(a => a.id === parseInt(id, 10));
    if (alert) {
        alert.status = 'read';
    }
    return alert;
}

// HTTP endpoints
app.get('/api/alerts', (req, res) => {
    res.json(alerts);
});

app.post('/api/alerts', (req, res) => {
    const { patientId, doctorId, title, message, alertType } = req.body;
    if (!title || !message || !alertType) {
        return res.status(400).json({ error: 'title, message and alertType are required' });
    }
    const alert = createAlertNotification({ patientId, doctorId, title, message, alertType });
    res.status(201).json(alert);
});

app.patch('/api/alerts/:id/read', (req, res) => {
    const updated = markNotificationAsRead(req.params.id);
    if (!updated) return res.status(404).json({ error: 'Alert not found' });
    res.json(updated);
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Alert server listening on port ${PORT}`);
});
