import React, { createContext, useContext, useState, useEffect } from 'react';

// Create Profile Context
const ProfileContext = createContext();

// Profile Provider Component
export const ProfileProvider = ({ children }) => {
    const [profile, setProfile] = useState({
        name: '',
        email: '',
        phone: '',
        profileImage: null  // Base64 or image URL
    });

    const [isLoading, setIsLoading] = useState(false);
    const [saveStatus, setSaveStatus] = useState(''); // '', 'saving', 'saved', 'error'

    // Load profile data from localStorage on mount
    useEffect(() => {
        const loadProfile = () => {
            try {
                // First check if user just logged in (sessionStorage has login data)
                const sessionName = sessionStorage.getItem('userName');
                const sessionEmail = sessionStorage.getItem('userEmail');
                
                if (sessionName || sessionEmail) {
                    // User just logged in - use login credentials
                    const loginProfile = {
                        name: sessionName || '',
                        email: sessionEmail || '',
                        phone: localStorage.getItem('userPhone') || '+91 9191 9191 91',
                        profileImage: localStorage.getItem('userProfileImage') || null
                    };
                    setProfile(loginProfile);
                    // Save to localStorage for persistence
                    localStorage.setItem('userProfile', JSON.stringify(loginProfile));
                    return;
                }
                
                // Otherwise try loading from localStorage
                const savedProfile = localStorage.getItem('userProfile');
                if (savedProfile) {
                    const parsedProfile = JSON.parse(savedProfile);
                    setProfile(parsedProfile);
                } else {
                    // Mock data if no saved profile exists
                    const mockProfile = {
                        name: 'John Doe',
                        email: 'john.doe@example.com',
                        phone: '+91 9876 5432 10',
                        profileImage: null
                    };
                    setProfile(mockProfile);
                    localStorage.setItem('userProfile', JSON.stringify(mockProfile));
                }
            } catch (error) {
                console.error('Error loading profile:', error);
                // Fallback to mock data
                const mockProfile = {
                    name: 'John Doe',
                    email: 'john.doe@example.com',
                    phone: '+91 9876 5432 10',
                    profileImage: null
                };
                setProfile(mockProfile);
            }
        };

        loadProfile();
    }, []);

    // Auto-save function with debounce
    const saveProfile = async (newProfile) => {
        setIsLoading(true);
        setSaveStatus('saving');

        try {
            // Simulate API call delay
            await new Promise(resolve => setTimeout(resolve, 500));

            localStorage.setItem('userProfile', JSON.stringify(newProfile));
            setProfile(newProfile);
            setSaveStatus('saved');

            // Clear saved status after 2 seconds
            setTimeout(() => setSaveStatus(''), 2000);
        } catch (error) {
            console.error('Error saving profile:', error);
            setSaveStatus('error');
            setTimeout(() => setSaveStatus(''), 3000);
        } finally {
            setIsLoading(false);
        }
    };

    // Update profile with debounce
    const updateProfile = (updates) => {
        const newProfile = { ...profile, ...updates };
        setProfile(newProfile);

        // Debounce save operation
        if (window.profileSaveTimeout) {
            clearTimeout(window.profileSaveTimeout);
        }

        window.profileSaveTimeout = setTimeout(() => {
            saveProfile(newProfile);
        }, 1000);
    };

    // Remove profile image
    const removeProfileImage = () => {
        const newProfile = { ...profile, profileImage: null };
        setProfile(newProfile);
        saveProfile(newProfile);
    };

    const value = {
        profile,
        updateProfile,
        removeProfileImage,
        isLoading,
        saveStatus
    };

    return (
        <ProfileContext.Provider value={value}>
            {children}
        </ProfileContext.Provider>
    );
};

// Custom hook to use Profile Context
export const useProfile = () => {
    const context = useContext(ProfileContext);
    if (!context) {
        throw new Error('useProfile must be used within a ProfileProvider');
    }
    return context;
};

export default ProfileContext;