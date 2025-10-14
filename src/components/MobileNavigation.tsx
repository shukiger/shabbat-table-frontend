'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { Button } from './Button';
import { AuthButton } from './AuthButton';
import { CartButton } from './CartButton';
import { 
  Bars3Icon, 
  XMarkIcon,
  HomeIcon,
  ShoppingBagIcon,
  UserIcon,
  BuildingStorefrontIcon,
  CogIcon
} from '@heroicons/react/24/outline';

export function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();
  const { items } = useCart();

  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  const navigationItems = [
    { name: 'Home', href: '/', icon: HomeIcon },
    { name: 'My Orders', href: '/orders', icon: ShoppingBagIcon, requiresAuth: true },
    { name: 'Profile', href: '/profile', icon: UserIcon, requiresAuth: true },
  ];

  const restaurantOwnerItems = [
    { name: 'Restaurant Dashboard', href: '/restaurant-dashboard', icon: BuildingStorefrontIcon },
    { name: 'Admin Panel', href: '/admin', icon: CogIcon },
  ];

  const handleNavigation = (href: string) => {
    router.push(href);
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setIsOpen(true)}
        className="lg:hidden p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100"
      >
        <Bars3Icon className="h-6 w-6" />
      </button>

      {/* Mobile menu overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="fixed inset-0 bg-black bg-opacity-25" onClick={() => setIsOpen(false)} />
          
          <div className="fixed inset-y-0 left-0 w-64 bg-white shadow-xl">
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Menu</h2>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-md text-gray-400 hover:text-gray-500"
              >
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>

            <nav className="mt-4">
              <div className="px-4 space-y-1">
                {navigationItems.map((item) => {
                  if (item.requiresAuth && !isAuthenticated) return null;
                  
                  return (
                    <button
                      key={item.name}
                      onClick={() => handleNavigation(item.href)}
                      className="flex items-center w-full px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100"
                    >
                      <item.icon className="h-5 w-5 mr-3" />
                      {item.name}
                    </button>
                  );
                })}

                {isAuthenticated && user?.role === 'restaurant_owner' && (
                  <>
                    <div className="border-t border-gray-200 my-2" />
                    {restaurantOwnerItems.map((item) => (
                      <button
                        key={item.name}
                        onClick={() => handleNavigation(item.href)}
                        className="flex items-center w-full px-3 py-2 text-sm font-medium text-gray-700 rounded-md hover:bg-gray-100"
                      >
                        <item.icon className="h-5 w-5 mr-3" />
                        {item.name}
                      </button>
                    ))}
                  </>
                )}
              </div>
            </nav>

            <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 bg-gray-50">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <CartButton />
                  {itemCount > 0 && (
                    <span className="bg-blue-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                      {itemCount}
                    </span>
                  )}
                </div>
                <AuthButton />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default MobileNavigation;
