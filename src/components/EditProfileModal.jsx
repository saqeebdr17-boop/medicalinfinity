import React, { useState, useEffect } from 'react';
import { useUser } from '../contexts/UserContext';
import { validateIndianPhone, formatIndianPhone } from '../utils/phoneValidation';
import { X, Check, AlertCircle, Upload, Trash2 } from 'lucide-react';

/**
 * EditProfileModal Component
 * Allows users to edit their profile information with full validation
 */
export default function EditProfileModal({ isOpen, onClose, onSave }) {
    const { user, updateUser, saveStatus } = useUser();

    // Form state
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        profileImage: null,
    });

    const [imagePreview, setImagePreview] = useState('');
    const [errors, setErrors] = useState({});
    const [localSaveStatus, setLocalSaveStatus] = useState('');

    // Initialize form with current user data
    useEffect(() => {
        if (isOpen) {
            setFormData({
                name: user.name || '',
                email: user.email || '',
                phone: user.phone || '+91 9191 9191 91',
                profileImage: null,
            });
            setImagePreview(user.profileImage || '');
            setErrors({});
            setLocalSaveStatus('');
        }
    }, [isOpen, user]);

    /**
     * Validate form fields
     */
    const validateForm = () => {
        const newErrors = {};

        // Validate name
        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
        } else if (formData.name.trim().length < 2) {
            newErrors.name = 'Name must be at least 2 characters';
        } else if (!/^[a-zA-Z\s'-]+$/.test(formData.name)) {
            newErrors.name = 'Name can only contain letters, spaces, hyphens, and apostrophes';
        }

        // Validate email
        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
        }

        // Validate phone
        if (!formData.phone.trim()) {
            newErrors.phone = 'Phone number is required';
        } else {
            const phoneValidation = validateIndianPhone(formData.phone);
            if (!phoneValidation.isValid) {
                newErrors.phone = phoneValidation.error;
            }
        }

        return newErrors;
    };

    /**
     * Handle input change
     */
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));

        // Clear error for this field if it exists
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: '',
            }));
        }
    };

    /**
     * Handle phone number input with formatting
     */
    const handlePhoneChange = (e) => {
        const { value } = e.target;

        // Remove all characters except digits and +
        const cleaned = value.replace(/[^\d+]/g, '');

        setFormData(prev => ({
            ...prev,
            phone: cleaned || value,
        }));

        // Clear error
        if (errors.phone) {
            setErrors(prev => ({
                ...prev,
                phone: '',
            }));
        }
    };

    /**
     * Handle profile image upload
     */
    const handleImageUpload = (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Validate file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            setErrors(prev => ({
                ...prev,
                profileImage: 'Image size must be less than 5MB'
            }));
            return;
        }

        // Validate file type
        if (!file.type.startsWith('image/')) {
            setErrors(prev => ({
                ...prev,
                profileImage: 'Please select a valid image file'
            }));
            return;
        }

        // Convert to base64
        const reader = new FileReader();
        reader.onloadend = () => {
            setImagePreview(reader.result);
            setFormData(prev => ({
                ...prev,
                profileImage: reader.result,
            }));
            // Clear error
            if (errors.profileImage) {
                setErrors(prev => ({
                    ...prev,
                    profileImage: '',
                }));
            }
        };
        reader.readAsDataURL(file);
    };

    /**
     * Handle profile image removal
     */
    const handleRemoveImage = () => {
        setImagePreview('');
        setFormData(prev => ({
            ...prev,
            profileImage: null,
        }));
    };

    /**
     * Handle form submission
     */
    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validate form
        const newErrors = validateForm();
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        // Format phone number
        const formattedPhone = formatIndianPhone(formData.phone);

        setLocalSaveStatus('saving');

        try {
            // Update user data
            const updateData = {
                name: formData.name.trim(),
                email: formData.email.trim(),
                phone: formattedPhone,
            };

            // Include profile image if it was changed
            if (formData.profileImage) {
                updateData.profileImage = formData.profileImage;
            } else if (imagePreview === '' && user.profileImage) {
                // If image was removed, explicitly set to empty
                updateData.profileImage = '';
            }

            const result = await updateUser(updateData);

            if (result.success) {
                setLocalSaveStatus('saved');

                // Call onSave callback if provided
                if (onSave) {
                    onSave();
                }

                // Close modal after showing success
                setTimeout(() => {
                    onClose();
                    setLocalSaveStatus('');
                }, 1500);
            } else {
                setLocalSaveStatus('error');
                setErrors({ submit: result.error || 'Failed to save profile' });
                setTimeout(() => setLocalSaveStatus(''), 3000);
            }
        } catch (error) {
            setLocalSaveStatus('error');
            setErrors({ submit: 'An error occurred while saving.' });
            setTimeout(() => setLocalSaveStatus(''), 3000);
        }
    };

    if (!isOpen) return null;

    return (
        <>
            {/* Overlay */}
            <div
                className="fixed inset-0 bg-black/50 z-40 transition-opacity"
                onClick={onClose}
                aria-hidden="true"
            />

            {/* Modal */}
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                <div
                    className="bg-slate-800 rounded-2xl shadow-2xl max-w-md w-full border border-slate-700 transform transition-all"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="edit-profile-title"
                >
                    {/* Header */}
                    <div className="flex items-center justify-between p-6 border-b border-slate-700">
                        <h2 id="edit-profile-title" className="text-xl font-bold text-white">
                            Edit Profile
                        </h2>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-slate-700 rounded-lg transition-colors text-slate-400 hover:text-white"
                            aria-label="Close modal"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="p-6 space-y-5">
                        {/* Profile Photo Section */}
                        <div className="text-center mb-6">
                            <label className="block text-sm font-semibold text-slate-200 mb-3">
                                Profile Photo
                            </label>

                            {/* Image Preview */}
                            <div className="mb-4 flex justify-center">
                                <div className="relative">
                                    {imagePreview ? (
                                        <>
                                            <img
                                                src={imagePreview}
                                                alt="Profile preview"
                                                className="w-24 h-24 rounded-full object-cover border-3 border-cyan-500/50"
                                            />
                                            <button
                                                type="button"
                                                onClick={handleRemoveImage}
                                                className="absolute bottom-0 right-0 bg-red-600 hover:bg-red-700 text-white p-2 rounded-full transition-colors"
                                                title="Remove photo"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </>
                                    ) : (
                                        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-slate-600 to-slate-700 flex items-center justify-center border-2 border-dashed border-slate-500">
                                            <Upload className="w-8 h-8 text-slate-400" />
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* File Input */}
                            <div>
                                <input
                                    type="file"
                                    id="profileImage"
                                    accept="image/*"
                                    onChange={handleImageUpload}
                                    disabled={localSaveStatus === 'saving'}
                                    className="hidden"
                                />
                                <label
                                    htmlFor="profileImage"
                                    className="inline-block px-4 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-200 font-semibold cursor-pointer transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    Choose Photo
                                </label>
                            </div>

                            {/* File Size Note */}
                            <p className="text-slate-400 text-xs mt-2">
                                JPG, PNG or GIF (Max 5MB)
                            </p>

                            {/* Image Error */}
                            {errors.profileImage && (
                                <p className="text-red-400 text-sm mt-2 flex gap-1 justify-center">
                                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                                    {errors.profileImage}
                                </p>
                            )}
                        </div>

                        {/* Divider */}
                        <div className="border-t border-slate-700" />

                        {/* General Error Message */}
                        {errors.submit && (
                            <div className="p-3 bg-red-900/30 border border-red-500/50 rounded-lg flex gap-3 items-start">
                                <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                                <p className="text-red-200 text-sm">{errors.submit}</p>
                            </div>
                        )}

                        {/* Name Field */}
                        <div>
                            <label htmlFor="name" className="block text-sm font-semibold text-slate-200 mb-2">
                                Full Name <span className="text-red-400">*</span>
                            </label>
                            <input
                                id="name"
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter your full name"
                                className={`w-full px-4 py-3 rounded-lg border-2 transition-all focus:outline-none ${errors.name
                                        ? 'border-red-500/50 bg-red-900/20 text-white'
                                        : 'border-slate-600/50 bg-slate-700/30 text-white focus:border-cyan-500'
                                    }`}
                                disabled={localSaveStatus === 'saving'}
                                autoComplete="name"
                            />
                            {errors.name && (
                                <p className="text-red-400 text-sm mt-1 flex gap-1">
                                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                                    {errors.name}
                                </p>
                            )}
                        </div>

                        {/* Email Field */}
                        <div>
                            <label htmlFor="email" className="block text-sm font-semibold text-slate-200 mb-2">
                                Email Address <span className="text-red-400">*</span>
                            </label>
                            <input
                                id="email"
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="your.email@example.com"
                                className={`w-full px-4 py-3 rounded-lg border-2 transition-all focus:outline-none ${errors.email
                                        ? 'border-red-500/50 bg-red-900/20 text-white'
                                        : 'border-slate-600/50 bg-slate-700/30 text-white focus:border-cyan-500'
                                    }`}
                                disabled={localSaveStatus === 'saving'}
                                autoComplete="email"
                            />
                            {errors.email && (
                                <p className="text-red-400 text-sm mt-1 flex gap-1">
                                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                                    {errors.email}
                                </p>
                            )}
                        </div>

                        {/* Phone Number Field */}
                        <div>
                            <label htmlFor="phone" className="block text-sm font-semibold text-slate-200 mb-2">
                                Phone Number <span className="text-red-400">*</span>
                            </label>
                            <div className="relative">
                                <input
                                    id="phone"
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handlePhoneChange}
                                    placeholder="+91 98765 43210"
                                    className={`w-full px-4 py-3 rounded-lg border-2 transition-all focus:outline-none ${errors.phone
                                            ? 'border-red-500/50 bg-red-900/20 text-white'
                                            : 'border-slate-600/50 bg-slate-700/30 text-white focus:border-cyan-500'
                                        }`}
                                    disabled={localSaveStatus === 'saving'}
                                    autoComplete="tel"
                                />
                            </div>
                            <p className="text-slate-400 text-xs mt-1">
                                Format: +91 followed by 10 digits (starting with 6-9)
                            </p>
                            {errors.phone && (
                                <p className="text-red-400 text-sm mt-1 flex gap-1">
                                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                                    {errors.phone}
                                </p>
                            )}
                        </div>

                        {/* Success Message */}
                        {localSaveStatus === 'saved' && (
                            <div className="p-3 bg-green-900/30 border border-green-500/50 rounded-lg flex gap-3 items-start">
                                <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                                <p className="text-green-200 text-sm">Profile updated successfully!</p>
                            </div>
                        )}

                        {/* Form Actions */}
                        <div className="flex gap-3 pt-4">
                            <button
                                type="button"
                                onClick={onClose}
                                disabled={localSaveStatus === 'saving'}
                                className="flex-1 px-4 py-3 rounded-lg border border-slate-600 text-slate-200 font-semibold hover:bg-slate-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={localSaveStatus === 'saving'}
                                className="flex-1 px-4 py-3 rounded-lg bg-gradient-to-r from-blue-600 to-cyan-600 text-white font-semibold hover:from-blue-700 hover:to-cyan-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                {localSaveStatus === 'saving' ? (
                                    <>
                                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        Saving...
                                    </>
                                ) : (
                                    <>
                                        <Check className="w-4 h-4" />
                                        Save Changes
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}
