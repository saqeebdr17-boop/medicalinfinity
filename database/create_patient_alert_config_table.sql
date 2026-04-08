-- Create the patient_alert_config table for storing alert threshold configurations
CREATE TABLE patient_alert_config (
    -- Primary key: unique identifier for each configuration
    id SERIAL PRIMARY KEY,

    -- Foreign key: references the patients table
    patient_id INTEGER NOT NULL REFERENCES patients(id) ON DELETE CASCADE,

    -- Foreign key: references the doctors table (who configured the alert)
    doctor_id INTEGER NOT NULL REFERENCES doctors(id) ON DELETE CASCADE,

    -- Type of alert/metric being monitored
    alert_type VARCHAR(50) NOT NULL,

    -- Minimum threshold value for the metric
    min_threshold FLOAT,

    -- Maximum threshold value for the metric
    max_threshold FLOAT,

    -- Whether this alert configuration is active
    is_enabled BOOLEAN NOT NULL DEFAULT TRUE,

    -- Timestamp when the configuration was created
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    -- Timestamp when the configuration was last updated
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,

    -- Ensure unique combination of patient and alert type
    UNIQUE(patient_id, alert_type)
);

-- Create indexes for better query performance
-- Index on patient_id for quick lookups by patient
CREATE INDEX idx_patient_alert_config_patient_id ON patient_alert_config(patient_id);

-- Index on alert_type for filtering by metric type
CREATE INDEX idx_patient_alert_config_alert_type ON patient_alert_config(alert_type);

-- Composite index for common queries (patient + alert type)
CREATE INDEX idx_patient_alert_config_patient_alert_type ON patient_alert_config(patient_id, alert_type);

-- Comments for documentation
COMMENT ON TABLE patient_alert_config IS 'Stores alert threshold configurations for patient health monitoring';
COMMENT ON COLUMN patient_alert_config.id IS 'Unique identifier for each alert configuration';
COMMENT ON COLUMN patient_alert_config.patient_id IS 'Foreign key referencing the patients table';
COMMENT ON COLUMN patient_alert_config.doctor_id IS 'Foreign key referencing the doctors table (configurator)';
COMMENT ON COLUMN patient_alert_config.alert_type IS 'Type of metric being monitored (e.g., heart_rate, blood_pressure)';
COMMENT ON COLUMN patient_alert_config.min_threshold IS 'Minimum threshold value for triggering alerts';
COMMENT ON COLUMN patient_alert_config.max_threshold IS 'Maximum threshold value for triggering alerts';
COMMENT ON COLUMN patient_alert_config.is_enabled IS 'Whether this alert configuration is active';
COMMENT ON COLUMN patient_alert_config.created_at IS 'Timestamp when the configuration was created';
COMMENT ON COLUMN patient_alert_config.updated_at IS 'Timestamp when the configuration was last updated';

-- Function to automatically update the updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Trigger to call the function on UPDATE
CREATE TRIGGER update_patient_alert_config_updated_at
    BEFORE UPDATE ON patient_alert_config
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();