/**
 * Utility Functions for CompressionLab Pro
 * Group 14 - ATAP Bauchi Computer Science Research
 */

/**
 * Generate unique ID
 */
function generateId() {
    return 'id-' + Math.random().toString(36).substr(2, 9) + '-' + Date.now();
}

/**
 * Deep clone object
 */
function deepClone(obj) {
    if (obj === null || typeof obj !== 'object') return obj;
    if (obj instanceof Date) return new Date(obj.getTime());
    if (obj instanceof Array) return obj.map(item => deepClone(item));
    
    const cloned = {};
    for (const key in obj) {
        if (obj.hasOwnProperty(key)) {
            cloned[key] = deepClone(obj[key]);
        }
    }
    return cloned;
}

/**
 * Format timestamp
 */
function formatTimestamp(date = new Date()) {
    return date.toISOString().replace('T', ' ').substr(0, 19);
}

/**
 * Validate email
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Get research metadata
 */
function getResearchMetadata() {
    return {
        institution: 'Abubakar Tatar Ali Polytechnic Bauchi',
        group: 'Group 14 ND2 Computer Science',
        supervisor: 'Sir. Hussaini Dan Azumi',
        leadDeveloper: 'Suleiman Alhaji Sani',
        studentId: '23/511B/0064',
        timestamp: formatTimestamp(),
        version: '1.0.0'
    };
}

// Export utilities
window.Utils = {
    generateId,
    deepClone,
    formatTimestamp,
    isValidEmail,
    getResearchMetadata
};
