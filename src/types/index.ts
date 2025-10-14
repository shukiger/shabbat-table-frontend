// User Types
export enum UserRole {
  CUSTOMER = 'customer',
  RESTAURANT_OWNER = 'restaurant_owner',
  ADMIN = 'admin',
}

export enum UserStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  SUSPENDED = 'suspended',
}

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  role: UserRole;
  status: UserStatus;
  avatar?: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
  emailVerified: boolean;
  auth0Id?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Restaurant Types
export enum CuisineType {
  ITALIAN = 'italian',
  CHINESE = 'chinese',
  JAPANESE = 'japanese',
  MEXICAN = 'mexican',
  INDIAN = 'indian',
  THAI = 'thai',
  AMERICAN = 'american',
  MEDITERRANEAN = 'mediterranean',
  FRENCH = 'french',
  GREEK = 'greek',
  TURKISH = 'turkish',
  LEBANESE = 'lebanese',
  KOSHER = 'kosher',
  OTHER = 'other',
}

export enum RestaurantStatus {
  PENDING_APPROVAL = 'pending_approval',
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  SUSPENDED = 'suspended',
}

export interface Restaurant {
  id: string;
  name: string;
  description?: string;
  cuisineType: CuisineType;
  status: RestaurantStatus;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  latitude?: number;
  longitude?: number;
  phone?: string;
  website?: string;
  logo?: string;
  coverImage?: string;
  openingTime?: string;
  closingTime?: string;
  rating: number;
  reviewCount: number;
  minimumOrder: number;
  deliveryFee: number;
  estimatedDeliveryTime: number;
  isDeliveryAvailable: boolean;
  isPickupAvailable: boolean;
  kosherLevel?: 'glatt' | 'regular' | 'any' | 'dairy' | 'pareve' | 'meat';
  // Shabbat-specific fields
  shabbatCutoffTime?: string;
  cateringDescription?: string;
  sampleMenus?: string[];
  offersCatering?: boolean;
  ownerId: string;
  owner?: User;
  products?: Product[];
  orders?: Order[];
  createdAt: Date;
  updatedAt: Date;
}

// Product Types
export enum ProductCategory {
  // Shabbat-specific categories
  CHALLAH_WINE = 'challah_wine',
  SALADS_APPETIZERS = 'salads_appetizers',
  FISH_COURSE = 'fish_course',
  MAIN_COURSE = 'main_course',
  SIDE_DISHES = 'side_dishes',
  DESSERTS = 'desserts',
  TABLE_ESSENTIALS = 'table_essentials',
  // Legacy categories for backward compatibility
  APPETIZERS = 'appetizers',
  MAIN_COURSES = 'main_courses',
  BEVERAGES = 'beverages',
  SIDES = 'sides',
  SALADS = 'salads',
  SOUPS = 'soups',
  SANDWICHES = 'sandwiches',
  PIZZA = 'pizza',
  BURGERS = 'burgers',
  SUSHI = 'sushi',
  PASTA = 'pasta',
  OTHER = 'other',
}

export enum ProductStatus {
  AVAILABLE = 'available',
  OUT_OF_STOCK = 'out_of_stock',
  DISCONTINUED = 'discontinued',
}

export interface Product {
  id: string;
  name: string;
  description?: string;
  category: ProductCategory;
  servingInfo?: string; // e.g., "Serves 3-4 people"
  status: ProductStatus;
  price: number;
  originalPrice?: number;
  image?: string;
  preparationTime?: number;
  isVegetarian: boolean;
  isVegan: boolean;
  isGlutenFree: boolean;
  isSpicy: boolean;
  spiceLevel?: number;
  calories?: number;
  allergens?: string;
  orderCount: number;
  rating: number;
  reviewCount: number;
  isActive: boolean;
  restaurantId: string;
  restaurant?: Restaurant;
  orderItems?: OrderItem[];
  createdAt: Date;
  updatedAt: Date;
}

