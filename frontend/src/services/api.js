import axios from 'axios';

let API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
if (import.meta.env.VITE_API_URL && !import.meta.env.VITE_API_URL.endsWith('/api')) {
    API_URL = `${import.meta.env.VITE_API_URL.replace(/\/$/, '')}/api`;
}

const api = axios.create({
    baseURL: API_URL,
    headers: { 'Content-Type': 'application/json' }
});

// Attach JWT token to every request if present
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// Auth
export const registerUser = (data) => api.post('/auth/register', data);
export const loginUser = (data) => api.post('/auth/login', data);
export const getMe = () => api.get('/auth/me');

// Users
export const getUserProfile = () => api.get('/users/me');
export const updateUserProfile = (data) => api.put('/users/me', data);

// Bookings
export const createBooking = (data) => api.post('/bookings', data);
export const getMyBookings = () => api.get('/bookings/my-bookings');
export const getBookingById = (id) => api.get(`/bookings/${id}`);
export const cancelBooking = (id) => api.put(`/bookings/${id}/cancel`);

// Admin
export const adminGetAllUsers = () => api.get('/admin/users');
export const adminGetAllBookings = () => api.get('/admin/bookings');
export const adminUpdateBookingStatus = (id, status) => api.put(`/admin/bookings/${id}/status`, { status });
export const getAdminDashboardStats = () => api.get('/admin/dashboard');

// Packages
export const getPackages = () => api.get('/packages');
export const getPackageById = (id) => api.get(`/packages/${id}`);
export const adminCreatePackage = (data) => api.post('/admin/packages', data);
export const adminUpdatePackage = (id, data) => api.put(`/admin/packages/${id}`, data);
export const adminDeletePackage = (id) => api.delete(`/admin/packages/${id}`);

// Locations
export const getLocations = () => api.get('/locations');
export const getLocationById = (id) => api.get(`/locations/${id}`);
export const adminCreateLocation = (data) => api.post('/admin/locations', data);
export const adminUpdateLocation = (id, data) => api.put(`/admin/locations/${id}`, data);
export const adminDeleteLocation = (id) => api.delete(`/admin/locations/${id}`);

export default api;
