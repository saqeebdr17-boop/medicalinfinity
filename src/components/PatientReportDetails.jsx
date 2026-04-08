import React, { useState, useEffect } from 'react';
import { getReportById } from '../data/patientReportsData';
import {
    PatientInfoCard,
    DoctorInfoCard,
    DiagnosisCard,
    TestResultsCard,
    PrescriptionCard,
    RemarksCard,
    ReportSkeleton,
    EmptyState,
    StatusBadge,
} from './UI/PatientReportComponents';

const PatientReportDetails = ({ reportId, onBack, onEdit, onDelete }) => {
    const [report, setReport] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Simulate API call
    useEffect(() => {
        setLoading(true);
        const timer = setTimeout(() => {
            const data = getReportById(reportId);
            if (data) {
                setReport(data);
                setError(null);
            } else {
                setError('Report not found');
            }
            setLoading(false);
        }, 500);
        return () => clearTimeout(timer);
    }, [reportId]);

    if (loading) {
        return (
            <div className="p-4 md:p-6">
                <button
                    onClick={onBack}
                    className="mb-6 text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-2"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Back to Reports
                </button>
                <ReportSkeleton />
            </div>
        );
    }

    if (error || !report) {
        return (
            <div className="p-4 md:p-6">
                <button
                    onClick={onBack}
                    className="mb-6 text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-2"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    Back to Reports
                </button>
                <EmptyState message={error || 'Report not found'} />
            </div>
        );
    }

    const handleDownloadPDF = () => {
        // In production, this would call an API to generate and download PDF
        const reportContent = `
MEDICAL REPORT
====================
Report ID: ${report.id}
Patient: ${report.name}
Date: ${new Date(report.visitDate).toLocaleDateString('en-IN')}

PATIENT INFORMATION:
${report.name}, ${report.age} years, ${report.gender}
Blood Group: ${report.bloodGroup}
Contact: ${report.phone}
Address: ${report.address}

DIAGNOSIS:
${report.diagnosis}

SYMPTOMS:
${report.symptoms.join(', ')}

PRESCRIPTION:
${report.prescription.map(p => `- ${p.name} ${p.dosage} - ${p.frequency} for ${p.duration}`).join('\n')}

REMARKS:
${report.remarks}
    `;

        const element = document.createElement('a');
        element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(reportContent));
        element.setAttribute('download', `Report_${report.id}.txt`);
        element.style.display = 'none';
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
    };

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="p-4 md:p-6 space-y-6">
            {/* Header with Back Button */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-4">
                    <button
                        onClick={onBack}
                        className="text-gray-600 hover:text-gray-800 transition"
                        title="Back to reports"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">{report.name}</h1>
                        <p className="text-gray-600 text-sm mt-1">Report ID: {report.id}</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <StatusBadge status={report.reportStatus} />
                </div>
            </div>

            {/* Action Buttons */}
            <div className="bg-white rounded-lg shadow-md p-4 flex flex-wrap gap-2">
                <button
                    onClick={handlePrint}
                    className="bg-gray-600 hover:bg-gray-700 text-white px-4 py-2 rounded-lg font-semibold transition flex items-center gap-2"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4H9a2 2 0 00-2 2v2a2 2 0 002 2h10a2 2 0 002-2v-2a2 2 0 00-2-2h-2m-4-4V7" />
                    </svg>
                    Print
                </button>
                <button
                    onClick={handleDownloadPDF}
                    className="bg-cyan-600 hover:bg-cyan-700 text-white px-4 py-2 rounded-lg font-semibold transition flex items-center gap-2"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                    Download
                </button>
                <button
                    onClick={() => onEdit(report.id)}
                    className="bg-amber-600 hover:bg-amber-700 text-white px-4 py-2 rounded-lg font-semibold transition flex items-center gap-2"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                    Edit
                </button>
                <button
                    onClick={() => {
                        if (window.confirm('Are you sure you want to delete this report?')) {
                            onDelete(report.id);
                        }
                    }}
                    className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold transition flex items-center gap-2"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                    Delete
                </button>
            </div>

            {/* Report Content - Organized by Sections */}
            <div className="grid grid-cols-1 gap-6">
                {/* Patient and Doctor Info - Side by side */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <PatientInfoCard patient={report} />
                    <DoctorInfoCard
                        doctor={report.doctorName}
                        hospital={report.hospitalName}
                        visitDate={report.visitDate}
                        nextVisitDate={report.nextVisitDate}
                        fees={report.fees}
                    />
                </div>

                {/* Diagnosis and Symptoms */}
                <DiagnosisCard diagnosis={report.diagnosis} symptoms={report.symptoms} />

                {/* Test Results */}
                <TestResultsCard tests={report.testsConducted} results={report.testResults} />

                {/* Prescription */}
                <PrescriptionCard prescription={report.prescription} />

                {/* Remarks */}
                <RemarksCard remarks={report.remarks} />

                {/* Additional Info */}
                <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-indigo-500">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">Additional Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <p className="text-xs text-gray-500 uppercase tracking-wide">Report Generated</p>
                            <p className="text-lg font-semibold text-gray-900">{new Date(report.visitDate).toLocaleDateString('en-IN')}</p>
                        </div>
                        <div>
                            <p className="text-xs text-gray-500 uppercase tracking-wide">Hospital</p>
                            <p className="text-lg font-semibold text-gray-900">{report.hospitalName}</p>
                        </div>
                        <div>
                            <p className="text-xs text-gray-500 uppercase tracking-wide">Report Status</p>
                            <div className="mt-1">
                                <StatusBadge status={report.reportStatus} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <div className="text-center py-6 text-gray-600 text-sm border-t border-gray-200">
                <p>This is a confidential medical document. Handle with care.</p>
            </div>
        </div>
    );
};

export default PatientReportDetails;
