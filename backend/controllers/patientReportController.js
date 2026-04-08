// Patient Report Controller
// Handles API logic for patient reports

const PatientReport = require('../models/patientReportModel');
const jwt = require('jsonwebtoken'); // Assuming JWT is used for auth
const path = require('path');
const fs = require('fs');

class PatientReportController {
    /**
     * Get report metadata (for displaying in UI)
     */
    static async getReport(req, res) {
        console.log('GET /api/reports/:reportId called', req.params);
        try {
            const { reportId } = req.params;
            console.log('Loading report from model for reportId', reportId);
            const report = await PatientReport.getById(reportId);
            console.log('Loaded report from model', report && report.id);

            if (!report) {
                return res.status(404).json({ error: 'Report not found' });
            }

            // In a real app, we'd check access here; for now we allow access to all reports
            console.log('Sending report metadata for reportId', reportId);
            res.json({
                id: report.id,
                report_name: report.report_name,
                created_at: report.created_at,
                patient: report.patient,
                issues: report.issues,
                vitals: report.vitals,
                doctor: report.doctor,
                prescriptions: report.prescriptions,
            });
            console.log('Sent report metadata successfully');
        } catch (error) {
            console.error('Error fetching report:', error);
            res.status(500).json({ error: 'Internal server error' });
        }
    }

    /**
     * Download report PDF
     */
    static async downloadReport(req, res) {
        try {
            const { reportId } = req.params;

            // Extract user info from JWT
            const token = req.headers.authorization?.split(' ')[1];
            let userId = null;
            let userRole = null;

            if (token) {
                try {
                    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
                    userId = decoded.id;
                    userRole = decoded.role; // Assuming 'patient' or 'doctor'
                } catch (err) {
                    console.warn('Invalid JWT token, proceeding with default patient access');
                    userId = 1;
                    userRole = 'patient';
                }
            } else {
                // If no token is provided, fall back to a default patient user.
                userId = 1;
                userRole = 'patient';
            }

            // Check access
            const hasAccess = await PatientReport.checkAccess(reportId, userId, userRole);
            if (!hasAccess) {
                return res.status(403).json({ error: 'Access Denied' });
            }

            // Get report details
            const report = await PatientReport.getById(reportId);
            if (!report) {
                return res.status(404).json({ error: 'Report not found' });
            }

            // Sanitize file path to prevent directory traversal
            const filePath = path.resolve(report.file_path);
            const reportsDir = path.resolve('./reports'); // Assuming reports are stored in ./reports

            if (!filePath.startsWith(reportsDir)) {
                return res.status(403).json({ error: 'Access Denied' });
            }

            // Check if file exists
            if (!fs.existsSync(filePath)) {
                return res.status(404).json({ error: 'File not found' });
            }

            // Send the file
            res.download(filePath, `${report.report_name}.pdf`);
        } catch (error) {
            console.error('Error downloading report:', error);
            if (error.name === 'JsonWebTokenError') {
                return res.status(401).json({ error: 'Invalid token' });
            }
            res.status(500).json({ error: 'Internal server error' });
        }
    }
}

module.exports = PatientReportController;