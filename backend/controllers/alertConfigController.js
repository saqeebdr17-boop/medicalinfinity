// Patient Alert Configuration Controller
// Handles HTTP requests for alert configuration endpoints

const PatientAlertConfig = require('../models/alertConfigModel');

/**
 * Get all alert configurations for a patient
 */
const getPatientAlertConfig = async (req, res) => {
    try {
        const { patientId } = req.params;

        if (!patientId || isNaN(patientId)) {
            return res.status(400).json({ error: 'Valid patient ID is required' });
        }

        const configs = await PatientAlertConfig.getByPatientId(parseInt(patientId));
        res.json(configs);
    } catch (error) {
        console.error('Error in getPatientAlertConfig:', error);
        res.status(500).json({ error: 'Failed to fetch alert configurations' });
    }
};

/**
 * Create or update an alert configuration
 */
const savePatientAlertConfig = async (req, res) => {
    try {
        const { patientId, doctorId, alertType, minThreshold, maxThreshold, isEnabled } = req.body;

        // Validate required fields
        if (!patientId || !doctorId || !alertType) {
            return res.status(400).json({
                error: 'Patient ID, Doctor ID, and Alert Type are required'
            });
        }

        // Validate numeric thresholds
        if (minThreshold !== null && minThreshold !== undefined && isNaN(minThreshold)) {
            return res.status(400).json({ error: 'Minimum threshold must be a number' });
        }

        if (maxThreshold !== null && maxThreshold !== undefined && isNaN(maxThreshold)) {
            return res.status(400).json({ error: 'Maximum threshold must be a number' });
        }

        // Validate threshold logic
        if (minThreshold !== null && maxThreshold !== null && minThreshold >= maxThreshold) {
            return res.status(400).json({
                error: 'Minimum threshold must be less than maximum threshold'
            });
        }

        const config = await PatientAlertConfig.upsert({
            patientId,
            doctorId,
            alertType,
            minThreshold,
            maxThreshold,
            isEnabled: isEnabled !== undefined ? isEnabled : true
        });

        res.status(201).json({
            message: 'Alert configuration saved successfully',
            config
        });
    } catch (error) {
        console.error('Error in savePatientAlertConfig:', error);

        if (error.message.includes('threshold')) {
            return res.status(400).json({ error: error.message });
        }

        res.status(500).json({ error: 'Failed to save alert configuration' });
    }
};

/**
 * Update an existing alert configuration
 */
const updatePatientAlertConfig = async (req, res) => {
    try {
        const { id } = req.params;
        const { minThreshold, maxThreshold, isEnabled } = req.body;

        if (!id || isNaN(id)) {
            return res.status(400).json({ error: 'Valid configuration ID is required' });
        }

        // Validate numeric thresholds
        if (minThreshold !== null && minThreshold !== undefined && isNaN(minThreshold)) {
            return res.status(400).json({ error: 'Minimum threshold must be a number' });
        }

        if (maxThreshold !== null && maxThreshold !== undefined && isNaN(maxThreshold)) {
            return res.status(400).json({ error: 'Maximum threshold must be a number' });
        }

        const updatedConfig = await PatientAlertConfig.updateById(parseInt(id), {
            minThreshold,
            maxThreshold,
            isEnabled
        });

        res.json({
            message: 'Alert configuration updated successfully',
            config: updatedConfig
        });
    } catch (error) {
        console.error('Error in updatePatientAlertConfig:', error);

        if (error.message.includes('threshold') || error.message.includes('not found')) {
            return res.status(400).json({ error: error.message });
        }

        res.status(500).json({ error: 'Failed to update alert configuration' });
    }
};

/**
 * Delete an alert configuration
 */
const deletePatientAlertConfig = async (req, res) => {
    try {
        const { id } = req.params;

        if (!id || isNaN(id)) {
            return res.status(400).json({ error: 'Valid configuration ID is required' });
        }

        const deleted = await PatientAlertConfig.deleteById(parseInt(id));

        if (!deleted) {
            return res.status(404).json({ error: 'Alert configuration not found' });
        }

        res.json({ message: 'Alert configuration deleted successfully' });
    } catch (error) {
        console.error('Error in deletePatientAlertConfig:', error);
        res.status(500).json({ error: 'Failed to delete alert configuration' });
    }
};

/**
 * Check if patient data exceeds thresholds (for internal use or testing)
 */
const checkThreshold = async (req, res) => {
    try {
        const { patientId, alertType, value } = req.body;

        if (!patientId || !alertType || value === undefined || isNaN(value)) {
            return res.status(400).json({
                error: 'Patient ID, alert type, and numeric value are required'
            });
        }

        const exceededConfig = await PatientAlertConfig.checkThresholdExceeded(
            parseInt(patientId),
            alertType,
            parseFloat(value)
        );

        res.json({
            thresholdExceeded: exceededConfig !== null,
            config: exceededConfig
        });
    } catch (error) {
        console.error('Error in checkThreshold:', error);
        res.status(500).json({ error: 'Failed to check threshold' });
    }
};

module.exports = {
    getPatientAlertConfig,
    savePatientAlertConfig,
    updatePatientAlertConfig,
    deletePatientAlertConfig,
    checkThreshold
};