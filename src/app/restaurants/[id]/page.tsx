'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { restaurantsApi, productsApi, packagesApi } from '../../../services/api';
import { Restaurant, Product, Package } from '../../../types';
import { Button } from '../../../components/Button';
import { Card } from '../../../components/Card';
import { ProductCard } from '../../../components/ProductCard';
import { CartButton } from '../../../components/CartButton';
import { AuthButton } from '../../../components/AuthButton';
import { ArrowLeftIcon, StarIcon, MapPinIcon, ClockIcon, PhoneIcon, ShoppingCartIcon, CubeIcon } from '@heroicons/react/24/outline';

type PurchaseMode = 'a-la-carte' | 'combo-packages';

export default function RestaurantDetailPage() {
  const params = useParams();
  const restaurantId = params.id as string;
  
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [packages, setPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [purchaseMode, setPurchaseMode] = useState<PurchaseMode>('a-la-carte');

  useEffect(() => {
    loadRestaurantData();
  }, [restaurantId]);

  const loadRestaurantData = async () => {
    try {
      setLoading(true);
      const [restaurantResponse, productsResponse, packagesResponse] = await Promise.all([
        restaurantsApi.getById(restaurantId),
        productsApi.getByRestaurant(restaurantId),
        packagesApi.getByRestaurant(restaurantId)
      ]);
      
      setRestaurant(restaurantResponse.data);
      setProducts(productsResponse.data);
      setPackages(packagesResponse.data);
    } catch (err) {
      console.error('Error loading restaurant data:', err);
      setError('Failed to load restaurant data');
    } finally {
      setLoading(false);
    }
  };

  const formatCuisine = (cuisine: string) => {
    return cuisine.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  const formatDeliveryTime = (minutes: number) => {
    if (minutes < 60) return `${minutes} min`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
  };

  const getCuisineColor = (cuisine: string) => {
    const colors: Record<string, string> = {
      'italian': 'bg-red-100 text-red-800',
      'japanese': 'bg-red-100 text-red-800',
      'chinese': 'bg-yellow-100 text-yellow-800',
      'mexican': 'bg-green-100 text-green-800',
      'indian': 'bg-orange-100 text-orange-800',
      'thai': 'bg-blue-100 text-blue-800',
      'american': 'bg-blue-100 text-blue-800',
      'mediterranean': 'bg-blue-100 text-blue-800',
      'french': 'bg-blue-100 text-blue-800',
      'greek': 'bg-blue-100 text-blue-800',
      'turkish': 'bg-red-100 text-red-800',
      'lebanese': 'bg-green-100 text-green-800',
      'kosher': 'bg-purple-100 text-purple-800',
      'other': 'bg-gray-100 text-gray-800',
    };
    return colors[cuisine] || colors['other'];
  };

  const groupProductsByCategory = () => {
    const grouped: Record<string, Product[]> = {};
    products.forEach(product => {
      if (!grouped[product.category]) {
        grouped[product.category] = [];
      }
      grouped[product.category].push(product);
    });
    return grouped;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error || !restaurant) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Restaurant Not Found</h1>
          <p className="text-gray-600 mb-4">{error || 'The restaurant you are looking for does not exist.'}</p>
          <Button onClick={() => window.history.back()}>
            <ArrowLeftIcon className="h-5 w-5 mr-2" />
            Go Back
          </Button>
        </div>
      </div>
    );
  }

  const groupedProducts = groupProductsByCategory();

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center space-x-4">
              <Button onClick={() => window.history.back()} variant="secondary" size="sm">
                <ArrowLeftIcon className="h-5 w-5 mr-2" />
                Back
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{restaurant.name}</h1>
                <p className="text-gray-600">{restaurant.description}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <CartButton />
              <AuthButton />
            </div>
          </div>
        </div>
      </div>

      {/* Restaurant Info */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex items-center space-x-2">
              <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCuisineColor(restaurant.cuisineType)}`}>
                {formatCuisine(restaurant.cuisineType)}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <StarIcon className="h-5 w-5 text-yellow-400" />
              <span className="text-sm text-gray-600">
                {restaurant.rating.toFixed(1)} ({restaurant.reviewCount} reviews)
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <ClockIcon className="h-5 w-5 text-gray-400" />
              <span className="text-sm text-gray-600">
                {formatDeliveryTime(restaurant.estimatedDeliveryTime)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Purchase Mode Tabs */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            <button
              onClick={() => setPurchaseMode('a-la-carte')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                purchaseMode === 'a-la-carte'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center space-x-2">
                <ShoppingCartIcon className="h-5 w-5" />
                <span>A La Carte (Build Your Own Meal)</span>
              </div>
            </button>
            <button
              onClick={() => setPurchaseMode('combo-packages')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                purchaseMode === 'combo-packages'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
                             <div className="flex items-center space-x-2">
                 <CubeIcon className="h-5 w-5" />
                 <span>Combo Packages</span>
               </div>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {purchaseMode === 'a-la-carte' ? (
          <div>
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Build Your Shabbat Meal</h2>
              <p className="text-gray-600">Select individual items to create your perfect Shabbat meal</p>
            </div>

            {/* Product Categories */}
            {Object.entries(groupedProducts).map(([category, categoryProducts]) => (
              <div key={category} className="mb-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-4 capitalize">
                  {category.replace('_', ' ')}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categoryProducts.map((product) => (
                    <ProductCard key={product.id} product={product} restaurantId={restaurant.id} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div>
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Combo Packages</h2>
              <p className="text-gray-600">Pre-configured packages for easy Shabbat meal planning</p>
            </div>

            {packages.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {packages.map((package_) => (
                  <Card key={package_.id} className="overflow-hidden">
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-lg font-semibold text-gray-900">{package_.name}</h3>
                        <span className="text-2xl font-bold text-blue-600">${package_.price}</span>
                      </div>
                      
                      {package_.description && (
                        <p className="text-gray-600 mb-4">{package_.description}</p>
                      )}
                      
                      {package_.servingInfo && (
                        <p className="text-sm text-gray-500 mb-4">Serves: {package_.servingInfo}</p>
                      )}

                      <div className="mb-4">
                        <h4 className="font-medium text-gray-900 mb-2">Package Includes:</h4>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {package_.rules.map((rule, index) => (
                            <li key={index}>
                              • Choose {rule.select} from {rule.category}
                              {rule.description && ` (${rule.description})`}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <Button 
                        onClick={() => window.location.href = `/packages/${package_.id}`}
                        className="w-full"
                        variant="primary"
                      >
                        Select Package
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
                             <div className="text-center py-12">
                 <CubeIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                 <h3 className="text-lg font-medium text-gray-900 mb-2">No packages available</h3>
                <p className="text-gray-600">
                  This restaurant doesn't have any combo packages yet. Try the A La Carte option instead.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
