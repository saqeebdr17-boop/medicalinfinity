// Mock alert data for development/testing
export default [
    {
        id: 101,
        patientId: 'p1',
        doctorId: 'd1',
        title: 'Routine Checkup Overdue',
        message: 'Patient John Doe has not scheduled a checkup in over 1 year.',
        alertType: 'normal',
        status: 'unread',
        createdAt: new Date(Date.now() - 2 * 60 * 60000).toISOString() // 2 hours ago
    },
    {
        id: 102,
        patientId: 'p2',
        doctorId: 'd3',
        title: 'Elevated Blood Pressure',
        message: 'Patient Mary Smith recorded a blood pressure of 180/120.',
        alertType: 'warning',
        status: 'unread',
        createdAt: new Date(Date.now() - 30 * 60000).toISOString() // 30 minutes ago
    },
    {
        id: 103,
        patientId: 'p4',
        doctorId: 'd2',
        title: 'Critical Heart Rate Spike',
        message: 'Patient Joe Bloggs had a heart rate of 190 bpm, immediate attention required.',
        alertType: 'critical',
        status: 'unread',
        createdAt: new Date().toISOString()
    }
];