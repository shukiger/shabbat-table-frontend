'use client';

import { useState, useEffect } from 'react';
import { 
  CheckCircleIcon, 
  ClockIcon, 
  TruckIcon, 
  MapPinIcon,
  PhoneIcon,
  ChatBubbleLeftIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';
import { CheckCircleIcon as CheckCircleSolidIcon } from '@heroicons/react/24/solid';
import DeliveryMap from './DeliveryMap';

interface OrderStatus {
  status: string;
  timestamp: Date;
  message: string;
  estimatedTime?: Date;
}

interface OrderTrackerProps {
  orderId: string;
  restaurantName: string;
  restaurantPhone: string;
  orderStatus: string;
  estimatedDeliveryTime?: Date;
  actualDeliveryTime?: Date;
  items: Array<{
    name: string;
    quantity: number;
    price: number;
  }>;
  total: number;
  deliveryAddress?: string;
  restaurantLocation: {
    lat: number;
    lng: number;
    address: string;
  };
  onStatusUpdate?: (status: string) => void;
}

const statusTimeline = [
  {
    status: 'confirmed',
    title: 'Order Confirmed',
    description: 'Your order has been confirmed and is being prepared',
    icon: CheckCircleIcon,
    color: 'text-green-600',
    bgColor: 'bg-green-50',
  },
  {
    status: 'preparing',
    title: 'Preparing Your Order',
    description: 'The restaurant is preparing your delicious meal',
    icon: ClockIcon,
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-50',
  },
  {
    status: 'ready',
    title: 'Ready for Pickup/Delivery',
    description: 'Your order is ready and waiting',
    icon: MapPinIcon,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
  },
  {
    status: 'delivering',
    title: 'On the Way',
    description: 'Your order is being delivered to you',
    icon: TruckIcon,
    color: 'text-purple-600',
    bgColor: 'bg-purple-50',
  },
  {
    status: 'delivered',
    title: 'Delivered',
    description: 'Your order has been delivered. Enjoy your meal!',
    icon: CheckCircleIcon,
    color: 'text-green-600',
    bgColor: 'bg-green-50',
  },
];

export default function OrderTracker({ 
  orderId, 
  restaurantName, 
  restaurantPhone, 
  orderStatus, 
  estimatedDeliveryTime, 
  actualDeliveryTime,
  items,
  total,
  deliveryAddress,
  restaurantLocation,
  onStatusUpdate 
}: OrderTrackerProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState<string>('');
  const [showMap, setShowMap] = useState(false);
  const [showContactModal, setShowContactModal] = useState(false);

  useEffect(() => {
    // Find current step based on order status
    const stepIndex = statusTimeline.findIndex(step => step.status === orderStatus);
    setCurrentStep(stepIndex >= 0 ? stepIndex : 0);
  }, [orderStatus]);

  useEffect(() => {
    // Calculate time remaining
    if (estimatedDeliveryTime && orderStatus !== 'delivered') {
      const interval = setInterval(() => {
        const now = new Date();
        const diff = estimatedDeliveryTime.getTime() - now.getTime();
        
        if (diff > 0) {
          const minutes = Math.floor(diff / (1000 * 60));
          const hours = Math.floor(minutes / 60);
          const remainingMinutes = minutes % 60;
          
          if (hours > 0) {
            setTimeRemaining(`${hours}h ${remainingMinutes}m remaining`);
          } else {
            setTimeRemaining(`${remainingMinutes}m remaining`);
          }
        } else {
          setTimeRemaining('Delayed');
        }
      }, 60000); // Update every minute

      return () => clearInterval(interval);
    }
  }, [estimatedDeliveryTime, orderStatus]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'text-green-600 bg-green-50';
      case 'preparing':
        return 'text-yellow-600 bg-yellow-50';
      case 'ready':
        return 'text-blue-600 bg-blue-50';
      case 'delivering':
        return 'text-purple-600 bg-purple-50';
      case 'delivered':
        return 'text-green-600 bg-green-50';
      default:
        return 'text-gray-600 bg-gray-50';
    }
  };

  const handleContactRestaurant = () => {
    setShowContactModal(true);
  };

  const handleCallRestaurant = () => {
    window.open(`tel:${restaurantPhone}`, '_self');
  };

  const handleChatSupport = () => {
    // TODO: Implement chat support
    alert('Chat support coming soon!');
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">Order #{orderId.slice(0, 8)}</h2>
            <p className="text-gray-600">{restaurantName}</p>
          </div>
          <div className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(orderStatus)}`}>
            {orderStatus.charAt(0).toUpperCase() + orderStatus.slice(1)}
          </div>
        </div>

        {timeRemaining && (
          <div className="mt-3 flex items-center space-x-2 text-sm text-gray-600">
            <ClockIcon className="h-4 w-4" />
            <span>{timeRemaining}</span>
          </div>
        )}
      </div>

      {/* Status Timeline */}
      <div className="p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Progress</h3>
        <div className="space-y-4">
          {statusTimeline.map((step, index) => {
            const Icon = step.icon;
            const isCompleted = index <= currentStep;
            const isCurrent = index === currentStep;
            
            return (
              <div key={step.status} className="flex items-start space-x-4">
                <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                  isCompleted ? 'bg-green-500' : 'bg-gray-200'
                }`}>
                  {isCompleted ? (
                    <CheckCircleSolidIcon className="h-5 w-5 text-white" />
                  ) : (
                    <Icon className={`h-5 w-5 ${isCurrent ? step.color : 'text-gray-400'}`} />
                  )}
                </div>
                
                <div className={`flex-1 p-3 rounded-lg ${
                  isCurrent ? step.bgColor : 'bg-gray-50'
                }`}>
                  <div className="flex items-center justify-between">
                    <h4 className={`font-medium ${isCurrent ? step.color : 'text-gray-700'}`}>
                      {step.title}
                    </h4>
                    {isCurrent && (
                      <div className="flex items-center space-x-1">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-xs text-gray-500">Live</span>
                      </div>
                    )}
                  </div>
                  <p className={`text-sm mt-1 ${isCurrent ? 'text-gray-700' : 'text-gray-500'}`}>
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Order Details */}
      <div className="p-6 bg-gray-50">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Details</h3>
        <div className="space-y-3">
          {items.map((item, index) => (
            <div key={index} className="flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <span className="text-sm font-medium text-gray-900">{item.quantity}x</span>
                <span className="text-sm text-gray-700">{item.name}</span>
              </div>
              <span className="text-sm font-medium text-gray-900">
                ${(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}
          <div className="border-t border-gray-200 pt-3">
            <div className="flex justify-between items-center">
              <span className="font-semibold text-gray-900">Total</span>
              <span className="font-semibold text-gray-900">${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="p-6 border-t border-gray-200">
        <div className="flex items-center justify-between">
          <button
            onClick={() => setShowMap(!showMap)}
            className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
          >
            <MapPinIcon className="h-4 w-4" />
            <span>{showMap ? 'Hide Map' : 'Show Map'}</span>
          </button>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleContactRestaurant}
              className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-700 transition-colors"
            >
              <PhoneIcon className="h-4 w-4" />
              <span>Contact</span>
            </button>

            <button
              onClick={handleChatSupport}
              className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-700 transition-colors"
            >
              <ChatBubbleLeftIcon className="h-4 w-4" />
              <span>Support</span>
            </button>
          </div>
        </div>
      </div>

      {/* Map */}
      {showMap && (
        <div className="border-t border-gray-200">
          <DeliveryMap
            restaurantLocation={{...restaurantLocation, name: "Restaurant"}}
            deliveryLocation={deliveryAddress ? {
              lat: restaurantLocation.lat + 0.01, // Mock delivery location
              lng: restaurantLocation.lng + 0.01,
              address: deliveryAddress,
              name: 'Delivery Address',
            } : undefined}
            orderStatus={orderStatus}
            estimatedDeliveryTime={estimatedDeliveryTime}
            isDelivery={!!deliveryAddress}
          />
        </div>
      )}

      {/* Contact Modal */}
      {showContactModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-sm w-full mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Restaurant</h3>
            <p className="text-gray-600 mb-4">
              Need to make changes to your order? Contact {restaurantName} directly.
            </p>
            
            <div className="space-y-3">
              <button
                onClick={handleCallRestaurant}
                className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
              >
                <PhoneIcon className="h-4 w-4" />
                <span>Call {restaurantPhone}</span>
              </button>
              
              <button
                onClick={() => setShowContactModal(false)}
                className="w-full px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delivery Alert */}
      {orderStatus === 'delivering' && (
        <div className="p-4 bg-blue-50 border-t border-blue-200">
          <div className="flex items-center space-x-2">
            <ExclamationTriangleIcon className="h-5 w-5 text-blue-600" />
            <div>
              <p className="text-sm font-medium text-blue-900">Delivery in Progress</p>
              <p className="text-sm text-blue-700">
                Please ensure someone is available to receive your order.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
