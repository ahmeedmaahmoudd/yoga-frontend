/**
 * API service for fetching data from the yoga-me API
 */
const API_BASE_URL = 'https://yoga-me.onrender.com';

/**
 * Generic fetch function to handle API requests
 * @param {string} endpoint - API endpoint path (without base URL)
 * @param {Object} options - Fetch options
 * @param {string} baseUrl - Base URL to use (default: API_BASE_URL)
 * @returns {Promise<any>} - Promise with response data
 */
export async function fetchData(endpoint, options = {}, baseUrl = API_BASE_URL) {
  try {
    const url = `${baseUrl}/${endpoint}`;
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        ...options.headers
      },
      ...options
    });
    
    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error(`Error fetching ${endpoint}:`, error);
    throw error;
  }
}

/**
 * Get all teachers
 * @returns {Promise<Array>} - Promise with array of teacher objects
 */
export async function getTeachers() {
  return fetchData('teachers');
}

/**
 * Get details for a specific teacher
 * @param {number} id - Teacher ID
 * @returns {Promise<Object>} - Promise with teacher details
 */
export async function getTeacherDetails(id) {
  return fetchData(`teachers/${id}`);
}

/**
 * Get all activities
 * @returns {Promise<Array>} - Promise with array of activity objects
 */
export async function getActivities() {
  return fetchData('activities');
}

/**
 * Get all highilghted activities
 * @returns {Promise<Array>} - Promise with array of activity objects
 */
export async function getHighlightedActivities() {
  return fetchData('activities/highlighted/');
}

/**
 * Get details for a specific activity
 * @param {number} id - Activity ID
 * @returns {Promise<Object>} - Promise with activity details
 */
export async function getActivityDetails(id) {
  return fetchData(`activities/${id}`);
}

/**
 * Get all activity types
 * @returns {Promise<Array>} - Promise with array of activity type objects
 */
export async function getActivityTypes() {
  return fetchData('activity-types');
}

/**
 * Get details for a specific activity type
 * @param {number} id - Activity Type ID
 * @returns {Promise<Object>} - Promise with activity type details
 */
export async function getActivityTypeDetails(id) {
  return fetchData(`activity-types/${id}`);
}

/**
 * Create a new booking
 * @param {Object} bookingData - Booking data
 * @returns {Promise<Object>} - Promise with created booking
 */
export async function createBooking(bookingData) {
  return fetchData('bookings', {
    method: 'POST',
    body: JSON.stringify(bookingData)
  });
}

/**
 * Subscribe to newsletter
 * @param {string} email - Email address
 * @returns {Promise<Object>} - Promise with subscription result
 */
export async function subscribeToNewsletter(email) {
  return fetchData('newsletter/subscribe', {
    method: 'POST',
    body: JSON.stringify({ email })
  });
}

/**
 * Format error message for user display
 * @param {Error} error - Error object
 * @returns {string} - Formatted error message
 */
export function handleApiError(error) {
  if (error.response) {
    const status = error.response.status;
    
    if (status === 400) {
      return 'Invalid request. Please check your input and try again.';
    } else if (status === 401) {
      return 'Authentication required. Please log in and try again.';
    } else if (status === 403) {
      return 'You do not have permission to perform this action.';
    } else if (status === 404) {
      return 'The requested resource could not be found.';
    } else if (status === 429) {
      return 'Too many requests. Please try again later.';
    } else if (status >= 500) {
      return 'Server error. Please try again later.';
    }
    
    return error.message || 'An error occurred. Please try again.';
  } else {
    return 'Network error. Please check your internet connection and try again.';
  }
}

export default {
  fetchData,
  getTeachers,
  getTeacherDetails,
  getActivities,
  getActivityDetails,
  getActivityTypes,
  getActivityTypeDetails,
  createBooking,
  subscribeToNewsletter,
  handleApiError
};