'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Product } from '../../types';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { AuthButton } from '../../components/AuthButton';
import {
  UserIcon,
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
  ClockIcon,
  StarIcon,
  HeartIcon,
  CogIcon,
  ShieldCheckIcon,
  TruckIcon,
  CheckCircleIcon,
  XCircleIcon
} from '@heroicons/react/24/outline';

interface Order {
  id: string;
  orderNumber: string;
  restaurantName: string;
  items: Array<{
    name: string;
    quantity: number;
    price: number;
  }>;
  total: number;
  status: 'pending' | 'confirmed' | 'preparing' | 'ready' | 'delivering' | 'delivered' | 'cancelled';
  orderDate: string;
  deliveryDate: string;
  deliveryAddress: string;
}

interface UserProfile {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  preferences: {
    kosherLevel: 'glatt' | 'regular' | 'any';
    cuisinePreferences: string[];
    deliveryInstructions: string;
    emailNotifications: boolean;
    smsNotifications: boolean;
  };
}

export default function ProfilePage() {
  const { user, isAuthenticated } = useAuth();
  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'favorites' | 'settings'>('profile');
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [favorites, setFavorites] = useState<Product[]>([]);

  useEffect(() => {
    if (isAuthenticated) {
      loadUserData();
    }
  }, [isAuthenticated]);

  const loadUserData = async () => {
    // Mock data for demo
    setProfile({
      id: '1',
      firstName: 'Sarah',
      lastName: 'Cohen',
      email: 'sarah.cohen@email.com',
      phone: '+1-555-0123',
      address: '123 Shabbat Street',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      preferences: {
        kosherLevel: 'glatt',
        cuisinePreferences: ['Israeli', 'Mediterranean', 'Italian'],
        deliveryInstructions: 'Please ring doorbell and leave at front door',
        emailNotifications: true,
        smsNotifications: false,
      }
    });

    setOrders([
      {
        id: '1',
        orderNumber: 'ST-2024-001',
        restaurantName: 'Shabbat Delights',
        items: [
          { name: 'Chicken Soup', quantity: 2, price: 12.99 },
          { name: 'Brisket', quantity: 1, price: 24.99 },
          { name: 'Kugel', quantity: 1, price: 8.99 }
        ],
        total: 59.96,
        status: 'delivered',
        orderDate: '2024-01-15',
        deliveryDate: '2024-01-19',
        deliveryAddress: '123 Shabbat Street, New York, NY 10001'
      },
      {
        id: '2',
        orderNumber: 'ST-2024-002',
        restaurantName: 'Kosher Kitchen Plus',
        items: [
          { name: 'Shabbat Combo Package', quantity: 1, price: 89.99 }
        ],
        total: 89.99,
        status: 'preparing',
        orderDate: '2024-01-20',
        deliveryDate: '2024-01-26',
        deliveryAddress: '123 Shabbat Street, New York, NY 10001'
      }
    ]);

    setFavorites([
      {
        id: '1',
        name: 'Chicken Soup',
        restaurant: 'Shabbat Delights',
        price: 12.99,
        image: '/api/placeholder/150/150'
      } as unknown as Product,
      {
        id: '2',
        name: 'Brisket',
        restaurant: 'Shabbat Delights',
        price: 24.99,
        image: '/api/placeholder/150/150'
      } as unknown as Product
    ]);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'confirmed': return 'text-blue-600 bg-blue-100';
      case 'preparing': return 'text-orange-600 bg-orange-100';
      case 'ready': return 'text-green-600 bg-green-100';
      case 'delivering': return 'text-purple-600 bg-purple-100';
      case 'delivered': return 'text-green-600 bg-green-100';
      case 'cancelled': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return ClockIcon;
      case 'confirmed': return CheckCircleIcon;
      case 'preparing': return CogIcon;
      case 'ready': return CheckCircleIcon;
      case 'delivering': return TruckIcon;
      case 'delivered': return CheckCircleIcon;
      case 'cancelled': return XCircleIcon;
      default: return ClockIcon;
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Please log in to view your profile</h2>
          <AuthButton />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">My Profile</h1>
            </div>
            <div className="flex items-center space-x-4">
              <AuthButton />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-8">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8 px-6">
              {[
                { id: 'profile', name: 'Profile', icon: UserIcon },
                { id: 'orders', name: 'Order History', icon: ClockIcon },
                { id: 'favorites', name: 'Favorites', icon: HeartIcon },
                { id: 'settings', name: 'Settings', icon: CogIcon }
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 ${
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    <span>{tab.name}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'profile' && profile && (
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
                    <UserIcon className="h-10 w-10 text-blue-600" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{profile.firstName} {profile.lastName}</h2>
                    <p className="text-gray-600">Member since January 2024</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h3>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <EnvelopeIcon className="h-5 w-5 text-gray-400" />
                        <span>{profile.email}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <PhoneIcon className="h-5 w-5 text-gray-400" />
                        <span>{profile.phone}</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <MapPinIcon className="h-5 w-5 text-gray-400" />
                        <span>{profile.address}, {profile.city}, {profile.state} {profile.zipCode}</span>
                      </div>
                    </div>
                  </Card>

                  <Card className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Preferences</h3>
                    <div className="space-y-3">
                      <div>
                        <span className="text-sm font-medium text-gray-600">Kosher Level:</span>
                        <span className="ml-2 capitalize">{profile.preferences.kosherLevel}</span>
                      </div>
                      <div>
                        <span className="text-sm font-medium text-gray-600">Cuisine Preferences:</span>
                        <div className="mt-1">
                          {profile.preferences.cuisinePreferences.map((cuisine, index) => (
                            <span key={index} className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded mr-2 mb-1">
                              {cuisine}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <span className="text-sm font-medium text-gray-600">Delivery Instructions:</span>
                        <p className="text-sm text-gray-600 mt-1">{profile.preferences.deliveryInstructions}</p>
                      </div>
                    </div>
                  </Card>
                </div>

                <div className="flex justify-end">
                  <Button>Edit Profile</Button>
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-6">Order History</h3>
                <div className="space-y-4">
                  {orders.map((order) => {
                    const StatusIcon = getStatusIcon(order.status);
                    return (
                      <Card key={order.id} className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h4 className="font-semibold text-gray-900">Order #{order.orderNumber}</h4>
                            <p className="text-sm text-gray-600">{order.restaurantName}</p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <StatusIcon className="h-5 w-5 text-gray-400" />
                            <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(order.status)}`}>
                              {order.status}
                            </span>
                          </div>
                        </div>

                        <div className="space-y-2 mb-4">
                          {order.items.map((item, index) => (
                            <div key={index} className="flex justify-between text-sm">
                              <span>{item.quantity}x {item.name}</span>
                              <span>${(item.price * item.quantity).toFixed(2)}</span>
                            </div>
                          ))}
                          <div className="border-t pt-2 flex justify-between font-semibold">
                            <span>Total</span>
                            <span>${order.total.toFixed(2)}</span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between text-sm text-gray-600">
                          <div>
                            <p>Ordered: {new Date(order.orderDate).toLocaleDateString()}</p>
                            <p>Delivery: {new Date(order.deliveryDate).toLocaleDateString()}</p>
                          </div>
                          <Button size="sm" variant="secondary">View Details</Button>
                        </div>
                      </Card>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === 'favorites' && (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-6">My Favorites</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {favorites.map((item) => (
                    <Card key={item.id} className="p-4">
                      <div className="aspect-w-1 aspect-h-1 mb-4">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-32 object-cover rounded-lg"
                        />
                      </div>
                      <h4 className="font-semibold text-gray-900">{item.name}</h4>
                      <p className="text-sm text-gray-600">{item.restaurant?.name || 'Unknown Restaurant'}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="font-semibold">${item.price}</span>
                        <Button size="sm">Add to Cart</Button>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'settings' && profile && (
              <div className="space-y-6">
                <Card className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Notification Settings</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900">Email Notifications</p>
                        <p className="text-sm text-gray-600">Receive order updates and promotions via email</p>
                      </div>
                      <input
                        type="checkbox"
                        checked={profile.preferences.emailNotifications}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900">SMS Notifications</p>
                        <p className="text-sm text-gray-600">Receive delivery updates via text message</p>
                      </div>
                      <input
                        type="checkbox"
                        checked={profile.preferences.smsNotifications}
                        className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                      />
                    </div>
                  </div>
                </Card>

                <Card className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Security</h3>
                  <div className="space-y-4">
                    <Button variant="secondary" className="w-full justify-start">
                      <ShieldCheckIcon className="h-5 w-5 mr-2" />
                      Change Password
                    </Button>
                    <Button variant="secondary" className="w-full justify-start">
                      <CogIcon className="h-5 w-5 mr-2" />
                      Privacy Settings
                    </Button>
                  </div>
                </Card>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
