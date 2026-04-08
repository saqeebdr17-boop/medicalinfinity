import React, { useState, useMemo, useEffect } from 'react';
import { samplePatientReports } from '../data/patientReportsData';
import { StatusBadge, EmptyState } from './UI/PatientReportComponents';

const PatientReportDashboard = ({ onViewReport, onEditReport, onDeleteReport, onAddReport }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [filterStatus, setFilterStatus] = useState('All');
    const [sortBy, setSortBy] = useState('date');
    const [loading, setLoading] = useState(false);
    const [reports, setReports] = useState([]);

    // Simulate API loading
    useEffect(() => {
        setLoading(true);
        const timer = setTimeout(() => {
            setReports(samplePatientReports);
            setLoading(false);
        }, 500);
        return () => clearTimeout(timer);
    }, []);

    // Filter and search logic
    const filteredReports = useMemo(() => {
        let result = reports;

        // Filter by status
        if (filterStatus !== 'All') {
            result = result.filter(report => report.reportStatus === filterStatus);
        }

        // Search by name or report ID
        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase();
            result = result.filter(report =>
                report.name.toLowerCase().includes(query) ||
                report.id.toLowerCase().includes(query)
            );
        }

        // Sort
        if (sortBy === 'date') {
            result.sort((a, b) => new Date(b.visitDate) - new Date(a.visitDate));
        } else if (sortBy === 'name') {
            result.sort((a, b) => a.name.localeCompare(b.name));
        } else if (sortBy === 'status') {
            const statusOrder = { 'Critical': 0, 'Pending': 1, 'Completed': 2 };
            result.sort((a, b) => statusOrder[a.reportStatus] - statusOrder[b.reportStatus]);
        }

        return result;
    }, [reports, searchQuery, filterStatus, sortBy]);

    const getStatusColor = (status) => {
        switch (status) {
            case 'Completed':
                return 'text-green-600';
            case 'Pending':
                return 'text-yellow-600';
            case 'Critical':
                return 'text-red-600';
            default:
                return 'text-gray-600';
        }
    };

    return (
        <div className="space-y-6 p-4 md:p-6">
            {/* Header Section */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-white">Patient Reports</h1>
                    <p className="text-slate-400 mt-1 text-sm sm:text-base">Manage and view patient medical reports</p>
                </div>
                <button
                    onClick={onAddReport}
                    className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 sm:py-2 px-6 rounded-lg transition duration-200 flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    aria-label="Add new patient report"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    New Report
                </button>
            </div>

            {/* Controls Section */}
            <div className="rounded-lg shadow-md p-4 space-y-4" style={{ backgroundColor: '#1a2638' }}>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Search Bar */}
                    <div className="relative md:col-span-1">
                        <input
                            type="text"
                            placeholder="Search by name or report ID..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full px-4 py-3 sm:py-4 border rounded-lg outline-none transition focus:ring-2 focus:ring-blue-500"
                            style={{ backgroundColor: '#0f172a', borderColor: '#475569', color: '#e2e8f0' }}
                            aria-label="Search patient reports"
                        />
                        <svg className="absolute right-3 top-3 sm:top-4 w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>

                    {/* Filter by Status */}
                    <div>
                        <select
                            value={filterStatus}
                            onChange={(e) => setFilterStatus(e.target.value)}
                            className="w-full px-4 py-3 sm:py-4 border rounded-lg outline-none transition focus:ring-2 focus:ring-blue-500"
                            style={{ backgroundColor: '#0f172a', borderColor: '#475569', color: '#e2e8f0' }}
                            aria-label="Filter reports by status"
                        >
                            <option value="All">All Status</option>
                            <option value="Completed">Completed</option>
                            <option value="Pending">Pending</option>
                            <option value="Critical">Critical</option>
                        </select>
                    </div>

                    {/* Sort By */}
                    <div>
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="w-full px-4 py-3 sm:py-4 border rounded-lg outline-none transition focus:ring-2 focus:ring-blue-500"
                            style={{ backgroundColor: '#0f172a', borderColor: '#475569', color: '#e2e8f0' }}
                            aria-label="Sort reports"
                        >
                            <option value="date">Sort by Date (Newest)</option>
                            <option value="name">Sort by Name</option>
                            <option value="status">Sort by Status</option>
                        </select>
                    </div>
                </div>

                {/* Results Count */}
                <div className="text-sm text-slate-400">
                    Showing <span className="font-semibold text-slate-200">{filteredReports.length}</span> report{filteredReports.length !== 1 ? 's' : ''}
                </div>
            </div>

            {/* Reports Table */}
            {loading ? (
                <div className="rounded-lg shadow-md p-8" style={{ backgroundColor: '#1a2638' }}>
                    <div className="space-y-4">
                        {[1, 2, 3, 4, 5].map((i) => (
                            <div key={i} className="h-16 bg-slate-700/30 rounded animate-pulse"></div>
                        ))}
                    </div>
                </div>
            ) : filteredReports.length > 0 ? (
                <div className="rounded-lg shadow-md overflow-hidden" style={{ backgroundColor: '#1a2638' }}>
                    <div className="overflow-x-auto">
                        <table className="w-full text-xs sm:text-sm">
                            <thead className="border-b" style={{ backgroundColor: '#0f172a', borderColor: '#334155' }}>
                                <tr>
                                    <th className="px-3 sm:px-6 py-4 text-left font-semibold text-slate-200">Patient Name</th>
                                    <th className="px-3 sm:px-6 py-4 text-left font-semibold text-slate-200 hidden sm:table-cell">Age</th>
                                    <th className="px-3 sm:px-6 py-4 text-left font-semibold text-slate-200 hidden md:table-cell">Doctor</th>
                                    <th className="px-3 sm:px-6 py-4 text-left font-semibold text-slate-200 hidden lg:table-cell">Diagnosis</th>
                                    <th className="px-3 sm:px-6 py-4 text-left font-semibold text-slate-200">Status</th>
                                    <th className="px-3 sm:px-6 py-4 text-left font-semibold text-slate-200 hidden sm:table-cell">Visit Date</th>
                                    <th className="px-3 sm:px-6 py-4 text-center font-semibold text-slate-200">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredReports.map((report) => (
                                    <tr key={report.id} className="border-b transition focus-within:bg-slate-700/50" style={{ backgroundColor: '#1a2638', borderColor: '#334155' }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#233543'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#1a2638'}>
                                        <td className="px-3 sm:px-6 py-4">
                                            <div className="font-semibold text-slate-100 text-xs sm:text-base">{report.name}</div>
                                            <div className="text-xs text-slate-500 sm:hidden">{report.id}</div>
                                        </td>
                                        <td className="px-3 sm:px-6 py-4 text-slate-300 hidden sm:table-cell text-xs sm:text-base">{report.age} years</td>
                                        <td className="px-3 sm:px-6 py-4 text-slate-300 hidden md:table-cell text-xs sm:text-base">{report.doctorName}</td>
                                        <td className="px-3 sm:px-6 py-4 text-slate-300 hidden lg:table-cell text-xs sm:text-base">
                                            <span className="truncate block max-w-xs" title={report.diagnosis}>{report.diagnosis}</span>
                                        </td>
                                        <td className="px-3 sm:px-6 py-4">
                                            <StatusBadge status={report.reportStatus} />
                                        </td>
                                        <td className="px-3 sm:px-6 py-4 text-slate-300 hidden sm:table-cell text-xs sm:text-base">
                                            {new Date(report.visitDate).toLocaleDateString('en-IN')}
                                        </td>
                                        <td className="px-3 sm:px-6 py-4 text-center">
                                            <div className="flex items-center justify-center gap-1 sm:gap-2 flex-wrap">
                                                <button
                                                    onClick={() => onViewReport(report.id)}
                                                    className="bg-blue-500 hover:bg-blue-600 text-white px-2 sm:px-3 py-2 sm:py-1 rounded text-xs font-medium transition focus:outline-none focus:ring-2 focus:ring-blue-500"
                                                    aria-label={`View report for ${report.name}`}
                                                >
                                                    View
                                                </button>
                                                <button
                                                    onClick={() => onEditReport(report.id)}
                                                    className="bg-amber-500 hover:bg-amber-600 text-white px-2 sm:px-3 py-2 sm:py-1 rounded text-xs font-medium transition focus:outline-none focus:ring-2 focus:ring-amber-500"
                                                    aria-label={`Edit report for ${report.name}`}
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() => {
                                                        if (window.confirm('Are you sure you want to delete this report?')) {
                                                            onDeleteReport(report.id);
                                                        }
                                                    }}
                                                    className="bg-red-500 hover:bg-red-600 text-white px-2 sm:px-3 py-2 sm:py-1 rounded text-xs font-medium transition focus:outline-none focus:ring-2 focus:ring-red-500"
                                                    aria-label={`Delete report for ${report.name}`}
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            ) : (
                <EmptyState message="No reports found matching your search criteria." />
            )}
        </div>
    );
};

export default PatientReportDashboard;
