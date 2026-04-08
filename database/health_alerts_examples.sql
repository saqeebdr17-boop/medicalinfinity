-- Example INSERT queries for different health alert types
-- These demonstrate how to insert alerts into the health_alerts table

-- 1. High heart rate alert (critical severity)
INSERT INTO health_alerts (patient_id, alert_type, severity, triggering_data, message)
VALUES (
    123,  -- patient_id: references patients table
    'heart_rate_high',  -- alert_type: predefined category
    'critical',  -- severity: high urgency
    '{"heart_rate": 180, "threshold": 120, "unit": "bpm", "timestamp": "2026-03-09T14:30:00Z"}',  -- triggering_data: JSON with sensor data
    'Patient heart rate of 180 bpm exceeds critical threshold of 120 bpm. Immediate medical attention required.'  -- message: human-readable description
);

-- 2. Low oxygen level alert (high severity)
INSERT INTO health_alerts (patient_id, alert_type, severity, triggering_data, message)
VALUES (
    456,  -- patient_id
    'oxygen_low',  -- alert_type
    'high',  -- severity
    '{"oxygen_level": 85, "threshold": 90, "unit": "%", "timestamp": "2026-03-09T15:45:00Z"}',  -- triggering_data
    'Patient oxygen saturation at 85% is below safe threshold of 90%. Supplemental oxygen may be needed.'  -- message
);

-- 3. Fall detection alert (medium severity)
INSERT INTO health_alerts (patient_id, alert_type, severity, triggering_data, message)
VALUES (
    789,  -- patient_id
    'fall_detected',  -- alert_type
    'medium',  -- severity
    '{"acceleration": {"x": 2.5, "y": 1.8, "z": 9.2}, "impact_force": 8.5, "location": "living_room", "timestamp": "2026-03-09T16:20:00Z"}',  -- triggering_data
    'Fall detected in living room. Patient may require assistance. Check for injuries.'  -- message
);

-- Additional examples for variety

-- 4. Blood pressure high alert (high severity)
INSERT INTO health_alerts (patient_id, alert_type, severity, triggering_data, message)
VALUES (
    123,  -- same patient as first example
    'blood_pressure_high',
    'high',
    '{"systolic": 160, "diastolic": 100, "threshold_systolic": 140, "threshold_diastolic": 90, "unit": "mmHg"}',
    'Blood pressure reading of 160/100 mmHg exceeds safe limits. Monitor closely and consider medication adjustment.'
);

-- 5. Temperature abnormal alert (medium severity)
INSERT INTO health_alerts (patient_id, alert_type, severity, triggering_data, message)
VALUES (
    456,  -- same patient as second example
    'temperature_abnormal',
    'medium',
    '{"temperature": 102.5, "threshold_high": 100.4, "threshold_low": 95.0, "unit": "°F"}',
    'Body temperature of 102.5°F indicates possible fever. Monitor symptoms and consider antipyretic medication.'
);

-- Sample query to fetch all unresolved critical alerts for a specific patient
-- This query demonstrates how to retrieve urgent alerts that need immediate attention

-- Query: Get all unresolved critical alerts for patient_id = 123
SELECT
    id,
    alert_type,
    severity,
    triggering_data,
    message,
    created_at,
    resolved,
    resolved_at,
    resolved_by
FROM health_alerts
WHERE patient_id = 123
    AND resolved = FALSE
    AND severity = 'critical'
ORDER BY created_at DESC;

-- Alternative query: Get all unresolved alerts (any severity) for a patient, ordered by severity and creation time
SELECT
    id,
    alert_type,
    severity,
    message,
    created_at
FROM health_alerts
WHERE patient_id = 123
    AND resolved = FALSE
ORDER BY
    CASE severity
        WHEN 'critical' THEN 1
        WHEN 'high' THEN 2
        WHEN 'medium' THEN 3
        WHEN 'low' THEN 4
    END,
    created_at DESC;

-- Query to count unresolved alerts by severity for dashboard display
SELECT
    severity,
    COUNT(*) as alert_count
FROM health_alerts
WHERE patient_id = 123
    AND resolved = FALSE
GROUP BY severity
ORDER BY
    CASE severity
        WHEN 'critical' THEN 1
        WHEN 'high' THEN 2
        WHEN 'medium' THEN 3
        WHEN 'low' THEN 4
    END;