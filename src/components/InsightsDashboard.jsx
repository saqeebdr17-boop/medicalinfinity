import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import InsightCard from './InsightCard';
import Navbar from './Navbar';

/**
 * Insights Dashboard Component
 * Displays a collection of actionable insights as dismissible cards with priority levels
 * and optional progress tracking.
 * 
 * Features:
 * - Multiple insight cards with titles, descriptions, and priority levels
 * - Dismissible cards with close button
 * - "Mark as Started" button for tracking progress on actionable insights
 * - Responsive grid layout
 * - Empty state message when all insights are dismissed
 */

// Mock data - insights for the system
const defaultInsights = {
    admin: [
        {
            id: 1,
            title: '🚀 Optimize Database Performance',
            description: 'Database queries are running slower than expected. Consider adding indexes to patient lookup tables and archiving old records.',
            priority: 'high',
            started: false,
        },
        {
            id: 2,
            title: '👥 User Roles Review',
            description: 'Review and update user role assignments. Several staff members may have outdated permissions.',
            priority: 'medium',
            started: false,
        },
        {
            id: 3,
            title: '📊 Generate System Report',
            description: 'Create a comprehensive monthly report of system usage, user activity, and performance metrics.',
            priority: 'medium',
            started: false,
        },
        {
            id: 4,
            title: '🔐 Security Audit',
            description: 'Conduct a security audit to ensure all endpoints are properly protected and data encryption is enabled.',
            priority: 'high',
            started: false,
        },
        {
            id: 5,
            title: '📱 Improve Mobile Experience',
            description: 'Test the application on mobile devices and identify UI/UX improvements for smaller screens.',
            priority: 'low',
            started: false,
        },
    ],
    doctor: [
        {
            id: 1,
            title: '📋 Review Patient Records',
            description: 'Review and update patient medical histories from last month. Ensure all diagnoses are current.',
            priority: 'high',
            started: false,
        },
        {
            id: 2,
            title: '💊 Prescription Follow-up',
            description: 'Follow up with 5 patients on their medication effectiveness. Check for side effects and adjustments needed.',
            priority: 'medium',
            started: false,
        },
        {
            id: 3,
            title: '📞 Confirm Appointments',
            description: 'Send appointment reminders and confirmations to patients for the next week.',
            priority: 'low',
            started: false,
        },
        {
            id: 4,
            title: '🏥 Update Treatment Plans',
            description: 'Review treatment plans for chronic patients and make necessary adjustments based on recent test results.',
            priority: 'high',
            started: false,
        },
    ],
    staff: [
        {
            id: 1,
            title: '📝 Process New Registrations',
            description: 'Process 12 pending patient registrations and verify their information.',
            priority: 'high',
            started: false,
        },
        {
            id: 2,
            title: '📞 Appointment Scheduling',
            description: 'Schedule appointments for 8 patients waiting in the queue. Call preferred time slots.',
            priority: 'high',
            started: false,
        },
        {
            id: 3,
            title: '📑 Organize Medical Records',
            description: 'Organize and file medical records from this week. Ensure all documents are properly labeled.',
            priority: 'medium',
            started: false,
        },
        {
            id: 4,
            title: '📧 Send Patient Updates',
            description: 'Send lab result notifications and appointment confirmations to waiting patients.',
            priority: 'medium',
            started: false,
        },
    ],
    patient: [
        {
            id: 1,
            title: '💉 Schedule Vaccination Appointment',
            description: 'Book your annual flu vaccination appointment. Contact your doctor or visit the appointment booking page.',
            priority: 'medium',
            started: false,
        },
        {
            id: 2,
            title: '📋 Update Medical History',
            description: 'Update your medical history in the system if there have been any changes to allergies or current medications.',
            priority: 'low',
            started: false,
        },
        {
            id: 3,
            title: '🧪 Lab Results Available',
            description: 'Your recent lab results are now available. Please review them and contact your doctor if you have questions.',
            priority: 'medium',
            started: false,
        },
        {
            id: 4,
            title: '📅 Upcoming Appointment Reminder',
            description: 'You have an appointment scheduled for tomorrow at 2:00 PM. Please bring your insurance card and ID.',
            priority: 'high',
            started: false,
        },
    ],
};

export default function InsightsWidget({ role = 'admin', maxCards = 4 }) {
    const navigate = useNavigate();
    const insightsData = defaultInsights[role] || defaultInsights.admin;
    const [insights, setInsights] = useState(insightsData.slice(0, maxCards));

    const dismissInsight = (id) => {
        setInsights((prev) => prev.filter((item) => item.id !== id));
    };

    const startInsight = (id) => {
        setInsights((prev) =>
            prev.map((item) =>
                item.id === id ? { ...item, started: true } : item
            )
        );
    };

    const handleLogout = () => {
        sessionStorage.removeItem('user');
        navigate('/');
    };

    return (
        <div className="w-full min-h-screen transition-colors duration-300" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
            <Navbar onLogout={handleLogout} />
            <main className="w-full px-4 sm:px-6 lg:px-8 py-8" role="main">
                <div className="w-full">
                    {/* Section Header */}
                    <div className="flex items-center gap-3 mb-6">
                        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600">
                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-white">Key Insights</h2>
                            <p className="text-slate-400 text-sm">{insights.length} action item{insights.length !== 1 ? 's' : ''} available</p>
                        </div>
                    </div>

                    {/* Insights Grid */}
                    {insights.length === 0 ? (
                        <div className="text-center py-12 bg-gradient-to-br from-slate-800/50 to-slate-700/50 rounded-lg border border-slate-600/30">
                            <svg className="w-12 h-12 text-slate-500 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <p className="text-slate-400">All insights have been handled! 🎉</p>
                            <p className="text-slate-500 text-sm mt-1">New insights will appear here when updates are available.</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                            {insights.map((insight) => (
                                <InsightCard
                                    key={insight.id}
                                    insight={insight}
                                    onDismiss={dismissInsight}
                                    onStart={startInsight}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
}
