-- Create ENUM type for alert severity levels
CREATE TYPE alert_severity AS ENUM ('low', 'medium', 'high', 'critical');

-- Create the health_alerts table to store health alert events
CREATE TABLE health_alerts (
    -- Primary key: unique identifier for each alert
    id SERIAL PRIMARY KEY,

    -- Foreign key: references the patients table to link alerts to specific patients
    patient_id INTEGER NOT NULL REFERENCES patients(id) ON DELETE CASCADE,

    -- Type of alert: predefined categories like 'heart_rate_high', 'oxygen_low', etc.
    alert_type VARCHAR(50) NOT NULL,

    -- Severity level: indicates the urgency of the alert
    severity alert_severity NOT NULL DEFAULT 'low',

    -- Data that triggered the alert: stored as JSON for flexibility (e.g., sensor readings)
    triggering_data JSONB,

    -- Human-readable description of the alert
    message TEXT NOT NULL,

    -- Timestamp when the alert was generated
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    -- Boolean flag: true if the alert has been resolved
    resolved BOOLEAN NOT NULL DEFAULT FALSE,

    -- Timestamp when the alert was resolved (nullable)
    resolved_at TIMESTAMPTZ,

    -- ID of the user or doctor who resolved the alert (nullable)
    resolved_by INTEGER
);

-- Create indexes for better query performance
-- Index on patient_id for quick lookups by patient
CREATE INDEX idx_health_alerts_patient_id ON health_alerts(patient_id);

-- Index on severity for filtering by alert urgency
CREATE INDEX idx_health_alerts_severity ON health_alerts(severity);

-- Index on created_at for time-based queries and sorting
CREATE INDEX idx_health_alerts_created_at ON health_alerts(created_at);

-- Optional: Composite index for common queries (e.g., unresolved alerts by patient)
CREATE INDEX idx_health_alerts_patient_resolved ON health_alerts(patient_id, resolved);

-- Comments for documentation
COMMENT ON TABLE health_alerts IS 'Stores health alert events generated when abnormal patient data is detected';
COMMENT ON COLUMN health_alerts.id IS 'Unique identifier for each health alert';
COMMENT ON COLUMN health_alerts.patient_id IS 'Foreign key referencing the patients table';
COMMENT ON COLUMN health_alerts.alert_type IS 'Type of alert (e.g., heart_rate_high, oxygen_low)';
COMMENT ON COLUMN health_alerts.severity IS 'Severity level of the alert (low, medium, high, critical)';
COMMENT ON COLUMN health_alerts.triggering_data IS 'JSON data that triggered the alert (e.g., sensor values)';
COMMENT ON COLUMN health_alerts.message IS 'Human-readable description of the alert';
COMMENT ON COLUMN health_alerts.created_at IS 'Timestamp when the alert was generated';
COMMENT ON COLUMN health_alerts.resolved IS 'Boolean flag indicating if the alert has been resolved';
COMMENT ON COLUMN health_alerts.resolved_at IS 'Timestamp when the alert was resolved';
COMMENT ON COLUMN health_alerts.resolved_by IS 'ID of the user or doctor who resolved the alert';