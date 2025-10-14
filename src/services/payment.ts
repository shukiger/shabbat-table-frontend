import api from './api';

export interface PaymentIntent {
  id: string;
  amount: number;
  currency: string;
  status: string;
  client_secret: string;
}

export interface PaymentMethod {
  id: string;
  type: string;
  card?: {
    brand: string;
    last4: string;
    exp_month: number;
    exp_year: number;
  };
}

export interface PaymentRequest {
  amount: number;
  currency: string;
  orderId: string;
  paymentMethodId?: string;
  customerId: string;
}

export interface PaymentResponse {
  success: boolean;
  paymentIntent?: PaymentIntent;
  error?: string;
  transactionId?: string;
}

// Payment API
export const paymentApi = {
  // Create a payment intent
  createPaymentIntent: (data: PaymentRequest) => 
    api.post<PaymentResponse>('/payments/create-intent', data),

  // Confirm payment
  confirmPayment: (paymentIntentId: string, paymentMethodId: string) =>
    api.post<PaymentResponse>('/payments/confirm', {
      paymentIntentId,
      paymentMethodId,
    }),

  // Get payment methods for a customer
  getPaymentMethods: (customerId: string) =>
    api.get<PaymentMethod[]>(`/payments/methods/${customerId}`),

  // Add a payment method
  addPaymentMethod: (customerId: string, paymentMethodData: any) =>
    api.post<PaymentMethod>(`/payments/methods/${customerId}`, paymentMethodData),

  // Remove a payment method
  removePaymentMethod: (customerId: string, paymentMethodId: string) =>
    api.delete(`/payments/methods/${customerId}/${paymentMethodId}`),

  // Get payment history
  getPaymentHistory: (customerId: string) =>
    api.get(`/payments/history/${customerId}`),

  // Refund payment
  refundPayment: (paymentIntentId: string, amount?: number) =>
    api.post<PaymentResponse>('/payments/refund', {
      paymentIntentId,
      amount,
    }),
};

// Mock payment processing for development
export const mockPaymentProcessing = async (
  amount: number,
  orderId: string
): Promise<PaymentResponse> => {
  // Simulate payment processing delay
  await new Promise(resolve => setTimeout(resolve, 2000));

  // Simulate 95% success rate
  const isSuccess = Math.random() > 0.05;

  if (isSuccess) {
    return {
      success: true,
      transactionId: `txn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    };
  } else {
    return {
      success: false,
      error: 'Payment failed. Please try again.',
    };
  }
};

// Payment validation utilities
export const validateCardNumber = (cardNumber: string): boolean => {
  // Luhn algorithm for card validation
  const digits = cardNumber.replace(/\D/g, '');
  let sum = 0;
  let isEven = false;

  for (let i = digits.length - 1; i >= 0; i--) {
    let digit = parseInt(digits[i]);

    if (isEven) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }

    sum += digit;
    isEven = !isEven;
  }

  return sum % 10 === 0;
};

export const validateExpiryDate = (month: string, year: string): boolean => {
  const currentDate = new Date();
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth() + 1;

  const expMonth = parseInt(month);
  const expYear = parseInt(year);

  if (expYear < currentYear) return false;
  if (expYear === currentYear && expMonth < currentMonth) return false;
  if (expMonth < 1 || expMonth > 12) return false;

  return true;
};

export const validateCVV = (cvv: string): boolean => {
  return /^\d{3,4}$/.test(cvv);
};

export const formatCardNumber = (cardNumber: string): string => {
  const digits = cardNumber.replace(/\D/g, '');
  const groups = digits.match(/.{1,4}/g);
  return groups ? groups.join(' ') : digits;
};

export const maskCardNumber = (cardNumber: string): string => {
  const digits = cardNumber.replace(/\D/g, '');
  if (digits.length < 4) return digits;
  return '*'.repeat(digits.length - 4) + digits.slice(-4);
};
