import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import PatientReportDashboard from './PatientReportDashboard';
import PatientReportDetails from './PatientReportDetails';
import PatientReportForm from './PatientReportForm';
import { samplePatientReports } from '../data/patientReportsData';

/**
 * Patient Report Module Container
 * Manages views: Dashboard (list), Details (single report), and Form (add/edit)
 */
const PatientReport = () => {
    const navigate = useNavigate();
    const [view, setView] = useState('dashboard'); // 'dashboard', 'details', 'form'
    const [selectedReportId, setSelectedReportId] = useState(null);
    const [reports, setReports] = useState(samplePatientReports);
    const [notification, setNotification] = useState(null);

    const handleLogout = () => {
        sessionStorage.removeItem('user');
        navigate('/');
    };

    const showNotification = (message, type = 'success') => {
        setNotification({ message, type });
        setTimeout(() => setNotification(null), 3000);
    };

    const handleViewReport = (reportId) => {
        setSelectedReportId(reportId);
        setView('details');
    };

    const handleEditReport = (reportId) => {
        setSelectedReportId(reportId);
        setView('form');
    };

    const handleDeleteReport = (reportId) => {
        setReports(prev => prev.filter(report => report.id !== reportId));
        showNotification('Report deleted successfully', 'success');
        setView('dashboard');
    };

    const handleAddReport = () => {
        setSelectedReportId(null);
        setView('form');
    };

    const handleSaveReport = (formData) => {
        if (selectedReportId) {
            // Edit existing report
            setReports(prev => prev.map(report =>
                report.id === selectedReportId
                    ? { ...report, ...formData, id: report.id }
                    : report
            ));
            showNotification('Report updated successfully', 'success');
        } else {
            // Create new report
            const newReport = {
                id: `RPT-${String(reports.length + 1).padStart(3, '0')}`,
                patientId: `P-${String(reports.length + 1).padStart(5, '0')}`,
                ...formData,
            };
            setReports(prev => [newReport, ...prev]);
            showNotification('Report created successfully', 'success');
        }
        setView('dashboard');
    };

    const handleFormCancel = () => {
        setView('dashboard');
        setSelectedReportId(null);
    };

    const handleBackToList = () => {
        setView('dashboard');
        setSelectedReportId(null);
    };

    return (
        <div className="min-h-screen transition-colors duration-300" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
            <Navbar onLogout={handleLogout} />

            {/* Notification Toast */}
            {notification && (
                <div className={`fixed top-4 right-4 p-4 rounded-lg shadow-lg text-white z-50 ${notification.type === 'success' ? 'bg-green-600' : 'bg-red-600'
                    }`}>
                    {notification.message}
                </div>
            )}

            {/* Main Content */}
            <div className="w-full px-4 sm:px-6 lg:px-8">
                {view === 'dashboard' && (
                    <PatientReportDashboard
                        onViewReport={handleViewReport}
                        onEditReport={handleEditReport}
                        onDeleteReport={handleDeleteReport}
                        onAddReport={handleAddReport}
                    />
                )}

                {view === 'details' && (
                    <PatientReportDetails
                        reportId={selectedReportId}
                        onBack={handleBackToList}
                        onEdit={handleEditReport}
                        onDelete={handleDeleteReport}
                    />
                )}

                {view === 'form' && (
                    <PatientReportForm
                        reportId={selectedReportId}
                        onSave={handleSaveReport}
                        onCancel={handleFormCancel}
                    />
                )}
            </div>
        </div>
    );
};

export default PatientReport;
