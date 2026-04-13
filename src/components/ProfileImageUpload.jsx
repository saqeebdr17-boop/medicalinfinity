import React, { useRef } from 'react';
import { validation } from '../utils/profileValidation';
import ConfirmDialog from './ConfirmDialog';

/**
 * ProfileImageUpload Component - Production Level
 * Handles profile photo upload with preview, deletion, and confirmation
 */
const ProfileImageUpload = ({ imageUrl, onImageChange, onImageRemove, userName = 'User' }) => {
    const fileInputRef = useRef(null);
    const [error, setError] = React.useState('');
    const [loading, setLoading] = React.useState(false);
    const [showDeleteConfirm, setShowDeleteConfirm] = React.useState(false);
    const [hoveredButton, setHoveredButton] = React.useState(null);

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
     * Handle image removal with confirmation
     */
    const handleRemoveImage = (e) => {
        e.stopPropagation();
        setShowDeleteConfirm(true);
    };

    const confirmRemoveImage = () => {
        onImageRemove();
        setShowDeleteConfirm(false);
        setError('');
    };

    // Default avatar if no image
    const defaultAvatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(userName)}&background=0D8ABC&color=fff&size=200`;
    const displayImage = imageUrl || defaultAvatar;

    return (
        <>
            <div className="flex flex-col items-center gap-6">
                {/* Profile Image Container */}
                <div className="relative group">
                    {/* Image Display with Professional Styling */}
                    <div className="relative">
                        <img
                            src={displayImage}
                            alt={`${userName}'s profile`}
                            className="w-48 h-48 rounded-full object-cover border-4 border-slate-600 shadow-2xl ring-4 ring-slate-800 transition-all duration-300 group-hover:ring-blue-500/50"
                        />
                        
                        {/* Image Overlay on Hover */}
                        <div className="absolute inset-0 rounded-full bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
                    </div>

                    {/* Upload Button - Floating */}
                    <button
                        type="button"
                        onClick={handleUploadClick}
                        disabled={loading}
                        onMouseEnter={() => setHoveredButton('upload')}
                        onMouseLeave={() => setHoveredButton(null)}
                        className="absolute bottom-0 right-0 bg-gradient-to-br from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 disabled:from-blue-400 disabled:to-cyan-400 text-white p-3.5 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-125 flex items-center justify-center group/btn border-4 border-slate-800"
                        title="Upload profile photo"
                    >
                        {loading ? (
                            <svg className="w-6 h-6 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </svg>
                        ) : (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                        )}
                        
                        {/* Tooltip */}
                        {hoveredButton === 'upload' && !loading && (
                            <div className="absolute bottom-full mb-3 bg-slate-900 text-white text-xs py-2 px-3 rounded-lg whitespace-nowrap shadow-lg border border-slate-700 animate-fade-in">
                                Change Photo
                            </div>
                        )}
                    </button>

                    {/* Remove Button - Floating (only if image exists) */}
                    {imageUrl && (
                        <button
                            type="button"
                            onClick={handleRemoveImage}
                            disabled={loading}
                            onMouseEnter={() => setHoveredButton('remove')}
                            onMouseLeave={() => setHoveredButton(null)}
                            className="absolute top-0 right-0 bg-gradient-to-br from-rose-500 to-red-600 hover:from-rose-600 hover:to-red-700 disabled:from-rose-400 disabled:to-red-500 text-white p-3.5 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-125 flex items-center justify-center group/btn border-4 border-slate-800"
                            title="Remove profile photo"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3m6 0h-12" />
                            </svg>
                            
                            {/* Tooltip */}
                            {hoveredButton === 'remove' && !loading && (
                                <div className="absolute bottom-full mb-3 bg-slate-900 text-white text-xs py-2 px-3 rounded-lg whitespace-nowrap shadow-lg border border-slate-700 animate-fade-in">
                                    Remove Photo
                                </div>
                            )}
                        </button>
                    )}
                </div>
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

            {/* Error Message */}
            {error && (
                <div className="w-full bg-rose-950/40 border border-rose-900/50 rounded-lg p-3.5 animate-shake">
                    <p className="text-sm text-rose-400 flex items-start gap-2">
                        <svg className="w-5 h-5 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                        </svg>
                        <span className="font-medium">{error}</span>
                    </p>
                </div>
            )}

            {/* Confirmation Dialog */}
            <ConfirmDialog
                isOpen={showDeleteConfirm}
                type="danger"
                title="Remove Profile Photo?"
                message="This action will permanently delete your current profile photo. You can always upload a new one later."
                confirmText="Remove Photo"
                cancelText="Keep Photo"
                onConfirm={confirmRemoveImage}
                onCancel={() => setShowDeleteConfirm(false)}
            />
        </>
    );
};

export default ProfileImageUpload;
