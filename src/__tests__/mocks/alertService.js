jest.mock('../services/alertService', () => ({
    fetchAlerts: jest.fn(() => Promise.resolve([])),
    markNotificationAsRead: jest.fn(() => Promise.resolve()),
    createAlertNotification: jest.fn(() => Promise.resolve())
}));