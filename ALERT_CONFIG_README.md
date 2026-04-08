# Alert Sensitivity Configuration System

A comprehensive healthcare monitoring system that allows doctors to configure personalized alert thresholds for patients and automatically trigger alerts when health metrics exceed defined limits.

## 🏗️ Architecture Overview

### Database Layer
- **PostgreSQL** database with tables for patients, doctors, and alert configurations
- **health_alerts** table stores triggered alerts
- **patient_alert_config** table stores threshold configurations

### Backend Layer (Node.js + Express)
- RESTful API endpoints for alert configuration management
- Automatic alert triggering logic
- Email notifications for critical alerts

### Frontend Layer (React)
- Patient alert configuration interface
- Real-time alert display
- Dashboard integration

## 📊 Database Schema

### patient_alert_config Table
```sql
CREATE TABLE patient_alert_config (
    id SERIAL PRIMARY KEY,
    patient_id INTEGER NOT NULL REFERENCES patients(id),
    doctor_id INTEGER NOT NULL REFERENCES doctors(id),
    alert_type VARCHAR(50) NOT NULL,
    min_threshold FLOAT,
    max_threshold FLOAT,
    is_enabled BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(patient_id, alert_type)
);
```

### health_alerts Table
```sql
CREATE TABLE health_alerts (
    id SERIAL PRIMARY KEY,
    patient_id INTEGER NOT NULL REFERENCES patients(id),
    alert_type VARCHAR(50) NOT NULL,
    severity alert_severity NOT NULL,
    triggering_data JSONB,
    message TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    resolved BOOLEAN NOT NULL DEFAULT FALSE,
    resolved_at TIMESTAMPTZ,
    resolved_by INTEGER
);
```

## 🚀 API Endpoints

### Alert Configuration
- `GET /api/patient-alert-config/:patientId` - Get configurations for patient
- `POST /api/patient-alert-config` - Create/update configuration
- `PUT /api/patient-alert-config/:id` - Update specific configuration
- `DELETE /api/patient-alert-config/:id` - Delete configuration

### Alert Management
- `GET /api/alerts` - Get all alerts
- `POST /api/alerts` - Create new alert
- `PATCH /api/alerts/:id/read` - Mark alert as read

## 🔧 Setup Instructions

### 1. Database Setup
```bash
# Create database
createdb healthcare_db

# Run schema files
psql -d healthcare_db -f database/create_health_alerts_table.sql
psql -d healthcare_db -f database/create_patient_alert_config_table.sql
```

### 2. Backend Setup
```bash
cd backend
npm install express nodemailer pg
npm run server
```

### 3. Frontend Setup
```bash
npm install
npm run dev
```

## 📱 Usage Examples

### Configure Alert Thresholds
```javascript
// Doctor configures heart rate alerts for patient
const config = {
  patientId: 123,
  doctorId: 456,
  alertType: 'heart_rate',
  minThreshold: 60,
  maxThreshold: 120,
  isEnabled: true
};

await saveAlertConfig(config);
```

### Automatic Alert Triggering
```javascript
// When patient data is received
const patientData = {
  patientId: 123,
  metrics: {
    heartRate: 150, // Exceeds max threshold
    bloodPressure: 140,
    oxygenLevel: 96
  }
};

const triggeredAlerts = await processPatientData(patientData);
// Creates alert: "Heart rate of 150 bpm exceeds threshold of 120 bpm"
```

## 🎯 Key Features

### ✅ Threshold Configuration
- Min/Max thresholds for heart rate, blood pressure, oxygen level
- Enable/disable alerts per metric
- Doctor-specific configurations

### ✅ Automatic Alert Generation
- Real-time monitoring of patient data
- Severity-based alert classification (low, medium, high, critical)
- JSON storage of triggering data

### ✅ Email Notifications
- Critical alerts sent immediately via email
- Configurable SMTP settings
- Patient and doctor notification

### ✅ Dashboard Integration
- React component for threshold configuration
- Alert display in patient dashboards
- Mark alerts as read/resolved

## 🔐 Security Considerations

- Authentication required for configuration changes
- Doctor can only configure their patients' alerts
- Input validation on all API endpoints
- SQL injection prevention with parameterized queries

## 📈 Monitoring & Analytics

- Alert statistics per patient
- Resolution tracking
- Threshold effectiveness analysis
- Historical alert patterns

## 🧪 Testing

### Unit Tests
```bash
npm test
```

### API Testing
```bash
# Test alert configuration
curl -X POST http://localhost:3001/api/patient-alert-config \
  -H "Content-Type: application/json" \
  -d '{"patientId": 123, "doctorId": 456, "alertType": "heart_rate", "minThreshold": 60, "maxThreshold": 120}'
```

### Frontend Testing
- Configure thresholds via PatientAlertConfig component
- Simulate patient data to trigger alerts
- Verify email notifications

## 🚀 Production Deployment

1. Configure environment variables:
   ```env
   DB_HOST=your-db-host
   DB_NAME=healthcare_db
   SMTP_HOST=smtp.gmail.com
   SMTP_USER=your-email@gmail.com
   SMTP_PASS=your-app-password
   ```

2. Set up database indexes for performance
3. Configure monitoring and alerting
4. Set up backup procedures

## 📚 Documentation

- [Database Schema](./database/)
- [API Documentation](./backend/routes/)
- [Frontend Components](./src/components/)
- [Alert Examples](./database/health_alerts_examples.sql)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Add tests for new functionality
4. Submit a pull request

## 📄 License

This project is licensed under the MIT License.