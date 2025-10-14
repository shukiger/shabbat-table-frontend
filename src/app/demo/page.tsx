'use client';

import { useState, useEffect } from 'react';
import { useCart } from '../../contexts/CartContext';
import { useAuth } from '../../contexts/AuthContext';
import { restaurantsApi } from '../../services/api';
import { Restaurant, CuisineType, RestaurantStatus } from '../../types';
import { KosherBadge } from '../../components/KosherBadge';
import { LoadingSpinner } from '../../components/LoadingSpinner';
import { Header } from '../../components/Header';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { 
  StarIcon, 
  MapPinIcon, 
  ClockIcon, 
  PhoneIcon,
  ShoppingCartIcon,
  UserIcon,
  HeartIcon,
  ShareIcon
} from '@heroicons/react/24/outline';

export default function DemoPage() {
  const { items, addItem } = useCart();
  const { user, isAuthenticated } = useAuth();
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedRestaurant, setSelectedRestaurant] = useState<Restaurant | null>(null);

  useEffect(() => {
    loadRestaurants();
  }, []);

  const loadRestaurants = async () => {
    try {
      setLoading(true);
      const response = await restaurantsApi.getAll();
      setRestaurants(response.data.slice(0, 3)); // Show only 3 for demo
    } catch (error) {
      console.error('Error loading restaurants:', error);
      // Demo fallback data
      setRestaurants([
        {
          id: 'demo-1',
          name: 'Shabbat Delights Catering',
          description: 'Premium kosher catering specializing in Shabbat events, Bar/Bat Mitzvahs, and special occasions',
          cuisineType: CuisineType.KOSHER,
          status: RestaurantStatus.ACTIVE,
          address: '456 Shabbat Avenue',
          city: 'New York',
          state: 'NY',
          zipCode: '10002',
          country: 'USA',
          rating: 4.8,
          reviewCount: 89,
          minimumOrder: 100,
          deliveryFee: 0,
          estimatedDeliveryTime: 60,
          isDeliveryAvailable: false,
          isPickupAvailable: true,
          shabbatCutoffTime: 'Wednesday 3:00 PM',
          offersCatering: true,
          ownerId: 'demo-owner',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 'demo-2',
          name: 'Kosher Elegance Events',
          description: 'Luxury kosher catering for the most special Shabbat celebrations and life cycle events',
          cuisineType: CuisineType.KOSHER,
          status: RestaurantStatus.ACTIVE,
          address: '789 Event Plaza',
          city: 'Brooklyn',
          state: 'NY',
          zipCode: '11201',
          country: 'USA',
          rating: 4.9,
          reviewCount: 156,
          minimumOrder: 150,
          deliveryFee: 0,
          estimatedDeliveryTime: 90,
          isDeliveryAvailable: false,
          isPickupAvailable: true,
          shabbatCutoffTime: 'Tuesday 6:00 PM',
          offersCatering: true,
          ownerId: 'demo-owner-2',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: 'demo-3',
          name: 'Maria\'s Italian Kitchen',
          description: 'Authentic Italian cuisine with fresh ingredients and traditional recipes',
          cuisineType: CuisineType.ITALIAN,
          status: RestaurantStatus.ACTIVE,
          address: '123 Main St',
          city: 'New York',
          state: 'NY',
          zipCode: '10001',
          country: 'USA',
          rating: 4.5,
          reviewCount: 234,
          minimumOrder: 15,
          deliveryFee: 3,
          estimatedDeliveryTime: 45,
          isDeliveryAvailable: true,
          isPickupAvailable: true,
          ownerId: 'demo-owner-3',
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (restaurant: Restaurant) => {
    // Demo: Add a sample item to cart
    addItem({
      id: `demo-item-${restaurant.id}`,
      name: 'Sample Shabbat Meal',
      price: 25.99,
      restaurantId: restaurant.id,
    });
  };

  const cartItemCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header title="Shuk.info - Demo" />
      
      {/* Demo Banner */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">🎉 Welcome to Shuk.info Demo!</h1>
              <p className="text-blue-100">Experience the future of kosher food ordering</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <div className="text-sm text-blue-200">Cart Items</div>
                <div className="text-2xl font-bold">{cartItemCount}</div>
              </div>
              <ShoppingCartIcon className="h-8 w-8" />
            </div>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Discover Kosher Excellence
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            From traditional Shabbat meals to gourmet catering, find the perfect kosher dining experience 
            for your special occasions.
          </p>
        </div>

        {/* Demo Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <Card className="p-6 text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <HeartIcon className="h-8 w-8 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Kosher Certified</h3>
            <p className="text-gray-600">All restaurants are certified kosher with proper supervision</p>
          </Card>
          
          <Card className="p-6 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <ClockIcon className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Shabbat Ready</h3>
            <p className="text-gray-600">Order by cutoff time for perfect Shabbat meal delivery</p>
          </Card>
          
          <Card className="p-6 text-center">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShareIcon className="h-8 w-8 text-purple-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Easy Ordering</h3>
            <p className="text-gray-600">Simple checkout process with secure payment processing</p>
          </Card>
        </div>

        {/* Restaurants Section */}
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Featured Restaurants</h3>
          
          {loading ? (
            <div className="text-center py-12">
              <LoadingSpinner size="lg" text="Loading restaurants..." />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {restaurants.map((restaurant) => (
                <Card key={restaurant.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="h-48 bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center">
                    <div className="text-center text-white">
                      <div className="text-4xl mb-2">🍽️</div>
                      <div className="text-lg font-semibold">{restaurant.name}</div>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-xl font-bold text-gray-900">{restaurant.name}</h4>
                      <KosherBadge level="glatt" size="sm" />
                    </div>
                    
                    <p className="text-gray-600 mb-4 line-clamp-2">{restaurant.description}</p>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-sm text-gray-500">
                        <MapPinIcon className="h-4 w-4 mr-2" />
                        {restaurant.address}, {restaurant.city}
                      </div>
                      <div className="flex items-center text-sm text-gray-500">
                        <StarIcon className="h-4 w-4 mr-2 text-yellow-400" />
                        {restaurant.rating.toFixed(1)} ({restaurant.reviewCount} reviews)
                      </div>
                      {restaurant.shabbatCutoffTime && (
                        <div className="flex items-center text-sm text-gray-500">
                          <ClockIcon className="h-4 w-4 mr-2" />
                          Cutoff: {restaurant.shabbatCutoffTime}
                        </div>
                      )}
                    </div>
                    
                    <div className="flex space-x-3">
                      <Button 
                        variant="primary" 
                        size="sm" 
                        onClick={() => handleAddToCart(restaurant)}
                        className="flex-1"
                      >
                        <ShoppingCartIcon className="h-4 w-4 mr-2" />
                        Add to Cart
                      </Button>
                      <Button 
                        variant="secondary" 
                        size="sm"
                        onClick={() => setSelectedRestaurant(restaurant)}
                      >
                        View Menu
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </div>

        {/* Demo Stats */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Demo Statistics</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">{restaurants.length}</div>
              <div className="text-gray-600">Restaurants</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">50+</div>
              <div className="text-gray-600">Menu Items</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600">100%</div>
              <div className="text-gray-600">Kosher Certified</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-orange-600">24/7</div>
              <div className="text-gray-600">Order Support</div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg p-8 text-white">
          <h3 className="text-2xl font-bold mb-4">Ready to Experience the Full Platform?</h3>
          <p className="text-blue-100 mb-6">
            This demo showcases the core features. The full platform includes complete ordering, 
            payment processing, restaurant management, and more.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="lg">
              <UserIcon className="h-5 w-5 mr-2" />
              Create Account
            </Button>
            <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-blue-600">
              Learn More
            </Button>
          </div>
        </div>
      </div>

      {/* Restaurant Modal */}
      {selectedRestaurant && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold">{selectedRestaurant.name}</h3>
                <Button 
                  variant="secondary" 
                  size="sm"
                  onClick={() => setSelectedRestaurant(null)}
                >
                  ✕
                </Button>
              </div>
              
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-semibold text-gray-900">Sample Menu Items:</h4>
                    <ul className="mt-2 space-y-1 text-sm text-gray-600">
                      <li>• Fresh Challah - $8.99</li>
                      <li>• Gefilte Fish - $24.99</li>
                      <li>• Brisket with Gravy - $28.99</li>
                      <li>• Chicken Soup - $18.99</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">Restaurant Info:</h4>
                    <div className="mt-2 space-y-1 text-sm text-gray-600">
                      <div>📍 {selectedRestaurant.address}</div>
                      <div>⭐ {selectedRestaurant.rating.toFixed(1)} rating</div>
                      <div>🕒 {selectedRestaurant.estimatedDeliveryTime} min delivery</div>
                      <div>💰 Min order: ${selectedRestaurant.minimumOrder}</div>
                    </div>
                  </div>
                </div>
                
                <div className="pt-4 border-t">
                  <Button 
                    variant="primary" 
                    onClick={() => {
                      handleAddToCart(selectedRestaurant);
                      setSelectedRestaurant(null);
                    }}
                    className="w-full"
                  >
                    <ShoppingCartIcon className="h-5 w-5 mr-2" />
                    Add Sample Items to Cart
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
