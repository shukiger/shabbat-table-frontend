'use client';

import { useState, useEffect } from 'react';
import { Product, Restaurant, QuantityRecommendation } from '../types';
import { productsApi, recommendationsApi } from '../services/api';
import { Button } from './Button';
import { Card } from './Card';
import { 
  ShoppingCartIcon, 
  PlusIcon, 
  MinusIcon, 
  TrashIcon,
  LightBulbIcon
} from '@heroicons/react/24/outline';

interface CateringMenuBuilderProps {
  restaurant: Restaurant;
  guestCount: number;
  onQuoteSubmit: (selectedItems: any[], wizardData: any) => void;
  wizardData: any;
}

interface SelectedItem {
  product: Product;
  quantity: number;
  specialInstructions?: string;
}

export default function CateringMenuBuilder({ 
  restaurant, 
  guestCount, 
  onQuoteSubmit, 
  wizardData 
}: CateringMenuBuilderProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [recommendations, setRecommendations] = useState<QuantityRecommendation[]>([]);
  const [selectedItems, setSelectedItems] = useState<SelectedItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [groupedProducts, setGroupedProducts] = useState<Record<string, Product[]>>({});

  useEffect(() => {
    loadMenuData();
  }, [restaurant.id]);

  const loadMenuData = async () => {
    try {
      setLoading(true);
      
      // Load products and recommendations in parallel
      const [productsResponse, recommendationsResponse] = await Promise.all([
        productsApi.getByRestaurant(restaurant.id),
        recommendationsApi.getRecommendations(guestCount)
      ]);

      const productsData = productsResponse.data;
      const recommendationsData = recommendationsResponse.data;

      setProducts(productsData);
      setRecommendations(recommendationsData.recommendations);

      // Group products by category
      const grouped: Record<string, Product[]> = {};
      productsData.forEach(product => {
        if (!grouped[product.category]) {
          grouped[product.category] = [];
        }
        grouped[product.category].push(product);
      });
      setGroupedProducts(grouped);
    } catch (error) {
      console.error('Error loading menu data:', error);
    } finally {
      setLoading(false);
    }
  };

  const getRecommendationForCategory = (category: string) => {
    return recommendations.find(rec => 
      rec.category.toLowerCase().includes(category.toLowerCase()) ||
      category.toLowerCase().includes(rec.category.toLowerCase())
    );
  };

  const addToQuote = (product: Product) => {
    setSelectedItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prev, { product, quantity: 1 }];
      }
    });
  };

  const removeFromQuote = (productId: string) => {
    setSelectedItems(prev => prev.filter(item => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromQuote(productId);
      return;
    }
    
    setSelectedItems(prev => 
      prev.map(item => 
        item.product.id === productId 
          ? { ...item, quantity }
          : item
      )
    );
  };

  const updateSpecialInstructions = (productId: string, instructions: string) => {
    setSelectedItems(prev => 
      prev.map(item => 
        item.product.id === productId 
          ? { ...item, specialInstructions: instructions }
          : item
      )
    );
  };

  const getTotalPrice = () => {
    return selectedItems.reduce((total, item) => {
      return total + (item.product.price * item.quantity);
    }, 0);
  };

  const handleSubmitQuote = () => {
    onQuoteSubmit(selectedItems, wizardData);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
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
              <h1 className="text-2xl font-bold text-gray-900">Build Your Menu</h1>
              <p className="text-gray-600">{restaurant.name} • {guestCount} guests</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm text-gray-600">Quote Total</p>
                <p className="text-2xl font-bold text-blue-600">${getTotalPrice().toFixed(2)}</p>
              </div>
              <Button
                onClick={handleSubmitQuote}
                disabled={selectedItems.length === 0}
                className="bg-blue-600 hover:bg-blue-700"
              >
                Submit Quote
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Menu Categories */}
          <div className="lg:col-span-2">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Menu Categories</h2>
            
            {Object.entries(groupedProducts).map(([category, categoryProducts]) => {
              const recommendation = getRecommendationForCategory(category);
              
              return (
                <Card key={category} className="mb-6">
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold text-gray-900">{category}</h3>
                                             {recommendation && (
                         <div className="flex items-center text-sm text-blue-600">
                           <LightBulbIcon className="h-4 w-4 mr-1" />
                           {recommendation.recommendedText}
                         </div>
                       )}
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {categoryProducts.map((product) => (
                        <div key={product.id} className="border border-gray-200 rounded-lg p-4">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex-1">
                              <h4 className="font-medium text-gray-900">{product.name}</h4>
                              <p className="text-sm text-gray-600">{product.description}</p>
                              {product.servingInfo && (
                                <p className="text-xs text-gray-500 mt-1">Serves: {product.servingInfo}</p>
                              )}
                            </div>
                            <div className="text-right ml-4">
                              <p className="font-semibold text-gray-900">${product.price.toFixed(2)}</p>
                              <Button
                                onClick={() => addToQuote(product)}
                                size="sm"
                                className="mt-2"
                              >
                                <PlusIcon className="h-4 w-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Quote Cart */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Quote</h3>
                
                {selectedItems.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">No items selected yet</p>
                ) : (
                  <div className="space-y-4">
                    {selectedItems.map((item) => (
                      <div key={item.product.id} className="border-b border-gray-200 pb-4 last:border-b-0">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900">{item.product.name}</h4>
                            <p className="text-sm text-gray-600">${item.product.price.toFixed(2)} each</p>
                          </div>
                          <Button
                            onClick={() => removeFromQuote(item.product.id)}
                            variant="ghost"
                            size="sm"
                            className="text-red-500 hover:text-red-700"
                          >
                            <TrashIcon className="h-4 w-4" />
                          </Button>
                        </div>
                        
                        <div className="flex items-center space-x-2 mb-2">
                          <Button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            size="sm"
                            variant="outline"
                          >
                            <MinusIcon className="h-4 w-4" />
                          </Button>
                          <span className="w-12 text-center font-medium">{item.quantity}</span>
                          <Button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            size="sm"
                            variant="outline"
                          >
                            <PlusIcon className="h-4 w-4" />
                          </Button>
                          <span className="ml-auto font-semibold">
                            ${(item.product.price * item.quantity).toFixed(2)}
                          </span>
                        </div>
                        
                        <textarea
                          placeholder="Special instructions..."
                          value={item.specialInstructions || ''}
                          onChange={(e) => updateSpecialInstructions(item.product.id, e.target.value)}
                          className="w-full text-sm border border-gray-300 rounded px-2 py-1 resize-none"
                          rows={2}
                        />
                      </div>
                    ))}
                    
                    <div className="border-t border-gray-200 pt-4">
                      <div className="flex justify-between font-semibold text-lg">
                        <span>Total:</span>
                        <span>${getTotalPrice().toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                )}
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
