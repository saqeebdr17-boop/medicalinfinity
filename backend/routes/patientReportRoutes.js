// Patient Report Routes
// Defines API routes for patient reports

const express = require('express');
const PatientReportController = require('../controllers/patientReportController');

const router = express.Router();

// GET /api/reports/:reportId - Get report metadata
router.get('/:reportId', PatientReportController.getReport);

// GET /api/reports/:reportId/download - Download report PDF
router.get('/:reportId/download', PatientReportController.downloadReport);

module.exports = router;