'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { restaurantsApi } from '../services/api';
import { Restaurant, CuisineType, RestaurantStatus } from '../types';
import { KosherBadge } from '../components/KosherBadge';
import AdvancedSearch from '../components/AdvancedSearch';
import NotificationBell from '../components/NotificationBell';
import ShabbatTimingAlerts from '../components/ShabbatTimingAlerts';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { Header } from '../components/Header';

export default function HomePage() {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [filteredRestaurants, setFilteredRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const { user, login } = useAuth();
  const { items, toggleCart } = useCart();

  useEffect(() => {
    loadRestaurants();
  }, []);

  const loadRestaurants = async () => {
    try {
      setLoading(true);
      const response = await restaurantsApi.getAll();
      setRestaurants(response.data);
      setFilteredRestaurants(response.data);
    } catch (error) {
      console.error('Error loading restaurants:', error);
      // Set mock data for development
      const mockRestaurants = [
        {
          id: '1',
          name: 'Shabbat Delights',
          description: 'Premium kosher catering specializing in Shabbat meals',
          cuisineType: CuisineType.KOSHER,
          status: RestaurantStatus.ACTIVE,
          address: '123 Shabbat Street',
          city: 'New York',
          state: 'NY',
          zipCode: '10001',
          country: 'USA',
          rating: 4.8,
          reviewCount: 89,
          minimumOrder: 25,
          deliveryFee: 5,
          estimatedDeliveryTime: 45,
          isDeliveryAvailable: true,
          isPickupAvailable: true,
          kosherLevel: 'glatt' as const,
          shabbatCutoffTime: 'Thursday 2:00 PM',
          offersCatering: true,
          ownerId: '1',
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      ];
      setRestaurants(mockRestaurants);
      setFilteredRestaurants(mockRestaurants);
    } finally {
      setLoading(false);
    }
  };

  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header title="SHUK - Catering Market & Shabbat Meals" />
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center space-x-8">
              <div className="flex items-center space-x-3">
                <div className="text-2xl">🍽️</div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">SHUK.INFO</h1>
                  <p className="text-sm text-gray-600">Kosher Food Marketplace & Shabbat Meals</p>
                </div>
              </div>
              <nav className="flex space-x-6">
                        <Link href="/" className="text-gray-700 hover:text-blue-600 font-medium">
                          Market
                        </Link>
                <a href="/shabbat-events" className="text-gray-700 hover:text-blue-600 font-medium">
                  Events
                </a>
                <a href="/restaurant-dashboard" className="text-gray-700 hover:text-blue-600 font-medium">
                  Restaurant Portal
                </a>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <NotificationBell />
              <button
                onClick={toggleCart}
                className="relative p-2 text-gray-700 hover:text-gray-900"
              >
                🛒
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </button>
              {user ? (
                <span className="text-sm text-gray-700">Welcome, {user.firstName}!</span>
              ) : (
                <button
                  onClick={() => {
                    // For demo purposes, use mock credentials
                    login('demo@example.com', 'password123');
                  }}
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  Login
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Shabbat Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-4 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-xl font-semibold">🕯️ Shabbat Ordering Deadline</h2>
          <p className="text-sm opacity-90">Order by Thursday 5:00 PM for this week's Shabbat</p>
          <p className="text-xs opacity-75 mt-1">הזמנה עד יום חמישי 17:00 לשבת השבוע</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Kosher Restaurants</h2>
        
        {/* Advanced Search */}
        <AdvancedSearch 
          onSearch={(filters) => {
            // Filter restaurants based on search criteria
            let filtered = restaurants;
            
            if (filters.query) {
              filtered = filtered.filter(restaurant => 
                restaurant.name.toLowerCase().includes(filters.query.toLowerCase()) ||
                restaurant.description?.toLowerCase().includes(filters.query.toLowerCase())
              );
            }
            
            if (filters.cuisineType) {
              filtered = filtered.filter(restaurant => 
                restaurant.cuisineType === filters.cuisineType
              );
            }
            
            if (filters.minRating > 0) {
              filtered = filtered.filter(restaurant => 
                restaurant.rating >= filters.minRating
              );
            }
            
            setFilteredRestaurants(filtered);
          }}
          onClear={() => setFilteredRestaurants(restaurants)}
        />
        
        {/* Results Counter */}
        {!loading && (
          <div className="mb-4 text-sm text-gray-600">
            Showing {filteredRestaurants.length} of {restaurants.length} restaurants
          </div>
        )}
        
        {loading ? (
          <div className="text-center py-12">
            <LoadingSpinner size="lg" text="Loading restaurants..." />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRestaurants.map((restaurant) => (
              <div key={restaurant.id} className="bg-white rounded-lg shadow-md border border-gray-200 p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{restaurant.name}</h3>
                  <KosherBadge level={restaurant.kosherLevel || 'regular'} size="sm" />
                </div>
                <p className="text-gray-600 text-sm mb-4">{restaurant.description}</p>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm text-gray-500 capitalize">{restaurant.cuisineType}</span>
                  {restaurant.offersCatering && (
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">Catering</span>
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-500">
                    {restaurant.shabbatCutoffTime && (
                      <span>Cutoff: {restaurant.shabbatCutoffTime}</span>
                    )}
                  </div>
                  <a
                    href={`/restaurant/${restaurant.id}`}
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 text-sm"
                  >
                    View Menu
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Shabbat Timing Alerts */}
      <ShabbatTimingAlerts />
    </div>
  );
}
