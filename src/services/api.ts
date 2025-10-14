import axios from 'axios';
import {
  Restaurant,
  Product,
  User,
  Order,
  Review,
  Lead,
  Package,
  RecommendationResponse,
  CreateRestaurantDto,
  CreateProductDto,
  CreateUserDto,
  CreateOrderDto,
  CreateLeadDto,
  RestaurantSearchParams,
  ProductSearchParams
} from '../types';

// Use Next.js API routes as proxy to backend
const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Auth API
export const authApi = {
  login: (data: { email: string; password: string }) =>
    api.post<{ user: User; token: string }>('/auth/login', data),

  register: (data: CreateUserDto) =>
    api.post<{ user: User; token: string }>('/auth/register', data),

  setAuthToken: (token: string) => {
    api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
  },

  clearAuthToken: () => {
    delete api.defaults.headers.common['Authorization'];
  },

  getCurrentUser: () => api.get<User>('/auth/me'),
};

// Restaurants API
export const restaurantsApi = {
  getAll: () => api.get<Restaurant[]>('/restaurants'),
  getById: (id: string) => api.get<Restaurant>(`/restaurants/${id}`),
  search: (params: RestaurantSearchParams) => api.get<Restaurant[]>('/restaurants/search', { params }),
  create: (data: CreateRestaurantDto) => api.post<Restaurant>('/restaurants', data),
  update: (id: string, data: Partial<CreateRestaurantDto>) => api.patch<Restaurant>(`/restaurants/${id}`, data),
  delete: (id: string) => api.delete(`/restaurants/${id}`),
  getByOwner: (ownerId: string) => api.get<Restaurant[]>(`/restaurants/owner/${ownerId}`),
  getStats: (id: string) => api.get(`/restaurants/${id}/stats`),
};

// Products API
export const productsApi = {
  getAll: () => api.get<Product[]>('/products'),
  getById: (id: string) => api.get<Product>(`/products/${id}`),
  search: (params: ProductSearchParams) => api.get<Product[]>('/products/search', { params }),
  create: (data: CreateProductDto) => api.post<Product>('/products', data),
  update: (id: string, data: Partial<CreateProductDto>) => api.patch<Product>(`/products/${id}`, data),
  delete: (id: string) => api.delete(`/products/${id}`),
  getByRestaurant: (restaurantId: string) => api.get<Product[]>(`/products/restaurant/${restaurantId}`),
  getMenuByRestaurant: (restaurantId: string) => api.get(`/products/restaurant/${restaurantId}/menu`),
  getByCategory: (restaurantId: string, category: string) => api.get<Product[]>(`/products/restaurant/${restaurantId}/category/${category}`),
  getStats: (id: string) => api.get(`/products/${id}/stats`),
};

// Users API
export const usersApi = {
  getAll: () => api.get<User[]>('/users'),
  getById: (id: string) => api.get<User>(`/users/${id}`),
  create: (data: CreateUserDto) => api.post<User>('/users', data),
  update: (id: string, data: Partial<CreateUserDto>) => api.patch<User>(`/users/${id}`, data),
  delete: (id: string) => api.delete(`/users/${id}`),
  getRestaurantOwners: () => api.get<User[]>('/users/restaurant-owners'),
  getStats: (id: string) => api.get(`/users/${id}/stats`),
  updateRole: (id: string, role: string) => api.patch<User>(`/users/${id}/role`, { role }),
  updateStatus: (id: string, status: string) => api.patch<User>(`/users/${id}/status`, { status }),
};

