/**
 * Validation utilities for profile form
 */

export const validation = {
    /**
     * Validate email format
     */
    validateEmail: (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return {
            isValid: emailRegex.test(email),
            error: emailRegex.test(email) ? '' : 'Please enter a valid email address'
        };
    },

    /**
     * Validate name (minimum 2 characters)
     */
    validateName: (name) => {
        const isValid = name.trim().length >= 2;
        return {
            isValid,
            error: isValid ? '' : 'Name must be at least 2 characters'
        };
    },

    /**
     * Validate India phone number format (+91 followed by 10 digits)
     * Returns validation result with formatted phone number
     */
    validateIndiaPhone: (phone) => {
        // Remove all non-numeric characters
        const cleanPhone = phone.replace(/\D/g, '');

        // Check if it has exactly 10 digits
        const isValid = cleanPhone.length === 10;

        // Format as +91 XXXX XXXX XX
        let formatted = '';
        if (cleanPhone.length > 0) {
            const part1 = cleanPhone.slice(0, 4);
            const part2 = cleanPhone.slice(4, 8);
            const part3 = cleanPhone.slice(8, 10);
            formatted = `+91 ${part1} ${part2} ${part3}`.trim();
        }

        return {
            isValid,
            formatted,
            error: isValid ? '' : 'Phone number must be exactly 10 digits',
            digitsOnly: cleanPhone
        };
    },

    /**
     * Validate image file
     */
    validateImageFile: (file) => {
        const maxSize = 5 * 1024 * 1024; // 5MB
        const allowedTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];

        if (!file) {
            return {
                isValid: false,
                error: 'No file selected'
            };
        }

        if (!allowedTypes.includes(file.type)) {
            return {
                isValid: false,
                error: 'Only JPG, PNG, GIF, and WebP images are allowed'
            };
        }

        if (file.size > maxSize) {
            return {
                isValid: false,
                error: 'Image size must be less than 5MB'
            };
        }

        return {
            isValid: true,
            error: ''
        };
    }
};

export default validation;
