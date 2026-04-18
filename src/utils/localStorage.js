/**
 * localStorage Utility Functions
 * Centralized management of localStorage operations for user data
 */

const STORAGE_KEYS = {
    USER_PROFILE: 'userProfile',
    USER_PHONE: 'userPhone',
    USER_PROFILE_IMAGE: 'userProfileImage',
    USER_NAME: 'userName',
    USER_EMAIL: 'userEmail',
    USER_ROLE: 'userRole',
};

/**
 * Save user profile to localStorage
 */
export const saveUserProfile = (profile) => {
    try {
        localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(profile));
        return true;
    } catch (error) {
        console.error('Error saving profile:', error);
        return false;
    }
};

/**
 * Get user profile from localStorage
 */
export const getUserProfile = () => {
    try {
        const profile = localStorage.getItem(STORAGE_KEYS.USER_PROFILE);
        return profile ? JSON.parse(profile) : null;
    } catch (error) {
        console.error('Error retrieving profile:', error);
        return null;
    }
};

/**
 * Update specific user field
 */
export const updateUserField = (field, value) => {
    try {
        const profile = getUserProfile() || {};
        profile[field] = value;
        return saveUserProfile(profile);
    } catch (error) {
        console.error('Error updating user field:', error);
        return false;
    }
};

/**
 * Save user name
 */
export const saveUserName = (name) => {
    localStorage.setItem(STORAGE_KEYS.USER_NAME, name);
    return updateUserField('name', name);
};

/**
 * Get user name
 */
export const getUserName = () => {
    const profile = getUserProfile();
    return profile?.name || sessionStorage.getItem(STORAGE_KEYS.USER_NAME) || '';
};

/**
 * Save user email
 */
export const saveUserEmail = (email) => {
    localStorage.setItem(STORAGE_KEYS.USER_EMAIL, email);
    return updateUserField('email', email);
};

/**
 * Get user email
 */
export const getUserEmail = () => {
    const profile = getUserProfile();
    return profile?.email || sessionStorage.getItem(STORAGE_KEYS.USER_EMAIL) || '';
};

/**
 * Save user phone
 */
export const saveUserPhone = (phone) => {
    localStorage.setItem(STORAGE_KEYS.USER_PHONE, phone);
    return updateUserField('phone', phone);
};

/**
 * Get user phone
 */
export const getUserPhone = () => {
    const profile = getUserProfile();
    return profile?.phone || localStorage.getItem(STORAGE_KEYS.USER_PHONE) || '+91 9191 9191 91';
};

/**
 * Save profile image
 */
export const saveProfileImage = (imageData) => {
    localStorage.setItem(STORAGE_KEYS.USER_PROFILE_IMAGE, imageData);
    return updateUserField('profileImage', imageData);
};

/**
 * Get profile image
 */
export const getProfileImage = () => {
    const profile = getUserProfile();
    return profile?.profileImage || localStorage.getItem(STORAGE_KEYS.USER_PROFILE_IMAGE) || null;
};

/**
 * Save user role
 */
export const saveUserRole = (role) => {
    sessionStorage.setItem(STORAGE_KEYS.USER_ROLE, role);
    return updateUserField('role', role);
};

/**
 * Get user role
 */
export const getUserRole = () => {
    const profile = getUserProfile();
    return profile?.role || sessionStorage.getItem(STORAGE_KEYS.USER_ROLE) || 'patient';
};

/**
 * Clear all user data (logout)
 */
export const clearUserData = () => {
    try {
        Object.values(STORAGE_KEYS).forEach(key => {
            localStorage.removeItem(key);
            sessionStorage.removeItem(key);
        });
        return true;
    } catch (error) {
        console.error('Error clearing user data:', error);
        return false;
    }
};

/**
 * Get all user data
 */
export const getAllUserData = () => {
    return {
        profile: getUserProfile(),
        name: getUserName(),
        email: getUserEmail(),
        phone: getUserPhone(),
        role: getUserRole(),
        profileImage: getProfileImage(),
    };
};

export default {
    saveUserProfile,
    getUserProfile,
    updateUserField,
    saveUserName,
    getUserName,
    saveUserEmail,
    getUserEmail,
    saveUserPhone,
    getUserPhone,
    saveProfileImage,
    getProfileImage,
    saveUserRole,
    getUserRole,
    clearUserData,
    getAllUserData,
};
