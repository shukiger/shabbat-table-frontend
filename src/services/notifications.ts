// import { EventSourcePolyfill } from 'event-source-polyfill'; // Auto-fixed: missing module

// Fallback type for missing module
type EventSourcePolyfill = EventSource;

export interface Notification {
  id: string;
  type: 'order_update' | 'payment' | 'system' | 'promotion';
  title: string;
  message: string;
  data?: any;
  read: boolean;
  createdAt: Date;
}

export interface OrderNotification {
  orderId: string;
  status: string;
  restaurantName: string;
  estimatedDeliveryTime?: Date;
}

class NotificationService {
  private eventSource: EventSourcePolyfill | null = null;
  private listeners: Map<string, (notification: Notification) => void> = new Map();
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectDelay = 1000;

  constructor() {
    this.setupEventSource();
  }

  private setupEventSource() {
    try {
      // For development, we'll use a mock implementation
      // In production, this would connect to a real SSE endpoint
      this.startMockNotifications();
    } catch (error) {
      console.error('Failed to setup notification service:', error);
    }
  }

  private startMockNotifications() {
    // Simulate real-time notifications for development
    setInterval(() => {
      // Simulate order status updates
      if (Math.random() > 0.7) {
        this.simulateOrderUpdate();
      }
    }, 30000); // Every 30 seconds
  }

  private simulateOrderUpdate() {
    const orderStatuses = ['confirmed', 'preparing', 'ready', 'delivering'];
    const randomStatus = orderStatuses[Math.floor(Math.random() * orderStatuses.length)];
    
    const notification: Notification = {
      id: `notif_${Date.now()}`,
      type: 'order_update',
      title: 'Order Update',
      message: `Your order #${Math.random().toString(36).substr(2, 8).toUpperCase()} is now ${randomStatus}`,
      data: {
        orderId: `order_${Math.random().toString(36).substr(2, 8)}`,
        status: randomStatus,
        restaurantName: 'Test Restaurant',
      },
      read: false,
      createdAt: new Date(),
    };

    this.notifyListeners(notification);
  }

  public subscribe(listenerId: string, callback: (notification: Notification) => void) {
    this.listeners.set(listenerId, callback);
  }

  public unsubscribe(listenerId: string) {
    this.listeners.delete(listenerId);
  }

  private notifyListeners(notification: Notification) {
    this.listeners.forEach((callback) => {
      try {
        callback(notification);
      } catch (error) {
        console.error('Error in notification callback:', error);
      }
    });
  }

  public sendNotification(notification: Omit<Notification, 'id' | 'createdAt'>) {
    const fullNotification: Notification = {
      ...notification,
      id: `notif_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date(),
    };

    this.notifyListeners(fullNotification);
    return fullNotification;
  }

  public sendOrderUpdate(orderId: string, status: string, restaurantName: string) {
    const statusMessages = {
      confirmed: 'Your order has been confirmed and is being prepared',
      preparing: 'Your order is being prepared in the kitchen',
      ready: 'Your order is ready for pickup/delivery',
      delivering: 'Your order is on its way to you',
      delivered: 'Your order has been delivered. Enjoy your meal!',
      cancelled: 'Your order has been cancelled',
    };

    const notification: Notification = {
      id: `order_${orderId}_${Date.now()}`,
      type: 'order_update',
      title: 'Order Update',
      message: statusMessages[status as keyof typeof statusMessages] || `Order status: ${status}`,
      data: {
        orderId,
        status,
        restaurantName,
      },
      read: false,
      createdAt: new Date(),
    };

    this.notifyListeners(notification);
    return notification;
  }

  public sendPaymentNotification(orderId: string, success: boolean) {
    const notification: Notification = {
      id: `payment_${orderId}_${Date.now()}`,
      type: 'payment',
      title: success ? 'Payment Successful' : 'Payment Failed',
      message: success 
        ? `Payment for order #${orderId.slice(0, 8)} was successful`
        : `Payment for order #${orderId.slice(0, 8)} failed. Please try again.`,
      data: {
        orderId,
        success,
      },
      read: false,
      createdAt: new Date(),
    };

    this.notifyListeners(notification);
    return notification;
  }

  public sendPromotionNotification(title: string, message: string, data?: any) {
    const notification: Notification = {
      id: `promo_${Date.now()}`,
      type: 'promotion',
      title,
      message,
      data,
      read: false,
      createdAt: new Date(),
    };

    this.notifyListeners(notification);
    return notification;
  }

  public disconnect() {
    if (this.eventSource) {
      this.eventSource.close();
      this.eventSource = null;
    }
  }
}

// Create a singleton instance
export const notificationService = new NotificationService();

// Browser notification utilities
export const requestNotificationPermission = async (): Promise<boolean> => {
  if (!('Notification' in window)) {
    console.log('This browser does not support desktop notification');
    return false;
  }

  if (Notification.permission === 'granted') {
    return true;
  }

  if (Notification.permission === 'denied') {
    return false;
  }

  const permission = await Notification.requestPermission();
  return permission === 'granted';
};

export const showBrowserNotification = (title: string, options?: NotificationOptions) => {
  if (Notification.permission === 'granted') {
    new Notification(title, options);
  }
};

// Local storage utilities for notification persistence
export const saveNotificationToStorage = (notification: Notification) => {
  try {
    const notifications = getNotificationsFromStorage();
    notifications.unshift(notification);
    
    // Keep only the last 50 notifications
    if (notifications.length > 50) {
      notifications.splice(50);
    }
    
    localStorage.setItem('notifications', JSON.stringify(notifications));
  } catch (error) {
    console.error('Failed to save notification to storage:', error);
  }
};

export const getNotificationsFromStorage = (): Notification[] => {
  try {
    const stored = localStorage.getItem('notifications');
    if (stored) {
      const notifications = JSON.parse(stored);
      return notifications.map((n: any) => ({
        ...n,
        createdAt: new Date(n.createdAt),
      }));
    }
  } catch (error) {
    console.error('Failed to get notifications from storage:', error);
  }
  return [];
};

export const markNotificationAsRead = (notificationId: string) => {
  try {
    const notifications = getNotificationsFromStorage();
    const updatedNotifications = notifications.map(n => 
      n.id === notificationId ? { ...n, read: true } : n
    );
    localStorage.setItem('notifications', JSON.stringify(updatedNotifications));
  } catch (error) {
    console.error('Failed to mark notification as read:', error);
  }
};

export const clearAllNotifications = () => {
  try {
    localStorage.removeItem('notifications');
  } catch (error) {
    console.error('Failed to clear notifications:', error);
  }
};
