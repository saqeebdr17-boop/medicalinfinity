-- Sample queries for the Alert Sensitivity Configuration System

-- Query 1: Fetch all unresolved critical alerts for a specific patient
SELECT
    ha.id,
    ha.patient_id,
    ha.alert_type,
    ha.severity,
    ha.triggering_data,
    ha.message,
    ha.created_at,
    p.first_name || ' ' || p.last_name as patient_name,
    d.first_name || ' ' || d.last_name as doctor_name
FROM health_alerts ha
JOIN patients p ON ha.patient_id = p.id
LEFT JOIN doctors d ON ha.resolved_by = d.id
WHERE ha.patient_id = $1
    AND ha.resolved = FALSE
    AND ha.severity = 'critical'
ORDER BY ha.created_at DESC;

-- Query 2: Get alert configurations for a patient
SELECT
    pac.id,
    pac.alert_type,
    pac.min_threshold,
    pac.max_threshold,
    pac.is_enabled,
    pac.created_at,
    pac.updated_at,
    d.first_name || ' ' || d.last_name as configured_by
FROM patient_alert_config pac
JOIN doctors d ON pac.doctor_id = d.id
WHERE pac.patient_id = $1
ORDER BY pac.alert_type;

-- Query 3: Count unresolved alerts by severity for dashboard
SELECT
    severity,
    COUNT(*) as alert_count
FROM health_alerts
WHERE patient_id = $1
    AND resolved = FALSE
GROUP BY severity
ORDER BY
    CASE severity
        WHEN 'critical' THEN 1
        WHEN 'high' THEN 2
        WHEN 'medium' THEN 3
        WHEN 'low' THEN 4
    END;

-- Query 4: Get recent alerts with threshold information
SELECT
    ha.id,
    ha.alert_type,
    ha.severity,
    ha.message,
    ha.created_at,
    pac.min_threshold,
    pac.max_threshold
FROM health_alerts ha
LEFT JOIN patient_alert_config pac ON ha.patient_id = pac.patient_id
    AND ha.alert_type = pac.alert_type
WHERE ha.patient_id = $1
    AND ha.resolved = FALSE
ORDER BY ha.created_at DESC
LIMIT 10;

-- Query 5: Alert statistics for a patient (last 30 days)
SELECT
    alert_type,
    severity,
    COUNT(*) as total_alerts,
    COUNT(CASE WHEN resolved = TRUE THEN 1 END) as resolved_alerts,
    AVG(EXTRACT(EPOCH FROM (resolved_at - created_at))/3600) as avg_resolution_hours
FROM health_alerts
WHERE patient_id = $1
    AND created_at >= CURRENT_TIMESTAMP - INTERVAL '30 days'
GROUP BY alert_type, severity
ORDER BY alert_type, severity;

-- Query 6: Find patients with most critical alerts (for monitoring)
SELECT
    p.id,
    p.first_name || ' ' || p.last_name as patient_name,
    COUNT(*) as critical_alert_count,
    MAX(ha.created_at) as last_alert_time
FROM patients p
JOIN health_alerts ha ON p.id = ha.patient_id
WHERE ha.severity = 'critical'
    AND ha.resolved = FALSE
    AND ha.created_at >= CURRENT_TIMESTAMP - INTERVAL '7 days'
GROUP BY p.id, p.first_name, p.last_name
HAVING COUNT(*) > 0
ORDER BY critical_alert_count DESC;

-- Query 7: Get alert configuration effectiveness
SELECT
    pac.alert_type,
    pac.min_threshold,
    pac.max_threshold,
    COUNT(ha.id) as alerts_triggered,
    AVG(CASE
        WHEN ha.triggering_data->>'value' IS NOT NULL
        THEN (ha.triggering_data->>'value')::FLOAT
        ELSE NULL
    END) as avg_trigger_value
FROM patient_alert_config pac
LEFT JOIN health_alerts ha ON pac.patient_id = ha.patient_id
    AND pac.alert_type = ha.alert_type
    AND ha.created_at >= pac.created_at
WHERE pac.patient_id = $1
    AND pac.is_enabled = TRUE
GROUP BY pac.alert_type, pac.min_threshold, pac.max_threshold
ORDER BY pac.alert_type;