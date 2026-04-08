import React from 'react';

/**
 * Status Badge Component
 * Displays report status with color coding
 */
export const StatusBadge = ({ status }) => {
    const statusStyles = {
        'Completed': 'bg-green-100 text-green-800 border border-green-300',
        'Pending': 'bg-yellow-100 text-yellow-800 border border-yellow-300',
        'Critical': 'bg-red-100 text-red-800 border border-red-300',
    };

    return (
        <span className={`px-3 py-1 rounded-full text-sm font-semibold ${statusStyles[status] || 'bg-gray-100 text-gray-800'}`}>
            {status}
        </span>
    );
};

/**
 * Patient Info Card Component
 */
export const PatientInfoCard = ({ patient }) => {
    return (
        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-500">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Patient Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide">Name</p>
                    <p className="text-lg font-semibold text-gray-900">{patient.name}</p>
                </div>
                <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide">Patient ID</p>
                    <p className="text-lg font-semibold text-gray-900">{patient.patientId}</p>
                </div>
                <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide">Age / Gender</p>
                    <p className="text-lg font-semibold text-gray-900">{patient.age} years / {patient.gender}</p>
                </div>
                <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide">Blood Group</p>
                    <p className="text-lg font-semibold text-gray-900">{patient.bloodGroup}</p>
                </div>
                <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide">Email</p>
                    <p className="text-sm text-blue-600 hover:underline cursor-pointer">{patient.email}</p>
                </div>
                <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide">Phone</p>
                    <p className="text-sm font-medium text-gray-700">{patient.phone}</p>
                </div>
                <div className="md:col-span-2">
                    <p className="text-xs text-gray-500 uppercase tracking-wide">Address</p>
                    <p className="text-sm text-gray-700 mt-1">{patient.address}</p>
                </div>
            </div>
        </div>
    );
};

/**
 * Doctor Info Card Component
 */
export const DoctorInfoCard = ({ doctor, hospital, visitDate, nextVisitDate, fees }) => {
    return (
        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-500">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Doctor & Hospital Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide">Doctor Name</p>
                    <p className="text-lg font-semibold text-gray-900">{doctor}</p>
                </div>
                <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide">Hospital</p>
                    <p className="text-lg font-semibold text-gray-900">{hospital}</p>
                </div>
                <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide">Visit Date</p>
                    <p className="text-lg font-semibold text-gray-900">{new Date(visitDate).toLocaleDateString('en-IN')}</p>
                </div>
                <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide">Next Visit</p>
                    <p className="text-lg font-semibold text-gray-900">{new Date(nextVisitDate).toLocaleDateString('en-IN')}</p>
                </div>
                <div className="md:col-span-1">
                    <p className="text-xs text-gray-500 uppercase tracking-wide">Consultation Fee</p>
                    <p className="text-lg font-semibold text-green-600">₹{fees}</p>
                </div>
            </div>
        </div>
    );
};

/**
 * Diagnosis Card Component
 */
export const DiagnosisCard = ({ diagnosis, symptoms }) => {
    return (
        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-orange-500">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Diagnosis & Symptoms</h3>
            <div className="space-y-4">
                <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-2">Primary Diagnosis</p>
                    <p className="text-lg font-semibold text-red-700">{diagnosis}</p>
                </div>
                <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide mb-2">Presenting Symptoms</p>
                    <div className="flex flex-wrap gap-2">
                        {symptoms.map((symptom, idx) => (
                            <span key={idx} className="bg-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm border border-orange-300">
                                {symptom}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

/**
 * Test Results Card Component
 */
export const TestResultsCard = ({ tests, results }) => {
    return (
        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-cyan-500">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Laboratory Tests & Results</h3>
            <div className="overflow-x-auto">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="bg-cyan-50 border-b border-cyan-200">
                            <th className="px-4 py-3 text-left font-semibold text-gray-700">Test Name</th>
                            <th className="px-4 py-3 text-left font-semibold text-gray-700">Result</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tests.map((test, idx) => (
                            <tr key={idx} className="border-b border-gray-200 hover:bg-cyan-50">
                                <td className="px-4 py-3 text-gray-700">{test}</td>
                                <td className="px-4 py-3 font-medium text-gray-900">{results[test] || 'Pending'}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

/**
 * Prescription Card Component
 */
export const PrescriptionCard = ({ prescription }) => {
    return (
        <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Prescription</h3>
            <div className="space-y-3">
                {prescription.map((med, idx) => (
                    <div key={idx} className="bg-gradient-to-r from-green-50 to-emerald-50 p-4 rounded-lg border border-green-200">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                            <div>
                                <p className="text-xs text-gray-600 uppercase tracking-wide">Medicine</p>
                                <p className="font-bold text-gray-900">{med.name}</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-600 uppercase tracking-wide">Dosage</p>
                                <p className="font-semibold text-gray-900">{med.dosage}</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-600 uppercase tracking-wide">Frequency</p>
                                <p className="text-sm text-gray-700">{med.frequency}</p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-600 uppercase tracking-wide">Duration</p>
                                <p className="font-medium text-green-700">{med.duration}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

/**
 * Remarks Card Component
 */
export const RemarksCard = ({ remarks }) => {
    return (
        <div className="bg-blue-50 rounded-lg shadow-md p-6 border-l-4 border-blue-600">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Doctor's Remarks & Instructions</h3>
            <p className="text-gray-700 leading-relaxed whitespace-pre-line">{remarks}</p>
        </div>
    );
};

/**
 * Loading Skeleton Component
 */
export const ReportSkeleton = () => {
    return (
        <div className="space-y-6">
            {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-white rounded-lg shadow-md p-6 animate-pulse">
                    <div className="h-6 bg-gray-300 rounded w-1/3 mb-4"></div>
                    <div className="space-y-3">
                        <div className="h-4 bg-gray-200 rounded w-full"></div>
                        <div className="h-4 bg-gray-200 rounded w-5/6"></div>
                    </div>
                </div>
            ))}
        </div>
    );
};

/**
 * Empty State Component
 */
export const EmptyState = ({ message = 'No reports found' }) => {
    return (
        <div className="flex flex-col items-center justify-center py-12 px-4">
            <svg className="w-16 h-16 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <p className="text-gray-600 text-lg font-medium">{message}</p>
        </div>
    );
};
