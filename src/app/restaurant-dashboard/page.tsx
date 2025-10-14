'use client';

import { useState, useEffect } from 'react';
import { CuisineType, RestaurantStatus } from '../../types';
import { useRouter } from 'next/navigation';
import { AuthButton } from '../../components/AuthButton';
import { 
  ChartBarIcon, 
  ShoppingBagIcon, 
  CogIcon, 
  UserGroupIcon,
  CurrencyDollarIcon,
  ClockIcon,
  ExclamationTriangleIcon,
  ClipboardDocumentListIcon,
  Bars3Icon,
  CubeIcon,
  Cog6ToothIcon
} from '@heroicons/react/24/outline';
import { Card } from '../../components/Card';

export default function RestaurantDashboard() {
  const router = useRouter();
  const [restaurant, setRestaurant] = useState<any>(null);
  const [recentOrders, setRecentOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalOrders: 0,
    pendingOrders: 0,
    totalRevenue: 0,
    averageOrderValue: 0,
  });

  useEffect(() => {
    // MVP: Use mock data immediately
    setLoading(false);
    
    const mockRestaurant = {
      id: 'demo-restaurant',
      name: 'Shabbat Delights',
      description: 'Premium kosher catering for Shabbat and special events',
      cuisineType: CuisineType.KOSHER,
      status: RestaurantStatus.ACTIVE,
      address: '123 Shabbat Street',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'USA',
      phone: '+1-555-SHABBAT',
      website: 'https://shabbatdelights.com',
      rating: 4.8,
      reviewCount: 127,
      minimumOrder: 25,
      deliveryFee: 5,
      estimatedDeliveryTime: 45,
      isDeliveryAvailable: true,
      isPickupAvailable: true,
      shabbatCutoffTime: 'Thursday 5:00 PM',
      cateringDescription: 'Specializing in Shabbat catering with traditional and modern kosher cuisine',
      sampleMenus: ['https://example.com/menu1.pdf', 'https://example.com/menu2.pdf'],
      offersCatering: true,
      ownerId: 'demo-owner',
      createdAt: new Date(),
      updatedAt: new Date(),
      owner: {
        id: 'demo-owner',
        firstName: 'Sarah',
        lastName: 'Cohen',
        email: 'sarah@shabbatdelights.com',
        phone: '+1-555-SHABBAT',
        role: 'restaurant_owner',
        status: 'active'
      }
    };
    
    setRestaurant(mockRestaurant);
    
    // Mock orders data
    const mockOrders = [
      {
        id: 'order-1',
        orderItems: [{ name: 'Challah & Wine Set', quantity: 2, price: 45 }],
        totalAmount: 90,
        status: 'PENDING',
        createdAt: new Date()
      },
      {
        id: 'order-2',
        orderItems: [{ name: 'Fish Course', quantity: 1, price: 35 }],
        totalAmount: 35,
        status: 'CONFIRMED',
        createdAt: new Date()
      },
      {
        id: 'order-3',
        orderItems: [{ name: 'Main Course', quantity: 3, price: 28 }],
        totalAmount: 84,
        status: 'DELIVERED',
        createdAt: new Date()
      }
    ];
    
    setRecentOrders(mockOrders);
    
    // Calculate stats
    const totalOrders = mockOrders.length;
    const pendingOrders = mockOrders.filter(order => order.status === 'PENDING').length;
    const totalRevenue = mockOrders.reduce((sum, order) => sum + order.totalAmount, 0);
    const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;
    
    setStats({
      totalOrders,
      pendingOrders,
      totalRevenue,
      averageOrderValue,
    });
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING':
        return 'bg-yellow-100 text-yellow-800';
      case 'CONFIRMED':
        return 'bg-blue-100 text-blue-800';
      case 'IN_PREPARATION':
        return 'bg-orange-100 text-orange-800';
      case 'OUT_FOR_DELIVERY':
        return 'bg-purple-100 text-purple-800';
      case 'DELIVERED':
        return 'bg-green-100 text-green-800';
      case 'CANCELLED':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatStatus = (status: string) => {
    return status.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between py-4">
              <h1 className="text-2xl font-bold text-gray-900">Restaurant Dashboard</h1>
              <AuthButton />
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">No Restaurant Found</h2>
            <p className="text-gray-600 mb-6">
              You don't have a restaurant registered yet. Please contact support to set up your restaurant.
            </p>
            <button 
              onClick={() => router.push('/')} 
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Back to Home
            </button>
          </div>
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
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Restaurant Dashboard</h1>
              <p className="text-sm text-gray-500">{restaurant.name}</p>
            </div>
            <AuthButton />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <div onClick={() => router.push('/restaurant-dashboard/orders')} className="cursor-pointer">
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center">
                <div className="p-3 bg-blue-100 rounded-lg">
                  <ClipboardDocumentListIcon className="h-6 w-6 text-blue-600" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900">Orders</h3>
                  <p className="text-gray-600">Manage incoming orders</p>
                </div>
              </div>
            </Card>
          </div>

          <div onClick={() => router.push('/restaurant-dashboard/menu')} className="cursor-pointer">
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center">
                <div className="p-3 bg-green-100 rounded-lg">
                  <Bars3Icon className="h-6 w-6 text-green-600" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900">Menu Management</h3>
                  <p className="text-gray-600">Add and edit menu items</p>
                </div>
              </div>
            </Card>
          </div>

          <div onClick={() => router.push('/restaurant-dashboard/packages')} className="cursor-pointer">
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center">
                <div className="p-3 bg-purple-100 rounded-lg">
                                   <CubeIcon className="h-6 w-6 text-purple-600" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900">Package Management</h3>
                  <p className="text-gray-600">Create combo packages</p>
                </div>
              </div>
            </Card>
          </div>

          <div onClick={() => router.push('/restaurant-dashboard/leads')} className="cursor-pointer">
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center">
                <div className="p-3 bg-yellow-100 rounded-lg">
                  <UserGroupIcon className="h-6 w-6 text-yellow-600" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900">Catering Leads</h3>
                  <p className="text-gray-600">Manage catering requests</p>
                </div>
              </div>
            </Card>
          </div>

          <div onClick={() => router.push('/restaurant-dashboard/analytics')} className="cursor-pointer">
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center">
                <div className="p-3 bg-indigo-100 rounded-lg">
                  <ChartBarIcon className="h-6 w-6 text-indigo-600" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900">Analytics</h3>
                  <p className="text-gray-600">View performance metrics</p>
                </div>
              </div>
            </Card>
          </div>

          <div onClick={() => router.push('/restaurant-dashboard/settings')} className="cursor-pointer">
            <Card className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center">
                <div className="p-3 bg-gray-100 rounded-lg">
                  <Cog6ToothIcon className="h-6 w-6 text-gray-600" />
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-semibold text-gray-900">Settings</h3>
                  <p className="text-gray-600">Configure restaurant settings</p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="p-2 bg-blue-100 rounded-lg">
                <ChartBarIcon className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Orders</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.totalOrders}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="p-2 bg-yellow-100 rounded-lg">
                <ClockIcon className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Pending Orders</p>
                <p className="text-2xl font-semibold text-gray-900">{stats.pendingOrders}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 rounded-lg">
                <CurrencyDollarIcon className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Revenue</p>
                <p className="text-2xl font-semibold text-gray-900">${stats.totalRevenue.toFixed(2)}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center">
              <div className="p-2 bg-purple-100 rounded-lg">
                <ExclamationTriangleIcon className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Avg Order Value</p>
                <p className="text-2xl font-semibold text-gray-900">${stats.averageOrderValue.toFixed(2)}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="bg-white rounded-lg shadow-md">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Recent Orders</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Order ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Items</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{order.id}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {order.orderItems.map((item: any, index: number) => (
                        <div key={index}>
                          {item.quantity}x {item.name}
                        </div>
                      ))}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${order.totalAmount.toFixed(2)}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(order.status)}`}>
                        {formatStatus(order.status)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Shabbat Settings */}
        <div className="mt-8 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Shabbat Settings</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Shabbat Cut-off Time</label>
              <p className="text-sm text-gray-600">{restaurant.shabbatCutoffTime}</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Catering Available</label>
              <p className="text-sm text-gray-600">{restaurant.offersCatering ? 'Yes' : 'No'}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

