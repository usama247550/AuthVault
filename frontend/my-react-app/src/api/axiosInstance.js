/**
 * Axios Instance Configuration
 * Handles API requests with proper base URL for dev and production environments
 * 
 * Development: Uses Vite proxy configured in vite.config.js
 * Production: Uses VITE_API_URL environment variable
 */

import axios from "axios";

// Determine the base URL
const getBaseURL = () => {
  // In production, use the environment variable
  if (import.meta.env.PROD) {
    return import.meta.env.VITE_API_URL || "";
  }

  // In development, use relative path (Vite will proxy to backend)
  return "";
};

const axiosInstance = axios.create({
  baseURL: getBaseURL(),
  withCredentials: true, // Include cookies in requests
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Request interceptor
 * Automatically attach credentials to requests
 */
axiosInstance.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

/**
 * Response interceptor
 * Handle common error scenarios
 */
axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // Handle 401 (Unauthorized) - likely token expired
    if (error.response?.status === 401) {
      // Optional: Clear auth state, redirect to login, etc.
      console.warn("Unauthorized - Token may have expired");
    }

    return Promise.reject(error);
  },
);

export default axiosInstance;
