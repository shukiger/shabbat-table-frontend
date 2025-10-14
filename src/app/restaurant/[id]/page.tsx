'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useCart } from '../../../contexts/CartContext';
import { useAuth } from '../../../contexts/AuthContext';
import { restaurantsApi, productsApi } from '../../../services/api';
import { Restaurant, Product } from '../../../types';
import { Button } from '../../../components/Button';
import { Card } from '../../../components/Card';
import { KosherBadge } from '../../../components/KosherBadge';
import { CartButton } from '../../../components/CartButton';
import { AuthButton } from '../../../components/AuthButton';
import { LoadingSpinner } from '../../../components/LoadingSpinner';
import { 
  ArrowLeftIcon, 
  MapPinIcon, 
  PhoneIcon, 
  ClockIcon,
  StarIcon,
  HeartIcon,
  ShareIcon,
  TruckIcon,
  ShoppingBagIcon
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartSolidIcon } from '@heroicons/react/24/solid';

export default function RestaurantDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { addItem } = useCart();
  const { user } = useAuth();
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    if (params.id) {
      loadRestaurantData(params.id as string);
    }
  }, [params.id]);

  const loadRestaurantData = async (restaurantId: string) => {
    try {
      setLoading(true);
      
      // Load restaurant details and menu in parallel
      const [restaurantResponse, menuResponse] = await Promise.all([
        restaurantsApi.getById(restaurantId),
        productsApi.getMenuByRestaurant(restaurantId)
      ]);

      setRestaurant(restaurantResponse.data);
      setProducts(menuResponse.data);
    } catch (error) {
      console.error('Error loading restaurant data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = (product: Product) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      restaurantId: product.restaurantId,
    });
  };

  const categories = ['all', ...Array.from(new Set(products.map(p => p.category)))];
  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <LoadingSpinner size="lg" text="Loading restaurant..." />
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Restaurant Not Found</h1>
          <Button onClick={() => router.push('/')} variant="primary">
            Back to Home
          </Button>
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
              <Button 
                variant="secondary" 
                size="sm" 
                onClick={() => router.back()}
                className="mr-4"
              >
                <ArrowLeftIcon className="h-4 w-4 mr-2" />
                Back
              </Button>
              <h1 className="text-2xl font-bold text-gray-900">{restaurant.name}</h1>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className="p-2 rounded-full hover:bg-gray-100"
              >
                {isFavorite ? (
                  <HeartSolidIcon className="h-6 w-6 text-red-500" />
                ) : (
                  <HeartIcon className="h-6 w-6 text-gray-400" />
                )}
              </button>
              <button className="p-2 rounded-full hover:bg-gray-100">
                <ShareIcon className="h-6 w-6 text-gray-400" />
              </button>
              <CartButton />
              <AuthButton />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Restaurant Header */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-8">
          <div className="relative h-64 bg-gray-200">
            {restaurant.coverImage ? (
              <img 
                src={restaurant.coverImage} 
                alt={restaurant.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center">
                <span className="text-white text-4xl font-bold">{restaurant.name.charAt(0)}</span>
              </div>
            )}
            <div className="absolute top-4 right-4">
              <KosherBadge level={restaurant.kosherLevel || 'regular'} />
            </div>
          </div>
          
          <div className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">{restaurant.name}</h2>
                <p className="text-gray-600 mb-4">{restaurant.description}</p>
                
                <div className="flex items-center space-x-6 text-sm text-gray-600">
                  <div className="flex items-center">
                    <StarIcon className="h-4 w-4 text-yellow-400 mr-1" />
                    <span className="font-medium">{restaurant.rating.toFixed(1)}</span>
                    <span className="ml-1">({restaurant.reviewCount} reviews)</span>
                  </div>
                  <div className="flex items-center">
                    <ClockIcon className="h-4 w-4 mr-1" />
                    <span>{restaurant.estimatedDeliveryTime} min</span>
                  </div>
                  <div className="flex items-center">
                    <TruckIcon className="h-4 w-4 mr-1" />
                    <span>${restaurant.deliveryFee} delivery</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="flex items-center">
                <MapPinIcon className="h-4 w-4 text-gray-400 mr-2" />
                <span>{restaurant.address}, {restaurant.city}</span>
              </div>
              {restaurant.phone && (
                <div className="flex items-center">
                  <PhoneIcon className="h-4 w-4 text-gray-400 mr-2" />
                  <a href={`tel:${restaurant.phone}`} className="text-blue-600 hover:underline">
                    {restaurant.phone}
                  </a>
                </div>
              )}
              {restaurant.website && (
                <div className="flex items-center">
                  <span className="text-gray-400 mr-2">🌐</span>
                  <a href={restaurant.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                    Visit Website
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Menu Categories */}
        <div className="mb-6">
          <div className="flex space-x-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {category === 'all' ? 'All Items' : category.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="overflow-hidden">
              <div className="relative">
                {product.image ? (
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-48 object-cover"
                  />
                ) : (
                  <div className="w-full h-48 bg-gray-200 flex items-center justify-center">
                    <span className="text-gray-400 text-lg">{product.name.charAt(0)}</span>
                  </div>
                )}
                {product.status === 'out_of_stock' && (
                  <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                    <span className="text-white font-semibold">Out of Stock</span>
                  </div>
                )}
              </div>
              
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-gray-900">{product.name}</h3>
                  <span className="text-lg font-bold text-gray-900">${product.price.toFixed(2)}</span>
                </div>
                
                {product.description && (
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>
                )}
                
                {product.servingInfo && (
                  <p className="text-xs text-blue-600 mb-3">{product.servingInfo}</p>
                )}
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2 text-xs text-gray-500">
                    {product.isVegetarian && <span className="bg-green-100 text-green-800 px-2 py-1 rounded">Veg</span>}
                    {product.isVegan && <span className="bg-green-100 text-green-800 px-2 py-1 rounded">Vegan</span>}
                    {product.isGlutenFree && <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">GF</span>}
                    {product.isSpicy && <span className="bg-red-100 text-red-800 px-2 py-1 rounded">Spicy</span>}
                  </div>
                  
                  <Button
                    size="sm"
                    variant="primary"
                    onClick={() => handleAddToCart(product)}
                    disabled={product.status === 'out_of_stock'}
                    className="flex items-center"
                  >
                    <ShoppingBagIcon className="h-4 w-4 mr-1" />
                    Add
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <ShoppingBagIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No items found</h3>
            <p className="text-gray-600">Try selecting a different category.</p>
          </div>
        )}
      </div>
    </div>
  );
}
