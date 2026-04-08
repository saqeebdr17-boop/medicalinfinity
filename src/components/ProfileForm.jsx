import React, { useState, useEffect } from 'react';
import { validation } from '../utils/profileValidation';

/**
 * ProfileForm Component
 * Form for editing profile information (name, email, phone)
 * 
 * @param {object} profile - Current profile data
 * @param {function} onUpdate - Callback when field is updated
 * @param {string} saveStatus - Current save status ('', 'saving', 'saved', 'error')
 * @param {boolean} isLoading - Loading state
 */
const ProfileForm = ({ profile, onUpdate, saveStatus, isLoading }) => {
    const [formData, setFormData] = useState({
        name: profile.name || '',
        email: profile.email || '',
        phone: profile.phone || ''
    });

    const [errors, setErrors] = useState({
        name: '',
        email: '',
        phone: ''
    });

    // Update form when profile changes
    useEffect(() => {
        setFormData({
            name: profile.name || '',
            email: profile.email || '',
            phone: profile.phone || ''
        });
    }, [profile]);

    /**
     * Handle input change with validation
     */
    const handleInputChange = (e) => {
        const { name, value } = e.target;

        // Update local form state
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        // Clear previous error
        setErrors(prev => ({
            ...prev,
            [name]: ''
        }));

        // Validate input based on field
        let validationResult = { isValid: true, error: '' };

        if (name === 'name' && value) {
            validationResult = validation.validateName(value);
        } else if (name === 'email' && value) {
            validationResult = validation.validateEmail(value);
        } else if (name === 'phone' && value) {
            validationResult = validation.validateIndiaPhone(value);
        }

        // Set error if validation failed
        if (!validationResult.isValid) {
            setErrors(prev => ({
                ...prev,
                [name]: validationResult.error
            }));
            return;
        }

        // Update profile if validation passes
        if (value.trim() || name !== 'name') {
            const updateData = { [name]: value };

            // Add formatted phone for phone field
            if (name === 'phone' && validationResult.formatted) {
                updateData.phone = validationResult.formatted;
            }

            onUpdate(updateData);
        }
    };

    /**
     * Handle phone input with live formatting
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

        // Trigger change with formatted value
        const mockEvent = {
            target: {
                name: 'phone',
                value: formatted
            }
        };

        handleInputChange(mockEvent);
    };

    /**
     * Get status icon and message
     */
    const getStatusDisplay = () => {
        if (isLoading || saveStatus === 'saving') {
            return {
                show: true,
                icon: '⏳',
                text: 'Saving...',
                className: 'text-blue-600'
            };
        }
        if (saveStatus === 'saved') {
            return {
                show: true,
                icon: '✅',
                text: 'Saved successfully',
                className: 'text-green-600'
            };
        }
        if (saveStatus === 'error') {
            return {
                show: true,
                icon: '❌',
                text: 'Error saving profile',
                className: 'text-red-600'
            };
        }
        return { show: false };
    };

    const statusDisplay = getStatusDisplay();

    return (
        <form className="space-y-6 mt-6" onSubmit={(e) => e.preventDefault()}>
            {/* Save Status Message */}
            {statusDisplay.show && (
                <div className={`flex items-center gap-2 p-3 rounded-lg bg-gray-50 border border-gray-200 ${statusDisplay.className}`}>
                    <span className="text-xl">{statusDisplay.icon}</span>
                    <span className="text-sm font-medium">{statusDisplay.text}</span>
                </div>
            )}

            {/* Full Name Field */}
            <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name *
                </label>
                <input
                    id="name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    disabled={isLoading}
                    placeholder="Enter your full name"
                    className={`w-full px-4 py-2 rounded-lg border transition focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none ${errors.name
                            ? 'border-red-500 bg-red-50'
                            : 'border-gray-300 bg-white focus:border-blue-500'
                        } ${isLoading ? 'bg-gray-100 text-gray-500 cursor-not-allowed' : ''}`}
                />
                {errors.name && (
                    <p className="text-sm text-red-600 mt-1 flex items-center gap-1">
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M18.101 12.93a1 1 0 00-1.414-1.414L10 16.585l-6.687-6.688a1 1 0 00-1.414 1.414l8.101 8.1a1 1 0 001.414 0l9.101-9.1z" clipRule="evenodd" />
                        </svg>
                        {errors.name}
                    </p>
                )}
            </div>

            {/* Email Field (Read-only) */}
            <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    Email Address
                    <span className="text-xs text-gray-500 ml-1">(Cannot be changed)</span>
                </label>
                <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    readOnly
                    disabled
                    className="w-full px-4 py-2 rounded-lg border border-gray-300 bg-gray-100 text-gray-600 cursor-not-allowed"
                />
                <p className="text-xs text-gray-500 mt-1">
                    📧 Email addresses cannot be changed for security reasons
                </p>
            </div>

            {/* Phone Number Field */}
            <div>
                <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number (India Format)
                </label>
                <div className="flex items-center gap-2">
                    <div className="flex-1">
                        <input
                            id="phone"
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handlePhoneChange}
                            disabled={isLoading}
                            placeholder="+91 9876 5432 10"
                            maxLength={17}
                            className={`w-full px-4 py-2 rounded-lg border transition focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none ${errors.phone
                                    ? 'border-red-500 bg-red-50'
                                    : 'border-gray-300 bg-white focus:border-blue-500'
                                } ${isLoading ? 'bg-gray-100 text-gray-500 cursor-not-allowed' : ''}`}
                        />
                        {errors.phone && (
                            <p className="text-sm text-red-600 mt-1 flex items-center gap-1">
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M18.101 12.93a1 1 0 00-1.414-1.414L10 16.585l-6.687-6.688a1 1 0 00-1.414 1.414l8.101 8.1a1 1 0 001.414 0l9.101-9.1z" clipRule="evenodd" />
                                </svg>
                                {errors.phone}
                            </p>
                        )}
                    </div>
                    {formData.phone && !errors.phone && (
                        <div className="text-green-600 pt-2">
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                        </div>
                    )}
                </div>
                <p className="text-xs text-gray-500 mt-1">
                    📱 Format: +91 followed by 10 digits (e.g., +91 9876 5432 10)
                </p>
            </div>

            {/* Form Info */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm text-blue-700">
                <p className="font-medium flex items-start gap-2">
                    <span>ℹ️</span>
                    Changes are automatically saved after 1 second of inactivity
                </p>
            </div>
        </form>
    );
};

export default ProfileForm;
