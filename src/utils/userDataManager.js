/**
 * User Data Manager Utilities
 * Handles user data operations including clearing, saving, and retrieving user information
 */

/**
 * Get user login information
 * @returns {Object|null} User login info with name and email, or null
 */
export const getUserLoginInfo = () => {
    try {
        const userName = sessionStorage.getItem('userName');
        const userEmail = sessionStorage.getItem('userEmail');

        if (userName || userEmail) {
            return {
                name: userName || '',
                email: userEmail || ''
            };
        }
        return null;
    } catch (error) {
        console.error('Error retrieving user login info:', error);
        return null;
    }
};

/**
 * Save user login information
 * @param {string} name - User's full name
 * @param {string} email - User's email address
 */
export const saveUserLoginInfo = (name, email) => {
    try {
        sessionStorage.setItem('userName', name);
        sessionStorage.setItem('userEmail', email);
        return true;
    } catch (error) {
        console.error('Error saving user login info:', error);
        return false;
    }
};
export const clearUserData = () => {
    try {
        // Clear localStorage
        localStorage.removeItem('user');
        localStorage.removeItem('userProfile');
        localStorage.removeItem('authToken');
        localStorage.removeItem('refreshToken');
        localStorage.removeItem('userPreferences');
        localStorage.removeItem('userAlerts');

        // Clear sessionStorage
        sessionStorage.removeItem('user');
        sessionStorage.removeItem('userProfile');
        sessionStorage.removeItem('authToken');
        sessionStorage.removeItem('currentSession');
        sessionStorage.removeItem('userName');
        sessionStorage.removeItem('userEmail');

        // Clear cookies if any exist
        document.cookie.split(';').forEach(c => {
            document.cookie = c
                .replace(/^ +/, '')
                .replace(/=.*/, `=;expires=${new Date().toUTCString()};path=/`);
        });

        console.log('User data cleared successfully');
        return true;
    } catch (error) {
        console.error('Error clearing user data:', error);
        return false;
    }
};

/**
 * Save user data to localStorage
 * @param {Object} userData - User data to save
 */
export const saveUserData = (userData) => {
    try {
        localStorage.setItem('user', JSON.stringify(userData));
        return true;
    } catch (error) {
        console.error('Error saving user data:', error);
        return false;
    }
};

/**
 * Retrieve user data from localStorage
 * @returns {Object|null} User data or null if not found
 */
export const getUserData = () => {
    try {
        const userData = localStorage.getItem('user');
        return userData ? JSON.parse(userData) : null;
    } catch (error) {
        console.error('Error retrieving user data:', error);
        return null;
    }
};

/**
 * Save user preferences to localStorage
 * @param {Object} preferences - User preferences to save
 */
export const saveUserPreferences = (preferences) => {
    try {
        localStorage.setItem('userPreferences', JSON.stringify(preferences));
        return true;
    } catch (error) {
        console.error('Error saving user preferences:', error);
        return false;
    }
};

/**
 * Retrieve user preferences from localStorage
 * @returns {Object|null} User preferences or null if not found
 */
export const getUserPreferences = () => {
    try {
        const preferences = localStorage.getItem('userPreferences');
        return preferences ? JSON.parse(preferences) : null;
    } catch (error) {
        console.error('Error retrieving user preferences:', error);
        return null;
    }
};

/**
 * Check if user is logged in
 * @returns {boolean} True if user is logged in
 */
export const isUserLoggedIn = () => {
    const authToken = localStorage.getItem('authToken');
    const userData = getUserData();
    return !!(authToken && userData);
};

/**
 * Save authentication token
 * @param {string} token - Auth token to save
 */
export const saveAuthToken = (token) => {
    try {
        localStorage.setItem('authToken', token);
        return true;
    } catch (error) {
        console.error('Error saving auth token:', error);
        return false;
    }
};

/**
 * Get authentication token
 * @returns {string|null} Auth token or null if not found
 */
export const getAuthToken = () => {
    try {
        return localStorage.getItem('authToken');
    } catch (error) {
        console.error('Error retrieving auth token:', error);
        return null;
    }
};
