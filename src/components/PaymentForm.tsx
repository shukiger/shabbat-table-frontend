'use client';

import { useState } from 'react';
import { paymentsApi } from '../services/api';
import { 
  CreditCardIcon, 
  LockClosedIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';

interface PaymentFormProps {
  total: number;
  subtotal: number;
  tax: number;
  deliveryFee: number;
  onPaymentSuccess: (paymentId: string) => void;
  onPaymentError: (error: string) => void;
}

interface PaymentMethod {
  id: string;
  type: 'card' | 'paypal' | 'apple_pay' | 'google_pay';
  last4?: string;
  brand?: string;
  isDefault: boolean;
}

export default function PaymentForm({ 
  total, 
  subtotal, 
  tax, 
  deliveryFee, 
  onPaymentSuccess, 
  onPaymentError 
}: PaymentFormProps) {
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal' | 'apple_pay' | 'google_pay'>('card');
  const [savedCards, setSavedCards] = useState<PaymentMethod[]>([
    {
      id: 'card_1',
      type: 'card',
      last4: '4242',
      brand: 'Visa',
      isDefault: true
    },
    {
      id: 'card_2',
      type: 'card',
      last4: '5555',
      brand: 'Mastercard',
      isDefault: false
    }
  ]);
  const [selectedCard, setSelectedCard] = useState<string>('card_1');
  const [cardDetails, setCardDetails] = useState({
    number: '',
    expiry: '',
    cvc: '',
    name: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);
  const [errors, setErrors] = useState<{[key: string]: string}>({});

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};

    if (paymentMethod === 'card') {
      if (!cardDetails.number) newErrors.number = 'Card number is required';
      else if (cardDetails.number.length < 16) newErrors.number = 'Invalid card number';
      
      if (!cardDetails.expiry) newErrors.expiry = 'Expiry date is required';
      else if (!/^\d{2}\/\d{2}$/.test(cardDetails.expiry)) newErrors.expiry = 'Invalid expiry format (MM/YY)';
      
      if (!cardDetails.cvc) newErrors.cvc = 'CVC is required';
      else if (cardDetails.cvc.length < 3) newErrors.cvc = 'Invalid CVC';
      
      if (!cardDetails.name) newErrors.name = 'Cardholder name is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsProcessing(true);
    setErrors({});

    try {
      // Create payment intent with backend
      const response = await paymentsApi.createPaymentIntent({
        amount: total,
        currency: 'usd',
        metadata: {
          orderType: 'shabbat_order',
          timestamp: new Date().toISOString(),
        },
      });

      const { clientSecret, paymentIntentId } = response.data;

      // For now, we'll simulate successful payment
      // In production, you would integrate with Stripe Elements here
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      onPaymentSuccess(paymentIntentId);
    } catch (error) {
      console.error('Payment error:', error);
      onPaymentError('Payment failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = matches && matches[0] || '';
    const parts = [];
    
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    
    if (parts.length) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const formatExpiry = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (v.length >= 2) {
      return v.substring(0, 2) + '/' + v.substring(2, 4);
    }
    return v;
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-gray-900">Payment Information</h2>
        <div className="flex items-center space-x-2 text-sm text-gray-600">
          <LockClosedIcon className="h-4 w-4" />
          <span>Secure Payment</span>
        </div>
      </div>

      {/* Payment Method Selection */}
      <div className="mb-6">
        <h3 className="text-sm font-medium text-gray-700 mb-3">Payment Method</h3>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setPaymentMethod('card')}
            className={`p-3 border rounded-lg text-left transition-colors ${
              paymentMethod === 'card'
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-300 hover:border-gray-400'
            }`}
          >
            <div className="flex items-center space-x-2">
              <CreditCardIcon className="h-5 w-5" />
              <span className="text-sm font-medium">Credit Card</span>
            </div>
          </button>
          
          <button
            type="button"
            onClick={() => setPaymentMethod('paypal')}
            className={`p-3 border rounded-lg text-left transition-colors ${
              paymentMethod === 'paypal'
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-300 hover:border-gray-400'
            }`}
          >
            <div className="flex items-center space-x-2">
              <span className="text-blue-600 font-bold">PayPal</span>
            </div>
          </button>
        </div>
      </div>

      {/* Saved Cards */}
      {paymentMethod === 'card' && savedCards.length > 0 && (
        <div className="mb-6">
          <h3 className="text-sm font-medium text-gray-700 mb-3">Saved Cards</h3>
          <div className="space-y-2">
            {savedCards.map((card) => (
              <label key={card.id} className="flex items-center space-x-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50">
                <input
                  type="radio"
                  name="savedCard"
                  value={card.id}
                  checked={selectedCard === card.id}
                  onChange={(e) => setSelectedCard(e.target.value)}
                  className="text-blue-600 focus:ring-blue-500"
                />
                <div className="flex items-center space-x-2">
                  <CreditCardIcon className="h-4 w-4 text-gray-400" />
                  <span className="text-sm">
                    {card.brand} •••• {card.last4}
                  </span>
                  {card.isDefault && (
                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">Default</span>
                  )}
                </div>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* New Card Form */}
      {paymentMethod === 'card' && (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Card Number
            </label>
            <input
              type="text"
              value={cardDetails.number}
              onChange={(e) => setCardDetails(prev => ({ 
                ...prev, 
                number: formatCardNumber(e.target.value) 
              }))}
              placeholder="1234 5678 9012 3456"
              maxLength={19}
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.number ? 'border-red-300' : 'border-gray-300'
              }`}
            />
            {errors.number && (
              <p className="mt-1 text-sm text-red-600">{errors.number}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Expiry Date
              </label>
              <input
                type="text"
                value={cardDetails.expiry}
                onChange={(e) => setCardDetails(prev => ({ 
                  ...prev, 
                  expiry: formatExpiry(e.target.value) 
                }))}
                placeholder="MM/YY"
                maxLength={5}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  errors.expiry ? 'border-red-300' : 'border-gray-300'
                }`}
              />
              {errors.expiry && (
                <p className="mt-1 text-sm text-red-600">{errors.expiry}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                CVC
              </label>
              <input
                type="text"
                value={cardDetails.cvc}
                onChange={(e) => setCardDetails(prev => ({ 
                  ...prev, 
                  cvc: e.target.value.replace(/\D/g, '') 
                }))}
                placeholder="123"
                maxLength={4}
                className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                  errors.cvc ? 'border-red-300' : 'border-gray-300'
                }`}
              />
              {errors.cvc && (
                <p className="mt-1 text-sm text-red-600">{errors.cvc}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Cardholder Name
            </label>
            <input
              type="text"
              value={cardDetails.name}
              onChange={(e) => setCardDetails(prev => ({ 
                ...prev, 
                name: e.target.value 
              }))}
              placeholder="John Doe"
              className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                errors.name ? 'border-red-300' : 'border-gray-300'
              }`}
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-600">{errors.name}</p>
            )}
          </div>

          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="saveCard"
              className="text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            />
            <label htmlFor="saveCard" className="text-sm text-gray-700">
              Save this card for future orders
            </label>
          </div>
        </form>
      )}

      {/* PayPal Option */}
      {paymentMethod === 'paypal' && (
        <div className="text-center py-8">
          <div className="text-blue-600 font-bold text-lg mb-2">PayPal</div>
          <p className="text-sm text-gray-600 mb-4">
            You will be redirected to PayPal to complete your payment
          </p>
          <button
            type="button"
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Continue with PayPal
          </button>
        </div>
      )}

      {/* Order Summary */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <h3 className="text-sm font-medium text-gray-700 mb-3">Order Summary</h3>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Subtotal</span>
            <span className="font-medium">${subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Tax</span>
            <span className="font-medium">${tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Delivery Fee</span>
            <span className="font-medium">${deliveryFee.toFixed(2)}</span>
          </div>
          <div className="flex justify-between pt-2 border-t border-gray-200">
            <span className="text-base font-semibold text-gray-900">Total</span>
            <span className="text-base font-semibold text-gray-900">${total.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        onClick={handleSubmit}
        disabled={isProcessing}
        className="w-full mt-6 bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2"
      >
        {isProcessing ? (
          <>
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
            <span>Processing...</span>
          </>
        ) : (
          <>
            <LockClosedIcon className="h-4 w-4" />
            <span>Pay ${total.toFixed(2)}</span>
          </>
        )}
      </button>

      {/* Security Notice */}
      <div className="mt-4 text-center">
        <p className="text-xs text-gray-500">
          Your payment information is encrypted and secure. We never store your card details.
        </p>
      </div>
    </div>
  );
}
