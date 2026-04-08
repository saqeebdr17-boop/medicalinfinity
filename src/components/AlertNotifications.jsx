import React, { useState, useEffect } from 'react';
import { fetchAlerts, markNotificationAsRead, createAlertNotification } from '../services/alertService';
import mockAlerts from '../data/mockAlerts';
import AlertItem from './AlertItem';

/**
 * AlertNotifications component - shows list of alert cards
 * Can be placed on any dashboard page
 */
export default function AlertNotifications() {
    const [alerts, setAlerts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [newAlert, setNewAlert] = useState({
        title: '',
        message: '',
        alertType: 'normal'
    });

    useEffect(() => {
        async function load() {
            try {
                const data = await fetchAlerts();
                // sort critical alerts first and then by date
                const sorted = data.slice().sort((a, b) => {
                    if (a.alertType === 'critical' && b.alertType !== 'critical') return -1;
                    if (b.alertType === 'critical' && a.alertType !== 'critical') return 1;
                    return new Date(b.createdAt) - new Date(a.createdAt);
                });
                setAlerts(sorted);
            } catch (err) {
                console.warn('Using mock alerts due to load error', err);
                setAlerts(mockAlerts);
            } finally {
                setLoading(false);
            }
        }
        load();
    }, []);

    const handleMarkAsRead = async (id) => {
        try {
            await markNotificationAsRead(id);
            setAlerts((prev) =>
                prev.map((a) => (a.id === id ? { ...a, status: 'read' } : a))
            );
        } catch (err) {
            console.error('mark as read failed', err);
        }
    };

    // helper to submit a new alert for testing
    const handleCreateAlert = async () => {
        if (!newAlert.title || !newAlert.message) return;
        try {
            const created = await createAlertNotification({
                ...newAlert,
                patientId: 'p-test',
                doctorId: 'd-test'
            });
            setAlerts(prev => [created, ...prev]);
            setNewAlert({ title: '', message: '', alertType: 'normal' });
        } catch (err) {
            console.error('failed to create alert', err);
            // fall back to local state if backend unreachable
            const local = {
                id: Date.now(),
                patientId: 'p-test',
                doctorId: 'd-test',
                ...newAlert,
                status: 'unread',
                createdAt: new Date().toISOString()
            };
            setAlerts(prev => [local, ...prev]);
            setNewAlert({ title: '', message: '', alertType: 'normal' });
        }
    };

    if (loading) return <p className="text-slate-400">Loading alerts...</p>;
    if (error) return <p className="text-red-400">{error}</p>;

    return (
        <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-4">Recent Alerts</h2>

            {/* quick create form for testing */}
            <div className="bg-slate-800 p-4 rounded-lg mb-6">
                <h3 className="text-lg text-white font-semibold mb-2">Create Test Alert</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                    <input
                        type="text"
                        placeholder="Title"
                        className="p-2 rounded bg-slate-700 text-white"
                        value={newAlert.title}
                        onChange={e => setNewAlert({ ...newAlert, title: e.target.value })}
                    />
                    <input
                        type="text"
                        placeholder="Message"
                        className="p-2 rounded bg-slate-700 text-white"
                        value={newAlert.message}
                        onChange={e => setNewAlert({ ...newAlert, message: e.target.value })}
                    />
                    <select
                        className="p-2 rounded bg-slate-700 text-white"
                        value={newAlert.alertType}
                        onChange={e => setNewAlert({ ...newAlert, alertType: e.target.value })}
                    >
                        <option value="normal">Normal</option>
                        <option value="warning">Warning</option>
                        <option value="critical">Critical</option>
                    </select>
                    <button
                        className="md:col-span-3 mt-2 bg-cyan-600 text-white px-4 py-2 rounded hover:bg-cyan-700"
                        onClick={handleCreateAlert}
                    >
                        Add Alert
                    </button>
                </div>
            </div>

            {alerts.length === 0 ? (
                <p className="text-slate-400">No alerts at the moment.</p>
            ) : (
                alerts.map((alert) => (
                    <AlertItem
                        key={alert.id}
                        alert={alert}
                        onMarkAsRead={handleMarkAsRead}
                    />
                ))
            )}
        </div>
    );
}
