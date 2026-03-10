import apiClient from './client';

// Auth APIs
export const authAPI = {
  register: (data) => apiClient.post('/auth/register', data),
  login: (data) => apiClient.post('/auth/login', data),
  google: (data) => apiClient.post('/auth/google', data),
  forgotPassword: (data) => apiClient.post('/auth/forgot-password', data),
  resetPassword: (data) => apiClient.post('/auth/reset-password', data),
  getProfile: () => apiClient.get('/auth/profile')
};

// Service APIs
export const serviceAPI = {
  getAllServices: () => apiClient.get('/services'),
  getServiceById: (id) => apiClient.get(`/services/${id}`),
  createService: (data) => apiClient.post('/services', data),
  updateService: (id, data) => apiClient.put(`/services/${id}`, data),
  deleteService: (id) => apiClient.delete(`/services/${id}`)
};

// Booking APIs
export const bookingAPI = {
  createBooking: (data) => apiClient.post('/bookings', data),
  getUserBookings: () => apiClient.get('/bookings'),
  getBookingById: (id) => apiClient.get(`/bookings/${id}`),
  cancelBooking: (id) => apiClient.delete(`/bookings/${id}`)
};

// Admin APIs
export const adminAPI = {
  getAllBookings: (params) => apiClient.get('/admin/bookings', { params }),
  updateBookingStatus: (id, data) => apiClient.put(`/admin/bookings/${id}`, data),
  getAllUsers: () => apiClient.get('/admin/users'),
  deleteUser: (id) => apiClient.delete(`/admin/users/${id}`),
  getDashboardStats: () => apiClient.get('/admin/stats'),
  getContactMessages: () => apiClient.get('/contact'),
  markMessageRead: (id) => apiClient.put(`/contact/${id}/read`),
  deleteMessage: (id) => apiClient.delete(`/contact/${id}`)
};

// Contact APIs
export const contactAPI = {
  submitMessage: (data) => apiClient.post('/contact', data)
};

export default apiClient;
