/**
 * User Authentication Utilities
 * Handles login and authentication-related functions
 */

/**
 * Login user with credentials
 * @param {string} username - Username
 * @param {string} password - Password
 * @param {string} role - User role (admin, doctor, staff, patient)
 * @returns {object} Login result with success status and user data
 */
export const loginUser = (username, password, role) => {
    try {
        // In a real application, this would make an API call
        // For now, we'll use mock authentication

        if (!username || !password) {
            return {
                success: false,
                error: 'Username and password are required'
            };
        }

        if (!role) {
            return {
                success: false,
                error: 'Role selection is required'
            };
        }

        // Mock authentication - in production, call your backend API
        // await fetch('/api/login', { method: 'POST', body: JSON.stringify({ username, password, role }) })

        const user = {
            username,
            role,
            loginTime: new Date().toISOString()
        };

        // Store in sessionStorage
        sessionStorage.setItem('user', JSON.stringify(user));

        return {
            success: true,
            user
        };
    } catch (error) {
        console.error('Login error:', error);
        return {
            success: false,
            error: 'Login failed. Please try again.'
        };
    }
};

/**
 * Logout user
 */
export const logoutUser = () => {
    try {
        sessionStorage.removeItem('user');
        localStorage.removeItem('userProfile');
        return { success: true };
    } catch (error) {
        console.error('Logout error:', error);
        return { success: false };
    }
};

/**
 * Get current logged-in user
 */
export const getCurrentUser = () => {
    try {
        const user = sessionStorage.getItem('user');
        return user ? JSON.parse(user) : null;
    } catch (error) {
        console.error('Error getting current user:', error);
        return null;
    }
};

/**
 * Check if user is authenticated
 */
export const isAuthenticated = () => {
    return !!getCurrentUser();
};

export default {
    loginUser,
    logoutUser,
    getCurrentUser,
    isAuthenticated
};
