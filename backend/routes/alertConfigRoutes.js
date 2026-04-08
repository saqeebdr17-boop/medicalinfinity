// Patient Alert Configuration Routes
// Defines API endpoints for alert configuration management

const express = require('express');
const router = express.Router();
const {
    getPatientAlertConfig,
    savePatientAlertConfig,
    updatePatientAlertConfig,
    deletePatientAlertConfig,
    checkThreshold
} = require('../controllers/alertConfigController');

// Middleware for authentication (you would implement this)
// const authenticateDoctor = require('../middleware/authenticateDoctor');

/**
 * GET /api/patient-alert-config/:patientId
 * Fetch all alert configurations for a specific patient
 */
router.get('/:patientId', getPatientAlertConfig);

/**
 * POST /api/patient-alert-config
 * Create or update an alert configuration
 * Body: { patientId, doctorId, alertType, minThreshold, maxThreshold, isEnabled }
 */
router.post('/', savePatientAlertConfig);

/**
 * PUT /api/patient-alert-config/:id
 * Update an existing alert configuration
 * Body: { minThreshold, maxThreshold, isEnabled }
 */
router.put('/:id', updatePatientAlertConfig);

/**
 * DELETE /api/patient-alert-config/:id
 * Delete an alert configuration
 */
router.delete('/:id', deletePatientAlertConfig);

/**
 * POST /api/patient-alert-config/check-threshold
 * Check if a value exceeds configured thresholds (for testing/internal use)
 * Body: { patientId, alertType, value }
 */
router.post('/check-threshold', checkThreshold);

module.exports = router;