// Order Types
export enum OrderStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  PREPARING = 'preparing',
  READY_FOR_PICKUP = 'ready_for_pickup',
  OUT_FOR_DELIVERY = 'out_for_delivery',
  DELIVERED = 'delivered',
  CANCELLED = 'cancelled',
  REFUNDED = 'refunded',
}

export enum OrderType {
  DELIVERY = 'delivery',
  PICKUP = 'pickup',
}

export enum PaymentStatus {
  PENDING = 'pending',
  PAID = 'paid',
  FAILED = 'failed',
  REFUNDED = 'refunded',
}

export enum PaymentMethod {
  CREDIT_CARD = 'credit_card',
  DEBIT_CARD = 'debit_card',
  CASH = 'cash',
  PAYPAL = 'paypal',
  APPLE_PAY = 'apple_pay',
  GOOGLE_PAY = 'google_pay',
}

export interface Order {
  id: string;
  orderNumber: string;
  status: OrderStatus;
  orderType: OrderType;
  paymentStatus: PaymentStatus;
  paymentMethod?: PaymentMethod;
  subtotal: number;
  tax: number;
  deliveryFee: number;
  tip: number;
  total: number;
  specialInstructions?: string;
  deliveryAddress?: string;
  deliveryCity?: string;
  deliveryState?: string;
  deliveryZipCode?: string;
  deliveryPhone?: string;
  estimatedDeliveryTime?: Date;
  actualDeliveryTime?: Date;
  driverName?: string;
  driverPhone?: string;
  trackingNumber?: string;
  customerId: string;
  customer?: User;
  restaurantId: string;
  restaurant?: Restaurant;
  orderItems?: OrderItem[];
  createdAt: Date;
  updatedAt: Date;
}

export interface OrderItem {
  id: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  specialInstructions?: string;
  customizations?: string;
  orderId: string;
  order?: Order;
  productId: string;
  product?: Product;
  createdAt: Date;
  updatedAt: Date;
}

export interface Review {
  id: string;
  rating: number;
  comment?: string;
  status: string;
  isVerified: boolean;
  isAnonymous: boolean;
  customerId: string;
  restaurantId?: string;
  productId?: string;
  orderId?: string;
  customer?: User;
  restaurant?: Restaurant;
  product?: Product;
  createdAt: Date;
  updatedAt: Date;
}

// Lead Types for Shabbat Events
export enum LeadStatus {
  NEW = 'new',
  CONTACTED = 'contacted',
  QUOTED = 'quoted',
  BOOKED = 'booked',
  CLOSED = 'closed',
}

export enum EventType {
  KIDDUSH = 'kiddush',
  BAR_MITZVAH = 'bar_mitzvah',
  BAT_MITZVAH = 'bat_mitzvah',
  SHEVA_BRACHOT = 'sheva_brachot',
  AUFRUF = 'aufruf',
  SHALOSH_SEUDOT = 'shalosh_seudot',
  FAMILY_GATHERING = 'family_gathering',
  OTHER = 'other',
}

export enum ServingStyle {
  BUFFET = 'buffet',
  PLATED = 'plated',
}

export interface ServiceNeeds {
  servingUtensils: boolean;
  hotPlates: boolean;
  hotWaterUrn: boolean;
  waitstaff: boolean;
  postEventCleaning: boolean;
  tableclothsCutlery: boolean;
}

export interface SelectedMenuItem {
  productId: string;
  quantity: number;
  specialInstructions?: string;
}

export interface Lead {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  eventType: EventType;
  eventDate: Date;
  guestCount: number;
  budget?: number;
  specialRequests?: string;
  eventLocation?: string;
  servingStyle?: ServingStyle;
  foodPreferences?: string[];
  servicesNeeded?: ServiceNeeds;
  selectedItems?: SelectedMenuItem[];
  status: LeadStatus;
  notes?: string;
  quotedPrice?: number;
  followUpDate?: Date;
  customerId: string;
  restaurantId: string;
  customer?: User;
  restaurant?: Restaurant;
  createdAt: Date;
  updatedAt: Date;
}

