/**
 * Date formatting utility that formats dates according to user preferences
 * Supports multiple date formats: MM/DD/YYYY, DD/MM/YYYY, YYYY-MM-DD, etc.
 */

/**
 * Format a date according to the specified format pattern
 * @param {Date|string|number|Timestamp} dateInput - The date to format (can be Date, ISO string, timestamp, or Firestore Timestamp)
 * @param {string} format - The format pattern (e.g., 'MM/DD/YYYY', 'DD/MM/YYYY', 'YYYY-MM-DD')
 * @returns {string} - Formatted date string
 */
export const formatDate = (dateInput, format = 'MM/DD/YYYY') => {
  try {
    if (!dateInput) return 'N/A';

    let date;

    // Handle Firestore Timestamp
    if (dateInput && typeof dateInput.toDate === 'function') {
      date = dateInput.toDate();
    }
    // Handle Firestore Timestamp with seconds property
    else if (dateInput && typeof dateInput.seconds === 'number') {
      date = new Date(dateInput.seconds * 1000);
    }
    // Handle ISO string or date string
    else if (typeof dateInput === 'string') {
      date = new Date(dateInput);
    }
    // Handle timestamp number
    else if (typeof dateInput === 'number') {
      date = new Date(dateInput);
    }
    // Already a Date object
    else if (dateInput instanceof Date) {
      date = dateInput;
    }
    else {
      return 'N/A';
    }

    // Validate date
    if (isNaN(date.getTime())) {
      return 'N/A';
    }

    // Extract date components
    const day = date.getDate();
    const month = date.getMonth() + 1; // getMonth() returns 0-11
    const year = date.getFullYear();

    // Format according to pattern
    const dayStr = day.toString().padStart(2, '0');
    const monthStr = month.toString().padStart(2, '0');
    const yearStr = year.toString();

    switch (format) {
      case 'MM/DD/YYYY':
        return `${monthStr}/${dayStr}/${yearStr}`;
      case 'DD/MM/YYYY':
        return `${dayStr}/${monthStr}/${yearStr}`;
      case 'YYYY-MM-DD':
        return `${yearStr}-${monthStr}-${dayStr}`;
      case 'DD-MM-YYYY':
        return `${dayStr}-${monthStr}-${yearStr}`;
      case 'MM-DD-YYYY':
        return `${monthStr}-${dayStr}-${yearStr}`;
      case 'YYYY/MM/DD':
        return `${yearStr}/${monthStr}/${dayStr}`;
      case 'DD/MM/YY':
        return `${dayStr}/${monthStr}/${yearStr.slice(-2)}`;
      case 'MM/DD/YY':
        return `${monthStr}/${dayStr}/${yearStr.slice(-2)}`;
      default:
        // Default to MM/DD/YYYY if format not recognized
        return `${monthStr}/${dayStr}/${yearStr}`;
    }
  } catch (error) {
    console.error('Error formatting date:', error);
    return 'N/A';
  }
};

/**
 * Format a date string (already in YYYY-MM-DD format) to user's preferred format
 * Useful for formatting dates from input fields
 * @param {string} dateString - Date string in YYYY-MM-DD format (from input type="date")
 * @param {string} format - The format pattern
 * @returns {string} - Formatted date string
 */
export const formatDateString = (dateString, format = 'MM/DD/YYYY') => {
  if (!dateString) return '';
  
  try {
    // Parse YYYY-MM-DD format
    const [year, month, day] = dateString.split('-');
    if (!year || !month || !day) return dateString;

    const dayStr = day.padStart(2, '0');
    const monthStr = month.padStart(2, '0');
    const yearStr = year;

    switch (format) {
      case 'MM/DD/YYYY':
        return `${monthStr}/${dayStr}/${yearStr}`;
      case 'DD/MM/YYYY':
        return `${dayStr}/${monthStr}/${yearStr}`;
      case 'YYYY-MM-DD':
        return dateString; // Already in this format
      case 'DD-MM-YYYY':
        return `${dayStr}-${monthStr}-${yearStr}`;
      case 'MM-DD-YYYY':
        return `${monthStr}-${dayStr}-${yearStr}`;
      case 'YYYY/MM/DD':
        return `${yearStr}/${monthStr}/${dayStr}`;
      case 'DD/MM/YY':
        return `${dayStr}/${monthStr}/${yearStr.slice(-2)}`;
      case 'MM/DD/YY':
        return `${monthStr}/${dayStr}/${yearStr.slice(-2)}`;
      default:
        return `${monthStr}/${dayStr}/${yearStr}`;
    }
  } catch (error) {
    console.error('Error formatting date string:', error);
    return dateString;
  }
};

