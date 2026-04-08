// Alert Configuration Service
// Handles API calls for patient alert threshold configurations

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

/**
 * Fetch all alert configurations for a specific patient
 * @param {number} patientId - The patient ID
 * @returns {Promise<Array>} Array of alert configurations
 */
export const fetchAlertConfig = async (patientId) => {
    try {
        const response = await fetch(`${API_BASE}/patient-alert-config/${patientId}`);

        if (!response.ok) {
            throw new Error(`Failed to fetch alert config: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error fetching alert config:', error);
        throw error;
    }
};

/**
 * Save or update an alert configuration
 * @param {Object} configData - Configuration data
 * @param {number} configData.patientId - Patient ID
 * @param {number} configData.doctorId - Doctor ID
 * @param {string} configData.alertType - Type of alert (e.g., 'heart_rate')
 * @param {number} configData.minThreshold - Minimum threshold value
 * @param {number} configData.maxThreshold - Maximum threshold value
 * @param {boolean} configData.isEnabled - Whether alert is enabled
 * @returns {Promise<Object>} Saved configuration
 */
export const saveAlertConfig = async (configData) => {
    try {
        const response = await fetch(`${API_BASE}/patient-alert-config`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(configData)
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || `Failed to save alert config: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error saving alert config:', error);
        throw error;
    }
};

/**
 * Update an existing alert configuration
 * @param {number} configId - Configuration ID
 * @param {Object} updateData - Data to update
 * @returns {Promise<Object>} Updated configuration
 */
export const updateAlertConfig = async (configId, updateData) => {
    try {
        const response = await fetch(`${API_BASE}/patient-alert-config/${configId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(updateData)
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || `Failed to update alert config: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error updating alert config:', error);
        throw error;
    }
};

/**
 * Delete an alert configuration
 * @param {number} configId - Configuration ID
 * @returns {Promise<Object>} Deletion confirmation
 */
export const deleteAlertConfig = async (configId) => {
    try {
        const response = await fetch(`${API_BASE}/patient-alert-config/${configId}`, {
            method: 'DELETE'
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || `Failed to delete alert config: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error deleting alert config:', error);
        throw error;
    }
};

/**
 * Check if a value exceeds configured thresholds (for testing)
 * @param {number} patientId - Patient ID
 * @param {string} alertType - Alert type
 * @param {number} value - Value to check
 * @returns {Promise<Object>} Threshold check result
 */
export const checkThreshold = async (patientId, alertType, value) => {
    try {
        const response = await fetch(`${API_BASE}/patient-alert-config/check-threshold`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ patientId, alertType, value })
        });

        if (!response.ok) {
            throw new Error(`Failed to check threshold: ${response.status}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Error checking threshold:', error);
        throw error;
    }
};