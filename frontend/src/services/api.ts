import axios from 'axios';

// Create axios instance with base configuration
const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
});

// Add request interceptor to include auth token
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor for error handling
API.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (credentials: { email: string; password: string }) =>
    API.post('/auth/login', credentials),
  
  register: (userData: { name: string; email: string; password: string }) =>
    API.post('/auth/register', userData),
  
  getCurrentUser: () => API.get('/auth/me'),
  
  updateProfile: (profileData: any) => API.put('/auth/profile', profileData),
};

// Products API
export const productsAPI = {
  getProducts: (params?: any) => API.get('/products', { params }),
  
  getProduct: (id: string) => API.get(`/products/${id}`),
  
  getFeaturedProducts: () => API.get('/products/featured'),
  
  searchProducts: (query: string) => 
    API.get('/products', { params: { search: query } }),
  
  getProductsByCategory: (category: string) =>
    API.get('/products', { params: { category } }),
};

// Orders API
export const ordersAPI = {
  createOrder: (orderData: any) => API.post('/orders', orderData),
  
  getOrders: () => API.get('/orders'),
  
  getOrder: (id: string) => API.get(`/orders/${id}`),
  
  updateOrderStatus: (id: string, status: string) =>
    API.put(`/orders/${id}/status`, { status }),
};

// Payments API
export const paymentsAPI = {
  createPaymentIntent: (amount: number) =>
    API.post('/payments/create-payment-intent', { amount }),
  
  confirmPayment: (paymentData: any) =>
    API.post('/payments/confirm', paymentData),
};

// Users API
export const usersAPI = {
  getProfile: () => API.get('/users/profile'),
  
  updateProfile: (profileData: any) => API.put('/users/profile', profileData),
  
  getWishlist: () => API.get('/users/wishlist'),
  
  addToWishlist: (productId: string) =>
    API.post('/users/wishlist', { productId }),
  
  removeFromWishlist: (productId: string) =>
    API.delete(`/users/wishlist/${productId}`),
};

export default API;