import { auth } from '../firebase';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';
const IS_DEV = import.meta.env.DEV;

/**
 * Get Firebase ID token for authentication (helper function)
 */
const getAuthToken = async () => {
  const user = auth.currentUser;
  if (!user) {
    throw new Error('User not authenticated');
  }
  return await user.getIdToken();
};

/**
 * Make API request to backend
 */
const apiRequest = async (endpoint, options = {}) => {
  try {
    // Make token optional - don't require for public endpoints
    let token = null;
    try {
      token = await getAuthToken();
    } catch (error) {
      // If no token available (public endpoint), continue without it
      if (options.requireAuth) {
        throw error;
      }
    }
    
    const headers = {
      'Content-Type': 'application/json',
      ...options.headers,
    };
    
    // Only add Authorization header if token is available
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
    
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    });

    let data;
    try {
      data = await response.json();
    } catch (e) {
      // If response is not JSON, use status text
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    if (!response.ok) {
      const errorMessage = data.message || data.error || `API Error: ${response.statusText}`;
      
      // Suppress console errors for 404 on /users/profile (expected for new users)
      const suppressError = response.status === 404 && endpoint === '/users/profile';
      
      if (!suppressError) {
        console.error('API Error Response:', {
          status: response.status,
          statusText: response.statusText,
          data,
        });
      }
      
      // For 404 on /users/profile, throw a special error that can be caught silently
      if (suppressError) {
        const silentError = new Error(errorMessage);
        silentError.isSilent = true; // Mark as silent error
        throw silentError;
      }
      
      throw new Error(errorMessage);
    }

    return data;
  } catch (error) {
    // Handle network errors (ERR_NAME_NOT_RESOLVED, etc.)
    if (error.name === 'TypeError' && error.message.includes('Failed to fetch')) {
      console.error('Network Error: Backend server may not be running or accessible');
      throw new Error(
        IS_DEV
          ? 'Cannot connect to server. Please make sure the backend is running on http://localhost:5000'
          : 'Cannot connect to server. Please try again in a moment.'
      );
    }
    
    // Suppress console errors for silent errors (404 on /users/profile)
    if (error.isSilent) {
      // Don't log - silently rethrow
      throw error;
    }
    
    // Suppress console errors for 404 on /users/profile (expected for new users)
    const suppressError = error.message && (
      error.message.includes('User profile not found') ||
      error.message.includes('404') && endpoint === '/users/profile'
    );
    
    if (!suppressError) {
      console.error('API Request Error:', error);
    }
    
    throw error;
  }
};

/**
 * Make public API request (no auth token required)
 */
const publicApiRequest = async (endpoint, options = {}) => {
  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    let data;
    try {
      data = await response.json();
    } catch (e) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    if (!response.ok) {
      const errorMessage = data.message || data.error || `API Error: ${response.statusText}`;
      console.error('API Error Response:', {
        status: response.status,
        statusText: response.statusText,
        data,
      });
      throw new Error(errorMessage);
    }

    return data;
  } catch (error) {
    if (error.name === 'TypeError' && error.message.includes('Failed to fetch')) {
      console.error('Network Error: Backend server may not be running or accessible');
      throw new Error(
        IS_DEV
          ? 'Cannot connect to server. Please make sure the backend is running on http://localhost:5000'
          : 'Cannot connect to server. Please try again in a moment.'
      );
    }
    
    console.error('API Request Error:', error);
    throw error;
  }
};

/**
 * API methods for different resources
 */
export const api = {
  // Clients
  clients: {
    getAll: () => apiRequest('/clients'),
    getById: (id) => apiRequest(`/clients/${id}`),
    create: (data) => apiRequest('/clients', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
    update: (id, data) => apiRequest(`/clients/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
    delete: (id) => apiRequest(`/clients/${id}`, {
      method: 'DELETE',
    }),
  },

  // Cases
  cases: {
    getAll: (params = {}) => {
      const queryString = new URLSearchParams(params).toString();
      return apiRequest(`/cases${queryString ? `?${queryString}` : ''}`);
    },
    getById: (id) => apiRequest(`/cases/${id}`),
    create: (data) => apiRequest('/cases', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
    update: (id, data) => apiRequest(`/cases/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
    delete: (id) => apiRequest(`/cases/${id}`, {
      method: 'DELETE',
    }),
  },

  // Reminders
  reminders: {
    getAll: (params = {}) => {
      const queryString = new URLSearchParams(params).toString();
      return apiRequest(`/reminders${queryString ? `?${queryString}` : ''}`);
    },
    getById: (id) => apiRequest(`/reminders/${id}`),
    create: (data) => apiRequest('/reminders', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
    update: (id, data) => apiRequest(`/reminders/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
    delete: (id) => apiRequest(`/reminders/${id}`, {
      method: 'DELETE',
    }),
  },

  // Auth
  auth: {
    // Require auth token to prevent abuse; backend also validates email matches token user
    sendWelcomeEmail: (data) => apiRequest('/auth/welcome-email', {
      method: 'POST',
      body: JSON.stringify(data),
      requireAuth: true,
    }),
    sendFeedback: (data) => publicApiRequest('/auth/feedback', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  },

  // Users
  users: {
    getProfile: () => apiRequest('/users/profile'),
    updateProfile: (data) => apiRequest('/users/profile', {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  },

  // Uploads
  uploads: {
    uploadFile: async (file, documentId) => {
      const token = await getAuthToken();
      const formData = new FormData();
      formData.append('file', file);
      if (documentId) {
        formData.append('documentId', documentId);
      }
      
      const response = await fetch(`${API_BASE_URL}/uploads/upload-file`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await response.json();
      
      if (!response.ok) {
        const errorMessage = data.message || data.error || 'Upload failed';
        console.error('Upload Error Response:', {
          status: response.status,
          statusText: response.statusText,
          data,
        });
        throw new Error(errorMessage);
      }

      return data;
    },
    saveFile: (data) => apiRequest('/uploads/save-file', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  },

  // Documents
  documents: {
    getAll: () => apiRequest('/documents'),
    getById: (id) => apiRequest(`/documents/${id}`),
    create: (data) => apiRequest('/documents', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
    update: (id, data) => apiRequest(`/documents/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
    delete: (id) => apiRequest(`/documents/${id}`, {
      method: 'DELETE',
    }),
  },

  // Templates
  templates: {
    getAll: () => apiRequest('/templates'),
    getById: (id) => apiRequest(`/templates/${id}`),
    create: (data) => apiRequest('/templates', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
    update: (id, data) => apiRequest(`/templates/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
    delete: (id) => apiRequest(`/templates/${id}`, {
      method: 'DELETE',
    }),
  },
};

export default api;

