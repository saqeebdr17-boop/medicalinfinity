// Frontend service for working with alerts
// Uses fetch to call the backend endpoints defined in backend/index.js

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';

/**
 * Create a new alert on the server
 * @param {Object} alertData - {patientId, doctorId, title, message, alertType}
 */
export async function createAlertNotification(alertData) {
    try {
        const response = await fetch(`${API_BASE}/alerts`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(alertData)
        });
        if (!response.ok) {
            throw new Error('Failed to create alert');
        }
        return await response.json();
    } catch (error) {
        console.error('createAlertNotification error', error);
        throw error;
    }
}

/**
 * Fetch all alerts for display
 */
export async function fetchAlerts() {
    try {
        const response = await fetch(`${API_BASE}/alerts`);
        if (!response.ok) throw new Error('Failed to load alerts');
        return await response.json();
    } catch (error) {
        console.error('fetchAlerts error', error);
        // Fallback to local mock data
        const mock = await import('../data/mockAlerts');
        return mock.default;
    }
}

/**
 * Mark a given alert as read on the server
 */
export async function markNotificationAsRead(id) {
    try {
        const response = await fetch(`${API_BASE}/alerts/${id}/read`, {
            method: 'PATCH'
        });
        if (!response.ok) throw new Error('Failed to mark as read');
        return await response.json();
    } catch (error) {
        console.error('markNotificationAsRead error', error);
        // nothing to return
        return null;
    }
}