// Package Types
export interface PackageRule {
  category: string;
  select: number;
  description?: string;
}

export interface Package {
  id: string;
  name: string;
  description?: string;
  price: number;
  servingInfo?: string;
  rules: PackageRule[];
  isActive: boolean;
  orderCount: number;
  rating: number;
  reviewCount: number;
  restaurantId: string;
  restaurant?: Restaurant;
  createdAt: Date;
  updatedAt: Date;
}

// Recommendation Types
export interface QuantityRecommendation {
  category: string;
  calculationPerGuest: number;
  totalQuantity: number;
  recommendedText: string;
  unit: string;
}

export interface RecommendationResponse {
  guestCount: number;
  recommendations: QuantityRecommendation[];
  summary: string;
}

// DTOs
export interface CreateUserDto {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  role?: UserRole;
  status?: UserStatus;
  avatar?: string;
  address?: string;
  city?: string;
  state?: string;
  zipCode?: string;
  country?: string;
  emailVerified?: boolean;
  auth0Id?: string;
}

export interface CreateRestaurantDto {
  name: string;
  description?: string;
  cuisineType: CuisineType;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  latitude?: number;
  longitude?: number;
  phone?: string;
  website?: string;
  logo?: string;
  coverImage?: string;
  openingTime?: string;
  closingTime?: string;
  minimumOrder: number;
  deliveryFee: number;
  estimatedDeliveryTime: number;
  isDeliveryAvailable: boolean;
  isPickupAvailable: boolean;
  ownerId: string;
}

export interface CreateProductDto {
  name: string;
  description?: string;
  category?: ProductCategory;
  status?: ProductStatus;
  price: number;
  originalPrice?: number;
  image?: string;
  preparationTime?: number;
  isVegetarian?: boolean;
  isVegan?: boolean;
  isGlutenFree?: boolean;
  isSpicy?: boolean;
  spiceLevel?: number;
  calories?: number;
  allergens?: string;
  restaurantId: string;
}

export interface CreateOrderItemDto {
  productId: string;
  quantity: number;
  specialInstructions?: string;
  customizations?: string;
}

export interface CreateOrderDto {
  orderType?: OrderType;
  paymentMethod?: PaymentMethod;
  subtotal: number;
  tax?: number;
  deliveryFee?: number;
  tip?: number;
  total: number;
  specialInstructions?: string;
  deliveryAddress?: string;
  deliveryCity?: string;
  deliveryState?: string;
  deliveryZipCode?: string;
  deliveryPhone?: string;
  customerId: string;
  restaurantId: string;
  orderItems: CreateOrderItemDto[];
}

export interface CreateLeadDto {
  customerName: string;
  customerEmail: string;
  customerPhone?: string;
  eventType: EventType;
  eventDate: string;
  guestCount: number;
  budget?: number;
  specialRequests?: string;
  eventLocation?: string;
  restaurantId: string;
}

export interface UpdateLeadDto {
  customerName?: string;
  customerEmail?: string;
  customerPhone?: string;
  eventType?: EventType;
  eventDate?: string;
  guestCount?: number;
  budget?: number;
  specialRequests?: string;
  eventLocation?: string;
  status?: LeadStatus;
  notes?: string;
  quotedPrice?: number;
  followUpDate?: string;
}

// API Response Types
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Search and Filter Types
export interface RestaurantSearchParams {
  query?: string;
  cuisineType?: CuisineType;
  minRating?: number;
  maxDeliveryFee?: number;
  isDeliveryAvailable?: boolean;
  isPickupAvailable?: boolean;
  page?: number;
  limit?: number;
}

export interface ProductSearchParams {
  query?: string;
  category?: ProductCategory;
  restaurantId?: string;
  minPrice?: number;
  maxPrice?: number;
  isVegetarian?: boolean;
  isVegan?: boolean;
  isGlutenFree?: boolean;
  page?: number;
  limit?: number;
}
