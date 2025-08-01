
import axios from 'axios';
import { toast } from 'sonner';

// Create an axios instance with the base URL pointing to your backend
const API_BASE_URL = 'http://localhost:8080/api'; // Change this to match your Spring Boot API URL

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add interceptor to handle authorization
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Add response interceptor to handle common errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle database connection errors
    if (error.response) {
      // The request was made and the server responded with a status code
      // that falls out of the range of 2xx
      if (error.response.status === 500) {
        toast.error('Database connection error. Please try again later.');
      } else if (error.response.status === 401) {
        toast.error('Authentication required. Please log in again.');
        // Optional: Redirect to login page
        // window.location.href = '/login';
      } else if (error.response.status === 403) {
        toast.error('You don\'t have permission to access this resource.');
      }
    } else if (error.request) {
      // The request was made but no response was received
      toast.error('No response from server. Please check your connection.');
    } else {
      // Something happened in setting up the request that triggered an Error
      toast.error('Error setting up request. Please try again.');
    }
    return Promise.reject(error);
  }
);

// Vehicle API functions
export const vehicleApi = {
  getAll: () => api.get('/vehicles'),
  getById: (id: string) => api.get(`/vehicles/${id}`),
  getByType: (type: 'car' | 'tractor') => api.get(`/vehicles?type=${type}`),
  getFeatured: () => api.get('/vehicles/featured'),
};

// Auth API functions
export const authApi = {
  login: (email: string, password: string) => 
    api.post('/auth/login', { email, password }),
  register: (userData: any) => 
    api.post('/auth/register', userData),
};

export default api;
