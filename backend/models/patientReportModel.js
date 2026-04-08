// Patient Report Model
// Simple in-memory model for patient reports

class PatientReportModel {
    static reports = [
        {
            id: 1,
            report_name: 'Patient Report',
            created_at: new Date().toISOString(),
            file_path: './reports/report.pdf', // Path to the PDF file
            patient: {
                id: 'P-12345',
                name: 'John Doe',
                address: '123 Main Street, Springfield',
                dateOfBirth: '1986-07-12',
            },
            issues: ['High blood pressure', 'Elevated blood sugar'],
            vitals: {
                bp: '140/90 mmHg',
                sugar: '130 mg/dL',
            },
            doctor: {
                name: 'Dr. Jane Smith',
                consultationFee: '$150',
            },
            prescriptions: [
                { name: 'Lisinopril', dosage: '10mg', frequency: 'Once daily' },
                { name: 'Metformin', dosage: '500mg', frequency: 'Twice daily' },
            ],
        }
    ];

    static async getById(id) {
        const report = this.reports.find(r => r.id == id);
        return report || null;
    }

    static async checkAccess(reportId, userId, userRole) {
        // Simple access check: allow if user is patient or doctor
        // In real app, check if user owns the report or is authorized doctor
        return userRole === 'patient' || userRole === 'doctor';
    }
}

module.exports = PatientReportModel;