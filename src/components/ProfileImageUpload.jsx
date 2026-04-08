import React, { useRef } from 'react';
import { validation } from '../utils/profileValidation';

/**
 * ProfileImageUpload Component
 * Handles profile photo upload with preview and deletion
 * 
 * @param {string} imageUrl - Current image URL or base64 data
 * @param {function} onImageChange - Callback when image is changed
 * @param {function} onImageRemove - Callback when image is removed
 * @param {string} userName - User name for alt text
 */
const ProfileImageUpload = ({ imageUrl, onImageChange, onImageRemove, userName = 'User' }) => {
    const fileInputRef = useRef(null);
    const [error, setError] = React.useState('');
    const [loading, setLoading] = React.useState(false);

    /**
     * Handle file selection
     */
    const handleFileSelect = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Validate file
        const validation_result = validation.validateImageFile(file);
        if (!validation_result.isValid) {
            setError(validation_result.error);
            return;
        }

        setLoading(true);
        setError('');

        try {
            // Read file as data URL for preview and storage
            const reader = new FileReader();
            reader.onload = (event) => {
                const imageData = event.target?.result;
                if (imageData) {
                    onImageChange(imageData);
                    setError('');
                }
            };
            reader.onerror = () => {
                setError('Failed to read image file');
            };
            reader.readAsDataURL(file);
        } catch (err) {
            setError('Error uploading image. Please try again.');
            console.error('Image upload error:', err);
        } finally {
            setLoading(false);
            // Reset input so same file can be selected again
            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }
        }
    };

    /**
     * Trigger file input click
     */
    const handleUploadClick = () => {
        fileInputRef.current?.click();
    };

    /**
     * Handle image removal
     */
    const handleRemoveImage = (e) => {
        e.stopPropagation();
        onImageRemove();
        setError('');
    };

    // Default avatar if no image
    const defaultAvatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(userName)}&background=0D8ABC&color=fff&size=200`;
    const displayImage = imageUrl || defaultAvatar;

    return (
        <div className="flex flex-col items-center gap-4">
            {/* Profile Image Container */}
            <div className="relative">
                {/* Image Display */}
                <img
                    src={displayImage}
                    alt={`${userName}'s profile`}
                    className="w-32 h-32 rounded-full object-cover border-4 border-blue-200 shadow-lg"
                />

                {/* Upload Button - Camera Icon */}
                <button
                    type="button"
                    onClick={handleUploadClick}
                    disabled={loading}
                    className="absolute bottom-0 right-0 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white p-2 rounded-full shadow-md transition duration-200 flex items-center justify-center"
                    title="Upload profile photo"
                >
                    {loading ? (
                        <svg className="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                    ) : (
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                    )}
                </button>

                {/* Remove Button - Trash Icon (only if image exists) */}
                {imageUrl && (
                    <button
                        type="button"
                        onClick={handleRemoveImage}
                        disabled={loading}
                        className="absolute top-0 right-0 bg-red-600 hover:bg-red-700 disabled:bg-red-400 text-white p-2 rounded-full shadow-md transition duration-200 flex items-center justify-center"
                        title="Remove profile photo"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3m6 0h-12" />
                        </svg>
                    </button>
                )}
            </div>

            {/* Hidden File Input */}
            <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
                disabled={loading}
            />

            {/* Upload Text */}
            <div className="text-center text-sm text-gray-600">
                <p className="font-medium text-gray-900">{userName}</p>
                <p className="text-xs text-gray-500">Click camera icon to upload photo</p>
                {!imageUrl && (
                    <p className="text-xs text-gray-400 mt-1">JPG, PNG, GIF, or WebP (Max 5MB)</p>
                )}
            </div>

            {/* Error Message */}
            {error && (
                <div className="w-full bg-red-50 border border-red-200 rounded-lg p-3">
                    <p className="text-sm text-red-700 flex items-start gap-2">
                        <svg className="w-4 h-4 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                        </svg>
                        {error}
                    </p>
                </div>
            )}
        </div>
    );
};

export default ProfileImageUpload;
