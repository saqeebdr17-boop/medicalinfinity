// Patient Alert Configuration Model
// Handles database operations for patient alert configurations

const pool = require('../config/database'); // Assuming you have a database config

class PatientAlertConfig {
    /**
     * Fetch all alert configurations for a specific patient
     * @param {number} patientId - The patient ID
     * @returns {Promise<Array>} Array of alert configurations
     */
    static async getByPatientId(patientId) {
        try {
            const query = `
                SELECT id, patient_id, doctor_id, alert_type, min_threshold, max_threshold, is_enabled, created_at, updated_at
                FROM patient_alert_config
                WHERE patient_id = $1
                ORDER BY alert_type
            `;
            const result = await pool.query(query, [patientId]);
            return result.rows;
        } catch (error) {
            console.error('Error fetching patient alert config:', error);
            throw new Error('Failed to fetch alert configurations');
        }
    }

    /**
     * Create or update an alert configuration
     * @param {Object} configData - Configuration data
     * @returns {Promise<Object>} Created/updated configuration
     */
    static async upsert(configData) {
        const { patientId, doctorId, alertType, minThreshold, maxThreshold, isEnabled } = configData;

        // Validate input
        if (!patientId || !doctorId || !alertType) {
            throw new Error('Patient ID, Doctor ID, and Alert Type are required');
        }

        if (minThreshold !== null && maxThreshold !== null && minThreshold >= maxThreshold) {
            throw new Error('Minimum threshold must be less than maximum threshold');
        }

        try {
            const query = `
                INSERT INTO patient_alert_config (patient_id, doctor_id, alert_type, min_threshold, max_threshold, is_enabled)
                VALUES ($1, $2, $3, $4, $5, $6)
                ON CONFLICT (patient_id, alert_type)
                DO UPDATE SET
                    doctor_id = EXCLUDED.doctor_id,
                    min_threshold = EXCLUDED.min_threshold,
                    max_threshold = EXCLUDED.max_threshold,
                    is_enabled = EXCLUDED.is_enabled,
                    updated_at = CURRENT_TIMESTAMP
                RETURNING *
            `;
            const result = await pool.query(query, [patientId, doctorId, alertType, minThreshold, maxThreshold, isEnabled]);
            return result.rows[0];
        } catch (error) {
            console.error('Error upserting patient alert config:', error);
            throw new Error('Failed to save alert configuration');
        }
    }

    /**
     * Update an existing alert configuration by ID
     * @param {number} id - Configuration ID
     * @param {Object} updateData - Data to update
     * @returns {Promise<Object>} Updated configuration
     */
    static async updateById(id, updateData) {
        const { minThreshold, maxThreshold, isEnabled } = updateData;

        // Validate thresholds
        if (minThreshold !== null && maxThreshold !== null && minThreshold >= maxThreshold) {
            throw new Error('Minimum threshold must be less than maximum threshold');
        }

        try {
            const query = `
                UPDATE patient_alert_config
                SET min_threshold = $1, max_threshold = $2, is_enabled = $3, updated_at = CURRENT_TIMESTAMP
                WHERE id = $4
                RETURNING *
            `;
            const result = await pool.query(query, [minThreshold, maxThreshold, isEnabled, id]);

            if (result.rows.length === 0) {
                throw new Error('Alert configuration not found');
            }

            return result.rows[0];
        } catch (error) {
            console.error('Error updating patient alert config:', error);
            throw new Error('Failed to update alert configuration');
        }
    }

    /**
     * Delete an alert configuration
     * @param {number} id - Configuration ID
     * @returns {Promise<boolean>} Success status
     */
    static async deleteById(id) {
        try {
            const result = await pool.query('DELETE FROM patient_alert_config WHERE id = $1', [id]);
            return result.rowCount > 0;
        } catch (error) {
            console.error('Error deleting patient alert config:', error);
            throw new Error('Failed to delete alert configuration');
        }
    }

    /**
     * Check if patient data exceeds configured thresholds and should trigger an alert
     * @param {number} patientId - Patient ID
     * @param {string} alertType - Type of alert/metric
     * @param {number} value - Current metric value
     * @returns {Promise<Object|null>} Alert configuration if threshold exceeded, null otherwise
     */
    static async checkThresholdExceeded(patientId, alertType, value) {
        try {
            const query = `
                SELECT * FROM patient_alert_config
                WHERE patient_id = $1 AND alert_type = $2 AND is_enabled = true
            `;
            const result = await pool.query(query, [patientId, alertType]);

            if (result.rows.length === 0) {
                return null; // No configuration found
            }

            const config = result.rows[0];
            const { min_threshold, max_threshold } = config;

            // Check if value exceeds thresholds
            if ((min_threshold !== null && value < min_threshold) ||
                (max_threshold !== null && value > max_threshold)) {
                return config;
            }

            return null; // Within thresholds
        } catch (error) {
            console.error('Error checking threshold:', error);
            return null;
        }
    }
}

module.exports = PatientAlertConfig;