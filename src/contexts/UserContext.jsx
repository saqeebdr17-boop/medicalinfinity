import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

// Create User Context
const UserContext = createContext(null);

/**
 * UserProvider Component
 * Manages global user state including name, email, phone, and profile image
 * Persists data to localStorage for persistence across sessions
 */
export const UserProvider = ({ children }) => {
    const [user, setUser] = useState({
        name: '',
        email: '',
        phone: '+91 9191 9191 91',
        profileImage: null,
        role: 'patient',
    });

    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [saveStatus, setSaveStatus] = useState(''); // '', 'saving', 'saved', 'error'

    /**
     * Load user data from localStorage or sessionStorage on mount
     */
    useEffect(() => {
        const loadUserData = () => {
            try {
                // First, check if user just logged in (data in sessionStorage)
                const sessionName = sessionStorage.getItem('userName');
                const sessionEmail = sessionStorage.getItem('userEmail');
                const sessionRole = sessionStorage.getItem('userRole');

                if (sessionName || sessionEmail) {
                    // User has logged in - use login credentials
                    const loginUser = {
                        name: sessionName || '',
                        email: sessionEmail || '',
                        phone: localStorage.getItem('userPhone') || '+91 9191 9191 91',
                        profileImage: localStorage.getItem('userProfileImage') || null,
                        role: sessionRole || 'patient',
                    };
                    setUser(loginUser);
                    // Save to localStorage for future sessions
                    localStorage.setItem('userProfile', JSON.stringify(loginUser));
                } else {
                    // Try loading from localStorage
                    const savedUser = localStorage.getItem('userProfile');
                    if (savedUser) {
                        const parsedUser = JSON.parse(savedUser);
                        setUser(parsedUser);
                    } else {
                        // Default user if no data exists
                        const defaultUser = {
                            name: 'User',
                            email: 'user@example.com',
                            phone: '+91 9191 9191 91',
                            profileImage: null,
                            role: 'patient',
                        };
                        setUser(defaultUser);
                    }
                }
            } catch (error) {
                console.error('Error loading user data:', error);
                setError('Failed to load user data');
            } finally {
                setIsLoading(false);
            }
        };

        loadUserData();
    }, []);

    /**
     * Update user profile data
     * @param {Object} updates - Partial user object to update
     */
    const updateUser = useCallback(async (updates) => {
        try {
            setIsLoading(true);
            setSaveStatus('saving');

            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 300));

            const updatedUser = { ...user, ...updates };
            setUser(updatedUser);

            // Persist to localStorage
            localStorage.setItem('userProfile', JSON.stringify(updatedUser));

            // Also update sessionStorage if it's login data
            if (updates.name) sessionStorage.setItem('userName', updates.name);
            if (updates.email) sessionStorage.setItem('userEmail', updates.email);
            if (updates.phone) localStorage.setItem('userPhone', updates.phone);
            if (updates.profileImage) localStorage.setItem('userProfileImage', updates.profileImage);

            setSaveStatus('saved');
            setTimeout(() => setSaveStatus(''), 2000);

            return { success: true };
        } catch (error) {
            console.error('Error updating user:', error);
            setError('Failed to save user data');
            setSaveStatus('error');
            setTimeout(() => setSaveStatus(''), 3000);
            return { success: false, error: error.message };
        } finally {
            setIsLoading(false);
        }
    }, [user]);

    /**
     * Initialize user from login data
     * Called immediately after login
     */
    const initializeFromLogin = useCallback((loginData) => {
        const newUser = {
            name: loginData.name || '',
            email: loginData.email || '',
            phone: '+91 9191 9191 91',
            profileImage: null,
            role: loginData.role || 'patient',
        };
        setUser(newUser);
        localStorage.setItem('userProfile', JSON.stringify(newUser));
        setError(null);
    }, []);

    /**
     * Clear user data (logout)
     */
    const clearUser = useCallback(() => {
        setUser({
            name: '',
            email: '',
            phone: '+91 9191 9191 91',
            profileImage: null,
            role: 'patient',
        });
        localStorage.removeItem('userProfile');
        sessionStorage.removeItem('userName');
        sessionStorage.removeItem('userEmail');
        sessionStorage.removeItem('userRole');
        localStorage.removeItem('userPhone');
        localStorage.removeItem('userProfileImage');
    }, []);

    /**
     * Get user avatar initials
     */
    const getInitials = useCallback(() => {
        const names = user.name.split(' ');
        return names
            .map(n => n[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
    }, [user.name]);

    const value = {
        user,
        isLoading,
        error,
        saveStatus,
        updateUser,
        initializeFromLogin,
        clearUser,
        getInitials,
    };

    return (
        <UserContext.Provider value={value}>
            {children}
        </UserContext.Provider>
    );
};

/**
 * Custom hook to use UserContext
 */
export const useUser = () => {
    const context = useContext(UserContext);
    if (!context) {
        throw new Error('useUser must be used within UserProvider');
    }
    return context;
};

export default UserContext;
