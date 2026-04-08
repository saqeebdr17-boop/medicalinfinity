// Automatic Alert Triggering Service
// Monitors patient data and automatically creates alerts when thresholds are exceeded

import { checkThreshold } from './alertConfigService';
import { createAlertNotification } from './alertService';

/**
 * Process incoming patient health data and trigger alerts if thresholds exceeded
 * @param {Object} patientData - Patient health metrics
 * @param {number} patientData.patientId - Patient ID
 * @param {Object} patientData.metrics - Health metrics (heartRate, bloodPressure, oxygenLevel, etc.)
 * @param {number} patientData.metrics.heartRate - Heart rate in bpm
 * @param {number} patientData.metrics.bloodPressure - Systolic blood pressure in mmHg
 * @param {number} patientData.metrics.oxygenLevel - Oxygen saturation percentage
 * @returns {Promise<Array>} Array of triggered alerts
 */
export const processPatientData = async (patientData) => {
    const { patientId, metrics } = patientData;
    const triggeredAlerts = [];

    try {
        // Define metric mappings
        const metricMappings = [
            {
                key: 'heartRate',
                alertType: 'heart_rate',
                unit: 'bpm',
                getValue: () => metrics.heartRate,
                getSeverity: (value, config) => {
                    if (value > 150 || value < 50) return 'critical';
                    if (value > 120 || value < 60) return 'high';
                    return 'medium';
                }
            },
            {
                key: 'bloodPressure',
                alertType: 'blood_pressure',
                unit: 'mmHg',
                getValue: () => metrics.bloodPressure,
                getSeverity: (value, config) => {
                    if (value > 180 || value < 90) return 'critical';
                    if (value > 140 || value < 100) return 'high';
                    return 'medium';
                }
            },
            {
                key: 'oxygenLevel',
                alertType: 'oxygen_level',
                unit: '%',
                getValue: () => metrics.oxygenLevel,
                getSeverity: (value, config) => {
                    if (value < 90) return 'critical';
                    if (value < 95) return 'high';
                    return 'medium';
                }
            }
        ];

        // Check each metric against configured thresholds
        for (const mapping of metricMappings) {
            const value = mapping.getValue();
            if (value === undefined || value === null) continue;

            try {
                // Check if value exceeds configured thresholds
                const thresholdResult = await checkThreshold(patientId, mapping.alertType, value);

                if (thresholdResult.thresholdExceeded) {
                    const config = thresholdResult.config;
                    const severity = mapping.getSeverity(value, config);

                    // Determine if it's a min or max threshold violation
                    let violationType = '';
                    let thresholdValue = null;

                    if (config.min_threshold !== null && value < config.min_threshold) {
                        violationType = 'below minimum';
                        thresholdValue = config.min_threshold;
                    } else if (config.max_threshold !== null && value > config.max_threshold) {
                        violationType = 'above maximum';
                        thresholdValue = config.max_threshold;
                    }

                    // Create alert in health_alerts table
                    const alertData = {
                        patientId,
                        doctorId: config.doctor_id, // From the config
                        title: `${mapping.alertType.replace('_', ' ').toUpperCase()} Alert`,
                        message: `Patient ${mapping.alertType.replace('_', ' ')} of ${value} ${mapping.unit} is ${violationType} threshold of ${thresholdValue} ${mapping.unit}.`,
                        alertType: mapping.alertType,
                        severity
                    };

                    const createdAlert = await createAlertNotification(alertData);
                    triggeredAlerts.push({
                        metric: mapping.key,
                        value,
                        threshold: thresholdValue,
                        violationType,
                        severity,
                        alert: createdAlert
                    });

                    console.log(`🚨 Alert triggered for ${mapping.key}: ${value} ${mapping.unit} (${violationType} ${thresholdValue})`);
                }
            } catch (error) {
                console.error(`Error checking ${mapping.key} threshold:`, error);
                // Continue with other metrics even if one fails
            }
        }

        return triggeredAlerts;
    } catch (error) {
        console.error('Error processing patient data for alerts:', error);
        throw error;
    }
};

/**
 * Simulate patient data processing (for testing)
 * @param {number} patientId - Patient ID to test with
 * @returns {Promise<Array>} Triggered alerts
 */
export const simulatePatientDataProcessing = async (patientId) => {
    // Simulate various patient data scenarios
    const testScenarios = [
        {
            patientId,
            metrics: { heartRate: 180, bloodPressure: 160, oxygenLevel: 85 } // All critical
        },
        {
            patientId,
            metrics: { heartRate: 120, bloodPressure: 130, oxygenLevel: 97 } // Normal
        },
        {
            patientId,
            metrics: { heartRate: 45, bloodPressure: 85, oxygenLevel: 92 } // Some alerts
        }
    ];

    const allResults = [];

    for (const scenario of testScenarios) {
        console.log(`\n🧪 Testing scenario:`, scenario.metrics);
        const results = await processPatientData(scenario);
        allResults.push(...results);
    }

    return allResults;
};

/**
 * Get alert statistics for a patient
 * @param {number} patientId - Patient ID
 * @returns {Promise<Object>} Alert statistics
 */
export const getPatientAlertStats = async (patientId) => {
    try {
        // This would typically query the health_alerts table
        // For now, return mock stats
        return {
            totalAlerts: 15,
            criticalAlerts: 3,
            highAlerts: 5,
            mediumAlerts: 7,
            resolvedAlerts: 12,
            unresolvedAlerts: 3
        };
    } catch (error) {
        console.error('Error getting alert stats:', error);
        throw error;
    }
};