// Orders API
export const ordersApi = {
  getAll: () => api.get<Order[]>('/orders'),
  getById: (id: string) => api.get<Order>(`/orders/${id}`),
  create: (data: CreateOrderDto) => api.post<Order>('/orders', data),
  getByCustomer: (customerId: string) => api.get<Order[]>(`/orders/customer/${customerId}`),
  getByRestaurant: (restaurantId: string) => api.get<Order[]>(`/orders/restaurant/${restaurantId}`),
  getRestaurantStats: (restaurantId: string) => api.get(`/orders/restaurant/${restaurantId}/stats`),
  getStats: (id: string) => api.get(`/orders/${id}/stats`),
  updateStatus: (id: string, status: string) => api.patch<Order>(`/orders/${id}/status`, { status }),
  updatePaymentStatus: (id: string, paymentStatus: string) => api.patch<Order>(`/orders/${id}/payment-status`, { paymentStatus }),
  cancel: (id: string) => api.patch<Order>(`/orders/${id}/cancel`),
};

// Reviews API
export const reviewsApi = {
  getAll: () => api.get<Review[]>('/reviews'),
  getById: (id: string) => api.get<Review>(`/reviews/${id}`),
  create: (data: any) => api.post<Review>('/reviews', data),
  update: (id: string, data: any) => api.patch<Review>(`/reviews/${id}`, data),
  delete: (id: string) => api.delete(`/reviews/${id}`),
  getByRestaurant: (restaurantId: string) => api.get<Review[]>(`/reviews/by-restaurant/${restaurantId}`),
  getByProduct: (productId: string) => api.get<Review[]>(`/reviews/by-product/${productId}`),
  getByCustomer: (customerId: string) => api.get<Review[]>(`/reviews/by-customer/${customerId}`),
  getRestaurantStats: (restaurantId: string) => api.get(`/reviews/by-restaurant/${restaurantId}/stats`),
  updateStatus: (id: string, status: string) => api.patch<Review>(`/reviews/${id}/status`, { status }),
};

// Leads API
export const leadsApi = {
  getAll: () => api.get<Lead[]>('/leads'),
  getById: (id: string) => api.get<Lead>(`/leads/${id}`),
  create: (data: any) => api.post<Lead>('/leads', data),
  update: (id: string, data: any) => api.patch<Lead>(`/leads/${id}`, data),
  delete: (id: string) => api.delete(`/leads/${id}`),
  getByRestaurant: (restaurantId: string) => api.get<Lead[]>(`/leads/restaurant/${restaurantId}`),
  getByCustomer: (customerId: string) => api.get<Lead[]>(`/leads/customer/${customerId}`),
  getRestaurantStats: (restaurantId: string) => api.get(`/leads/restaurant/${restaurantId}/stats`),
  updateStatus: (id: string, status: string) => api.patch<Lead>(`/leads/${id}/status`, { status }),
};

// Packages API
export const packagesApi = {
  getAll: () => api.get<Package[]>('/packages'),
  getById: (id: string) => api.get<Package>(`/packages/${id}`),
  create: (data: any) => api.post<Package>('/packages', data),
  update: (id: string, data: any) => api.patch<Package>(`/packages/${id}`, data),
  delete: (id: string) => api.delete(`/packages/${id}`),
  getByRestaurant: (restaurantId: string) => api.get<Package[]>(`/packages/restaurant/${restaurantId}`),
  getRestaurantStats: (restaurantId: string) => api.get(`/packages/restaurant/${restaurantId}/stats`),
};

// Recommendations API
export const recommendationsApi = {
  getRecommendations: (guestCount: number) => api.get<RecommendationResponse>(`/recommendations?guests=${guestCount}`),
  getCategoryRecommendation: (guestCount: number, category: string) =>
    api.get<RecommendationResponse>(`/recommendations/category?guests=${guestCount}&category=${category}`),
};

// Payments API
export const paymentsApi = {
  createPaymentIntent: (data: { amount: number; currency?: string; metadata?: any }) =>
    api.post('/payments/create-payment-intent', data),
  confirmPayment: (data: { paymentIntentId: string }) =>
    api.post('/payments/confirm-payment', data),
  createRefund: (data: { paymentIntentId: string; amount?: number }) =>
    api.post('/payments/refund', data),
};

export default api;
