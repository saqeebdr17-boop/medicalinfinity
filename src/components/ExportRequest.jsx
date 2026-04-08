import React, { useState, useEffect } from 'react';

// Mock API functions (replace with real API calls when backend is available)
const mockRequestExport = async () => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    // Simulate success (in real app, this would return request ID or something)
    return { success: true };
};

const mockGetExportStatus = async () => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    // Simulate status progression: idle -> pending -> completed
    const statuses = ['idle', 'pending', 'completed', 'failed'];
    const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
    return {
        status: randomStatus,
        downloadUrl: randomStatus === 'completed' ? 'https://example.com/download/data.zip' : null
    };
};

const ExportRequest = () => {
    const [status, setStatus] = useState('idle');
    const [downloadUrl, setDownloadUrl] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [history, setHistory] = useState([
        { date: '2024-03-10', status: 'completed', downloadUrl: 'https://example.com/download/old-data.zip' },
        { date: '2024-02-15', status: 'failed', downloadUrl: null },
    ]);

    // Polling effect
    useEffect(() => {
        let interval;
        if (status === 'pending') {
            interval = setInterval(async () => {
                try {
                    const response = await mockGetExportStatus();
                    setStatus(response.status);
                    setDownloadUrl(response.downloadUrl);
                    if (response.status !== 'pending') {
                        // Add to history when status changes from pending
                        setHistory(prev => [{
                            date: new Date().toISOString().split('T')[0],
                            status: response.status,
                            downloadUrl: response.downloadUrl
                        }, ...prev]);
                    }
                } catch (err) {
                    setError('Failed to check export status');
                    setStatus('failed');
                }
            }, 5000); // Poll every 5 seconds
        }
        return () => clearInterval(interval);
    }, [status]);

    const handleRequestExport = async () => {
        setLoading(true);
        setError(null);
        try {
            await mockRequestExport();
            setStatus('pending');
        } catch (err) {
            setError('Failed to request data export');
        } finally {
            setLoading(false);
        }
    };

    const getStatusBadge = (status) => {
        const badges = {
            idle: 'bg-gray-100 text-gray-800',
            pending: 'bg-yellow-100 text-yellow-800',
            completed: 'bg-green-100 text-green-800',
            failed: 'bg-red-100 text-red-800'
        };
        return badges[status] || badges.idle;
    };

    const getStatusText = (status) => {
        const texts = {
            idle: 'Ready to Request',
            pending: 'Processing your request...',
            completed: 'Ready for Download',
            failed: 'Request Failed'
        };
        return texts[status] || texts.idle;
    };

    return (
        <div className="bg-slate-800 rounded-lg border border-slate-700 p-6 hover:border-cyan-500/50 hover:shadow-glow transition duration-300">
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-white">Data Export Request</h3>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusBadge(status)}`}>
                    {getStatusText(status)}
                </span>
            </div>

            <p className="text-slate-400 mb-6">
                Request a complete export of your medical data. This may take a few minutes to process.
            </p>

            {error && (
                <div className="bg-red-900/30 border border-red-500/30 rounded-lg p-4 mb-4">
                    <p className="text-red-400 text-sm">{error}</p>
                </div>
            )}

            <div className="flex items-center space-x-4 mb-6">
                {status === 'idle' && (
                    <button
                        onClick={handleRequestExport}
                        disabled={loading}
                        className="bg-cyan-600 hover:bg-cyan-700 disabled:bg-cyan-800 disabled:cursor-not-allowed text-white px-6 py-2 rounded-lg font-medium transition duration-200 flex items-center space-x-2"
                    >
                        {loading && (
                            <svg className="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                        )}
                        <span>{loading ? 'Requesting...' : 'Request Data Export'}</span>
                    </button>
                )}

                {status === 'pending' && (
                    <div className="flex items-center space-x-2 text-yellow-400">
                        <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        <span>Processing your request...</span>
                    </div>
                )}

                {status === 'completed' && downloadUrl && (
                    <a
                        href={downloadUrl}
                        download
                        className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition duration-200"
                    >
                        Download Data
                    </a>
                )}

                {status === 'failed' && (
                    <button
                        onClick={handleRequestExport}
                        className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-medium transition duration-200"
                    >
                        Retry Request
                    </button>
                )}
            </div>

            {/* Export History */}
            <div>
                <h4 className="text-lg font-medium text-white mb-4">Export History</h4>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-slate-400">
                        <thead className="text-xs uppercase bg-slate-700 text-slate-300">
                            <tr>
                                <th className="px-4 py-3">Date</th>
                                <th className="px-4 py-3">Status</th>
                                <th className="px-4 py-3">Download</th>
                            </tr>
                        </thead>
                        <tbody>
                            {history.map((item, index) => (
                                <tr key={index} className="border-b border-slate-700">
                                    <td className="px-4 py-3 text-white">{item.date}</td>
                                    <td className="px-4 py-3">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadge(item.status)}`}>
                                            {getStatusText(item.status)}
                                        </span>
                                    </td>
                                    <td className="px-4 py-3">
                                        {item.downloadUrl ? (
                                            <a
                                                href={item.downloadUrl}
                                                download
                                                className="text-cyan-400 hover:text-cyan-300 underline"
                                            >
                                                Download
                                            </a>
                                        ) : (
                                            <span className="text-slate-500">-</span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ExportRequest;