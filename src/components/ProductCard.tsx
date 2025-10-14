'use client';

import { useCart } from '../contexts/CartContext';
import { Button } from './Button';

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    description?: string;
    price: number;
    image?: string;
    servingInfo?: string;
  };
  restaurantId: string;
}

export function ProductCard({ product, restaurantId }: ProductCardProps) {
  const { addItem } = useCart();

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      restaurantId
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md border border-gray-200 p-4">
      {product.image && (
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-48 object-cover rounded-md mb-4"
        />
      )}
      <div className="space-y-2">
        <h3 className="font-semibold text-lg">{product.name}</h3>
        {product.description && (
          <p className="text-gray-600 text-sm">{product.description}</p>
        )}
        {product.servingInfo && (
          <p className="text-gray-500 text-xs">Serves: {product.servingInfo}</p>
        )}
        <div className="flex items-center justify-between pt-2">
          <span className="font-bold text-lg">${product.price.toFixed(2)}</span>
          <Button onClick={handleAddToCart} size="sm">
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
}

