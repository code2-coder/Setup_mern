import axios from 'axios';

// Centralized API configuration from environment variables with fallback
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  timeout: 8000, // 8 seconds timeout limit
  headers: {
    'Content-Type': 'application/json'
  }
});

// Configure interceptors to normalize response payloads and error handling
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    const errorResponse = {
      message: 'Unable to contact the server. Make sure the backend is running.',
      status: null,
      data: null
    };

    if (error.response) {
      // Server responded with non-2xx code
      errorResponse.status = error.response.status;
      errorResponse.data = error.response.data;
      errorResponse.message = error.response.data?.message || `Server Error (${error.response.status})`;
    } else if (error.request) {
      // Request made but no response received (CORS issues, server down)
      errorResponse.message = 'No response received from the API server. Check CORS configuration or network.';
    } else {
      // Error in setup
      errorResponse.message = error.message;
    }

    return Promise.reject(errorResponse);
  }
);

export default api;
export { API_URL };
