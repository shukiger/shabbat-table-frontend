'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '../../../contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { restaurantsApi, productsApi } from '../../../services/api';
import { Restaurant, Product, ProductCategory, UserRole, ProductStatus } from '../../../types';
import { Button } from '../../../components/Button';
import { Card } from '../../../components/Card';
import { AuthButton } from '../../../components/AuthButton';
import { 
  ArrowLeftIcon,
  PlusIcon,
  PencilIcon,
  TrashIcon,
  EyeIcon,
  EyeSlashIcon
} from '@heroicons/react/24/outline';

export default function MenuManagement() {
  const { user, isAuthenticated } = useAuth();
  const router = useRouter();
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | ''>('');

  useEffect(() => {
    if (!isAuthenticated || user?.role !== UserRole.RESTAURANT_OWNER) {
      router.push('/');
      return;
    }

    loadMenuData();
  }, [isAuthenticated, user]);

  const loadMenuData = async () => {
    try {
      setLoading(true);
      
      // Get restaurant owned by current user
      const restaurantsResponse = await restaurantsApi.getByOwner(user!.id);
      if (restaurantsResponse.data.length > 0) {
        const userRestaurant = restaurantsResponse.data[0];
        setRestaurant(userRestaurant);
        
        // Get all products for this restaurant
        const productsResponse = await productsApi.getByRestaurant(userRestaurant.id);
        setProducts(productsResponse.data);
      }
    } catch (error) {
      console.error('Error loading menu data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProduct = async (productId: string) => {
    if (!confirm('Are you sure you want to delete this menu item?')) {
      return;
    }

    try {
      await productsApi.delete(productId);
      setProducts(products.filter(p => p.id !== productId));
    } catch (error) {
      console.error('Error deleting product:', error);
      alert('Failed to delete menu item');
    }
  };

  const handleToggleProductStatus = async (productId: string, currentStatus: string) => {
    try {
      const newStatus = currentStatus === ProductStatus.AVAILABLE ? ProductStatus.OUT_OF_STOCK : ProductStatus.AVAILABLE;
      await productsApi.update(productId, { status: newStatus });
      setProducts(products.map(p => 
        p.id === productId ? { ...p, status: newStatus } : p
      ));
    } catch (error) {
      console.error('Error updating product status:', error);
      alert('Failed to update menu item status');
    }
  };

  const filteredProducts = selectedCategory 
    ? products.filter(p => p.category === selectedCategory)
    : products;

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
              <h1 className="text-2xl font-bold text-gray-900">Menu Management</h1>
              <AuthButton />
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Card className="p-8 text-center">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">No Restaurant Found</h2>
            <p className="text-gray-600 mb-6">
              You don't have a restaurant registered yet.
            </p>
            <Button onClick={() => router.push('/restaurant-dashboard')} variant="primary">
              Back to Dashboard
            </Button>
          </Card>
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
                onClick={() => router.push('/restaurant-dashboard')}
                className="mr-4"
              >
                <ArrowLeftIcon className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Menu Management</h1>
                <p className="text-sm text-gray-500">{restaurant.name}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button 
                variant="primary"
                onClick={() => router.push('/restaurant-dashboard/menu/add')}
              >
                <PlusIcon className="h-5 w-5 mr-2" />
                Add Menu Item
              </Button>
              <AuthButton />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Category Filter */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Filter by Category
          </label>
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value as ProductCategory | '')}
            className="w-full md:w-64 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Categories</option>
            {Object.values(ProductCategory).map((category) => (
              <option key={category} value={category}>
                {category.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}
              </option>
            ))}
          </select>
        </div>

        {/* Menu Items */}
        {filteredProducts.length === 0 ? (
          <Card className="p-8 text-center">
            <div className="text-gray-400 mb-4">
              <PlusIcon className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No menu items yet</h3>
            <p className="text-gray-600 mb-6">
              {selectedCategory 
                ? `No items in the ${selectedCategory.replace('_', ' ').toLowerCase()} category`
                : 'Start by adding your first menu item'
              }
            </p>
            <Button 
              variant="primary"
              onClick={() => router.push('/restaurant-dashboard/menu/add')}
            >
              <PlusIcon className="h-5 w-5 mr-2" />
              Add Menu Item
            </Button>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <Card key={product.id} className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{product.name}</h3>
                    <p className="text-sm text-gray-600 mt-1">{product.description}</p>
                    <p className="text-lg font-medium text-gray-900 mt-2">
                      ${product.price.toFixed(2)}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2 ml-4">
                    <button
                      onClick={() => handleToggleProductStatus(product.id, product.status)}
                      className="p-1 rounded-full hover:bg-gray-100 transition-colors"
                      title={product.status === ProductStatus.AVAILABLE ? 'Deactivate' : 'Activate'}
                    >
                      {product.status === ProductStatus.AVAILABLE ? (
                        <EyeIcon className="h-4 w-4 text-green-600" />
                      ) : (
                        <EyeSlashIcon className="h-4 w-4 text-gray-400" />
                      )}
                    </button>
                    <button
                      onClick={() => router.push(`/restaurant-dashboard/menu/edit/${product.id}`)}
                      className="p-1 rounded-full hover:bg-blue-100 transition-colors"
                      title="Edit"
                    >
                      <PencilIcon className="h-4 w-4 text-blue-600" />
                    </button>
                    <button
                      onClick={() => handleDeleteProduct(product.id)}
                      className="p-1 rounded-full hover:bg-red-100 transition-colors"
                      title="Delete"
                    >
                      <TrashIcon className="h-4 w-4 text-red-600" />
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                    {product.category.replace('_', ' ')}
                  </span>
                  {product.isVegetarian && (
                    <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                      Vegetarian
                    </span>
                  )}
                  {product.isVegan && (
                    <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded-full">
                      Vegan
                    </span>
                  )}
                  {product.isGlutenFree && (
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                      Gluten-Free
                    </span>
                  )}
                  {product.isSpicy && (
                    <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full">
                      Spicy
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>Preparation: {product.preparationTime} min</span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    product.status === ProductStatus.AVAILABLE 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {product.status}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

