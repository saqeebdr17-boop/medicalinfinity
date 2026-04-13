import React, { useState, useEffect } from 'react';
import { validation } from '../utils/profileValidation';

/**
 * ProfileForm Component - Full Working Edit Functionality
 * Complete form for editing profile information with validation, save, and persistence
 * 
 * Features:
 * - State management with React hooks
 * - Input validation (Name, Email, Phone)
 * - Indian phone number formatting (+91 XXXXX XXXXX)
 * - Save/Cancel functionality
 * - localStorage persistence
 * - Change tracking (disable save if no changes)
 * - Loading states and error messages
 * - Real-time validation feedback
 * 
 * @param {object} profile - Current profile data
 * @param {function} onUpdate - Callback when field is updated
 * @param {string} saveStatus - Current save status ('', 'saving', 'saved', 'error')
 * @param {boolean} isLoading - Loading state
 */
const ProfileForm = ({ profile, onUpdate, saveStatus, isLoading }) => {
    // Main state object - holds form data
    const [user, setUser] = useState({
        name: '',
        email: '',
        phone: '',
        profileImage: ''
    });

    // Store original data to track changes
    const [originalData, setOriginalData] = useState({
        name: '',
        email: '',
        phone: '',
        profileImage: ''
    });

    // Field-level validation errors
    const [errors, setErrors] = useState({
        name: '',
        email: '',
        phone: ''
    });

    // UI state
    const [isSaving, setIsSaving] = useState(false);
    const [successMessage, setSuccessMessage] = useState('');
    const [hasChanges, setHasChanges] = useState(false);

    // Load saved data from localStorage on component mount
    useEffect(() => {
        const loadSavedData = () => {
            try {
                // First try to get from localStorage (persisted user data)
                const savedProfile = localStorage.getItem('userProfile');
                if (savedProfile) {
                    const parsed = JSON.parse(savedProfile);
                    setUser(parsed);
                    setOriginalData(parsed);
                    return;
                }
            } catch (error) {
                console.error('Error loading profile from localStorage:', error);
            }

            // Fallback to profile prop from context
            if (profile) {
                const userData = {
                    name: profile.name || '',
                    email: profile.email || '',
                    phone: profile.phone || '',
                    profileImage: profile.profileImage || ''
                };
                setUser(userData);
                setOriginalData(userData);
            }
        };

        loadSavedData();
    }, []);

    // Watch for changes and update hasChanges flag
    useEffect(() => {
        const hasAnyChanges =
            user.name !== originalData.name ||
            user.email !== originalData.email ||
            user.phone !== originalData.phone ||
            user.profileImage !== originalData.profileImage;
        
        setHasChanges(hasAnyChanges);
    }, [user, originalData]);


    /**
     * Handle input change for all text fields
     * Validates input and updates state
     */
    const handleChange = (e) => {
        const { name, value } = e.target;

        // Update user state
        setUser(prev => ({
            ...prev,
            [name]: value
        }));

        // Clear previous error for this field
        setErrors(prev => ({
            ...prev,
            [name]: ''
        }));
    };

    /**
     * Validate all form fields
     * Returns true if all fields are valid
     */
    const validateForm = () => {
        const newErrors = {
            name: '',
            email: '',
            phone: ''
        };

        let isValid = true;

        // Validate name
        if (!user.name.trim()) {
            newErrors.name = 'Name is required';
            isValid = false;
        } else {
            const nameValidation = validation.validateName(user.name);
            if (!nameValidation.isValid) {
                newErrors.name = nameValidation.error;
                isValid = false;
            }
        }

        // Validate email (read-only but include in validation)
        if (!user.email.trim()) {
            newErrors.email = 'Email is required';
            isValid = false;
        }

        // Validate phone
        if (user.phone.trim()) {
            const phoneValidation = validation.validateIndiaPhone(user.phone);
            if (!phoneValidation.isValid) {
                newErrors.phone = phoneValidation.error;
                isValid = false;
            }
        }

        setErrors(newErrors);
        return isValid;
    };

    /**
     * Handle phone input with automatic formatting
     * Formats to: +91 XXXX XXXX XX
     */
    const handlePhoneChange = (e) => {
        let value = e.target.value;

        // Remove all non-numeric characters
        const digitsOnly = value.replace(/\D/g, '');

        // Limit to 10 digits
        const limitedDigits = digitsOnly.slice(0, 10);

        // Format with spaces: +91 XXXX XXXX XX
        let formatted = '';
        if (limitedDigits.length > 0) {
            formatted = '+91 ';
            if (limitedDigits.length <= 4) {
                formatted += limitedDigits;
            } else if (limitedDigits.length <= 8) {
                formatted += limitedDigits.slice(0, 4) + ' ' + limitedDigits.slice(4);
            } else {
                formatted += limitedDigits.slice(0, 4) + ' ' + limitedDigits.slice(4, 8) + ' ' + limitedDigits.slice(8);
            }
        }

        // Update state with formatted value
        setUser(prev => ({
            ...prev,
            phone: formatted
        }));

        // Clear error on valid input
        if (validation.validateIndiaPhone(formatted).isValid) {
            setErrors(prev => ({
                ...prev,
                phone: ''
            }));
        }
    };

    /**
     * Handle save functionality
     * Validates, saves to localStorage, and updates context
     */
    const handleSave = async (e) => {
        e.preventDefault();

        // Validate form
        if (!validateForm()) {
            return;
        }

        setIsSaving(true);
        setSuccessMessage('');

        try {
            // Simulate API delay (remove in production)
            await new Promise(resolve => setTimeout(resolve, 800));

            // Save to localStorage
            localStorage.setItem('userProfile', JSON.stringify(user));

            // Update context via parent callback
            onUpdate(user);

            // Update original data to clear change flag
            setOriginalData(user);

            // Show success message
            setSuccessMessage('Profile updated successfully! ✅');

            // Auto-hide success message after 3 seconds
            setTimeout(() => {
                setSuccessMessage('');
            }, 3000);

        } catch (error) {
            console.error('Error saving profile:', error);
            setSuccessMessage('Error saving profile. Please try again. ❌');
        } finally {
            setIsSaving(false);
        }
    };

    /**
     * Handle cancel - revert changes
     */
    const handleCancel = () => {
        setUser(originalData);
        setErrors({
            name: '',
            email: '',
            phone: ''
        });
        setSuccessMessage('');
    };

    /**
     * Handle image upload
     */
    const handleImageUpload = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Validate image
        const validation_result = validation.validateImageFile(file);
        if (!validation_result.isValid) {
            setErrors(prev => ({
                ...prev,
                profileImage: validation_result.error
            }));
            return;
        }

        // Read file and convert to base64/data URL
        const reader = new FileReader();
        reader.onload = (event) => {
            const imageUrl = event.target?.result;
            if (imageUrl) {
                setUser(prev => ({
                    ...prev,
                    profileImage: imageUrl
                }));
            }
        };
        reader.readAsDataURL(file);
    };

    /**
     * Handle image removal
     */
    const handleRemoveImage = () => {
        setUser(prev => ({
            ...prev,
            profileImage: ''
        }));
    };

    /**
     * Display save status message
     */
    const renderStatusMessage = () => {
        if (successMessage) {
            return (
                <div className="flex items-center gap-3 p-4 rounded-xl border bg-emerald-950/40 border-emerald-700/50 text-emerald-300 animate-pulse-once mb-6">
                    <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="font-medium">{successMessage}</span>
                </div>
            );
        }

        if (isSaving) {
            return (
                <div className="flex items-center gap-3 p-4 rounded-xl border bg-blue-950/40 border-blue-700/50 text-blue-300 mb-6">
                    <svg className="w-5 h-5 flex-shrink-0 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span className="font-medium">Saving changes...</span>
                </div>
            );
        }

        if (saveStatus === 'error') {
            return (
                <div className="flex items-center gap-3 p-4 rounded-xl border bg-rose-950/40 border-rose-700/50 text-rose-300 mb-6">
                    <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                    </svg>
                    <span className="font-medium">Error saving changes</span>
                </div>
            );
        }

        return null;
    };

    return (
        <form className="space-y-6" onSubmit={handleSave}>
            {/* Status Message */}
            {renderStatusMessage()}

            {/* Full Name Field */}
            <div className="group">
                <label htmlFor="name" className="block text-sm font-semibold text-slate-200 mb-2 flex items-center gap-1">
                    <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Full Name
                    <span className="text-red-400">*</span>
                </label>
                <input
                    id="name"
                    type="text"
                    name="name"
                    value={user.name}
                    onChange={handleChange}
                    disabled={isSaving || isLoading}
                    placeholder="Enter your full name"
                    className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 focus:outline-none bg-slate-700/50 text-white placeholder-slate-500 ${
                        errors.name
                            ? 'border-rose-500/50 bg-rose-900/20 focus:border-rose-500 focus:ring-4 focus:ring-rose-500/20'
                            : 'border-slate-600/50 hover:border-slate-500/50 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20'
                    } ${isSaving || isLoading ? 'opacity-50 cursor-not-allowed' : 'group-hover:border-slate-500/50'}`}
                />
                {errors.name && (
                    <p className="text-sm text-rose-400 mt-2 flex items-center gap-2 animate-shake">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                        </svg>
                        {errors.name}
                    </p>
                )}
            </div>

            {/* Email Field (Read-only) */}
            <div className="group">
                <label htmlFor="email" className="block text-sm font-semibold text-slate-200 mb-2 flex items-center gap-1">
                    <svg className="w-4 h-4 text-slate-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                    </svg>
                    Email Address
                    <span className="text-xs text-slate-400 font-normal ml-1">(Login ID)</span>
                </label>
                <input
                    id="email"
                    type="email"
                    name="email"
                    value={user.email}
                    readOnly
                    disabled
                    className="w-full px-4 py-3 rounded-xl border-2 border-slate-600/30 bg-slate-700/30 text-slate-400 cursor-not-allowed font-medium"
                />
                <p className="text-xs text-slate-400 mt-2 flex items-center gap-2">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                    </svg>
                    <span>🔒 Locked for security - cannot be changed</span>
                </p>
            </div>

            {/* Phone Number Field */}
            <div className="group">
                <label htmlFor="phone" className="block text-sm font-semibold text-slate-200 mb-2 flex items-center gap-1">
                    <svg className="w-4 h-4 text-slate-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773c.346.623.999 1.647 2.457 3.105C6.807 10.079 7.557 10.18 8.565 9.427l1.773-1.049a1 1 0 011.06.54l.737 4.435a1 1 0 01-.836.986l-2.153.12c-1.378.05-2.585-.882-3.656-2.754C3.27 12.265 2 9.977 2 7.5V3z" />
                    </svg>
                    Phone Number
                    <span className="text-xs text-slate-400 font-normal ml-1">(India +91)</span>
                </label>
                <div className="flex items-center gap-3">
                    <div className="flex-1 relative">
                        <input
                            id="phone"
                            type="tel"
                            name="phone"
                            value={user.phone}
                            onChange={handlePhoneChange}
                            disabled={isSaving || isLoading}
                            placeholder="+91 9876 5432 10"
                            maxLength={17}
                            className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-300 focus:outline-none bg-slate-700/50 text-white placeholder-slate-500 ${
                                errors.phone
                                    ? 'border-rose-500/50 bg-rose-900/20 focus:border-rose-500 focus:ring-4 focus:ring-rose-500/20'
                                    : 'border-slate-600/50 hover:border-slate-500/50 focus:border-cyan-500 focus:ring-4 focus:ring-cyan-500/20'
                            } ${isSaving || isLoading ? 'opacity-50 cursor-not-allowed' : 'group-hover:border-slate-500/50'}`}
                        />
                    </div>
                    {user.phone && !errors.phone && (
                        <div className="text-emerald-400 flex-shrink-0 animate-pop">
                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                        </div>
                    )}
                </div>
                {errors.phone && (
                    <p className="text-sm text-rose-400 mt-2 flex items-center gap-2 animate-shake">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                        </svg>
                        {errors.phone}
                    </p>
                )}
                <p className="text-xs text-slate-400 mt-2 flex items-center gap-2">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 5v8a2 2 0 01-2 2h-5l-5 4v-4H4a2 2 0 01-2-2V5a2 2 0 012-2h12a2 2 0 012 2z" clipRule="evenodd" />
                    </svg>
                    <span>Format: +91 followed by 10 digits (e.g., +91 9876 5432 10)</span>
                </p>
            </div>

            {/* Info Box */}
            <div className="bg-gradient-to-br from-blue-950/60 to-cyan-950/40 border border-blue-700/50 rounded-xl p-4 shadow-lg backdrop-blur">
                <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-blue-400 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                    <div>
                        <p className="font-semibold text-blue-300 text-sm">Data is Saved Locally</p>
                        <p className="text-xs text-blue-200/70 mt-0.5">Your profile changes are automatically saved to your browser's local storage</p>
                    </div>
                </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4 pt-6 border-t border-slate-700">
                <button
                    type="submit"
                    disabled={!hasChanges || isSaving || isLoading}
                    className={`flex-1 px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                        hasChanges && !isSaving && !isLoading
                            ? 'bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white shadow-lg hover:shadow-xl hover:scale-105 active:scale-95'
                            : 'bg-slate-700/50 text-slate-400 cursor-not-allowed opacity-50'
                    }`}
                >
                    {isSaving ? (
                        <>
                            <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            <span>Saving...</span>
                        </>
                    ) : (
                        <>
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M5.5 13a3.5 3.5 0 01-.369-6.98 4 4 0 117.726-1.47M7 16H4m10 0h3m-5.5-3h2" stroke="currentColor" strokeWidth={2} />
                            </svg>
                            <span>Save Changes</span>
                        </>
                    )}
                </button>

                <button
                    type="button"
                    onClick={handleCancel}
                    disabled={!hasChanges || isSaving || isLoading}
                    className={`flex-1 px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                        hasChanges && !isSaving && !isLoading
                            ? 'bg-slate-700 hover:bg-slate-600 text-white hover:scale-105 active:scale-95'
                            : 'bg-slate-700/50 text-slate-400 cursor-not-allowed opacity-50'
                    }`}
                >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                    <span>Cancel</span>
                </button>
            </div>

            {/* Change Indicator */}
            {hasChanges && (
                <p className="text-xs text-amber-400 flex items-center gap-2 justify-center pt-2">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    You have unsaved changes
                </p>
            )}
        </form>
    );
};

export default ProfileForm;
