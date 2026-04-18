/**
 * Phone Number Validation Utilities
 * Handles validation for Indian phone numbers in +91XXXXXXXXXX format
 */

/**
 * Validate Indian phone number
 * Accepts format: +91 followed by 10 digits
 * Also accepts: +919876543210 or +91 98765 43210 or +91 987654 3210 etc.
 * @param {string} phone - Phone number to validate
 * @returns {Object} { isValid: bool, error: string }
 */
export const validateIndianPhone = (phone) => {
    if (!phone) {
        return { isValid: false, error: 'Phone number is required' };
    }

    // Remove all spaces and hyphens for processing
    const cleanPhone = phone.replace(/[\s\-()]/g, '');

    // Check if starts with +91 or 91
    if (!cleanPhone.startsWith('+91') && !cleanPhone.startsWith('91')) {
        return { isValid: false, error: 'Phone number must start with +91' };
    }

    // Extract digits only (remove country code)
    let digits;
    if (cleanPhone.startsWith('+91')) {
        digits = cleanPhone.slice(3); // Remove +91
    } else if (cleanPhone.startsWith('91')) {
        digits = cleanPhone.slice(2); // Remove 91
    }

    // Check if exactly 10 digits
    if (!/^\d{10}$/.test(digits)) {
        return { isValid: false, error: 'Phone number must have exactly 10 digits after country code' };
    }

    // Validate first digit is not 0 (valid Indian mobile numbers start with 6-9)
    if (!/^[6-9]/.test(digits)) {
        return { isValid: false, error: 'Phone number must start with 6, 7, 8, or 9' };
    }

    return { isValid: true, error: null };
};

/**
 * Format phone number to standard Indian format
 * Converts input to: +91 XXXXX XXXXX
 * @param {string} phone - Phone number to format
 * @returns {string} Formatted phone number
 */
export const formatIndianPhone = (phone) => {
    // Remove all non-digit characters except +
    let cleaned = phone.replace(/[^\d+]/g, '');

    // Remove + if present and extract digits
    const digits = cleaned.replace(/\D/g, '');

    if (digits.length < 10) {
        return phone; // Return original if not enough digits
    }

    // Take last 10 digits
    const lastTenDigits = digits.slice(-10);

    // Format as +91 XXXXX XXXXX
    return `+91 ${lastTenDigits.slice(0, 5)} ${lastTenDigits.slice(5)}`;
};

/**
 * Get clean phone number (digits only, no formatting)
 * @param {string} phone - Phone number to clean
 * @returns {string} Clean phone number
 */
export const getCleanPhone = (phone) => {
    return phone.replace(/\D/g, '');
};

/**
 * Get phone number with proper country code
 * @param {string} phone - Phone number
 * @returns {string} Phone with +91 prefix
 */
export const getPhoneWithCountryCode = (phone) => {
    const digits = getCleanPhone(phone);
    if (digits.length === 10) {
        return `+91${digits}`;
    } else if (digits.length === 12 && digits.startsWith('91')) {
        return `+${digits}`;
    }
    return phone;
};

/**
 * Check if phone number is in valid Indian format
 * @param {string} phone - Phone number to check
 * @returns {boolean}
 */
export const isValidIndianPhone = (phone) => {
    const result = validateIndianPhone(phone);
    return result.isValid;
};

/**
 * Generate a sample Indian phone number for demonstration
 * @returns {string} Sample phone number
 */
export const generateSampleIndianPhone = () => {
    const operators = ['98', '99', '97', '96', '95', '94', '93', '92', '91', '90'];
    const operator = operators[Math.floor(Math.random() * operators.length)];
    const remaining = Math.random().toString().slice(2, 10);
    return `+91${operator}${remaining}`;
};

export default {
    validateIndianPhone,
    formatIndianPhone,
    getCleanPhone,
    getPhoneWithCountryCode,
    isValidIndianPhone,
    generateSampleIndianPhone,
};
