'use client';

import { useRouter } from 'next/navigation';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { Button } from './Button';
import { AuthButton } from './AuthButton';
import { CartButton } from './CartButton';
import { MobileNavigation } from './MobileNavigation';
import { 
  HomeIcon,
  ShoppingBagIcon,
  UserIcon,
  BuildingStorefrontIcon
} from '@heroicons/react/24/outline';

interface HeaderProps {
  title?: string;
  showBackButton?: boolean;
}

export function Header({ title, showBackButton = false }: HeaderProps) {
  const router = useRouter();
  const { user, isAuthenticated } = useAuth();
  const { items } = useCart();

  const itemCount = items.reduce((total, item) => total + item.quantity, 0);

  const navigationItems = [
    { name: 'Home', href: '/', icon: HomeIcon },
    { name: 'Orders', href: '/orders', icon: ShoppingBagIcon, requiresAuth: true },
    { name: 'Profile', href: '/profile', icon: UserIcon, requiresAuth: true },
  ];

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left side */}
          <div className="flex items-center">
            {showBackButton && (
              <Button 
                variant="secondary" 
                size="sm" 
                onClick={() => router.back()}
                className="mr-4"
              >
                ← Back
              </Button>
            )}
            
            <button
              onClick={() => router.push('/')}
              className="flex items-center space-x-2"
            >
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">ST</span>
              </div>
              <span className="hidden sm:block text-xl font-bold text-gray-900">
                {title || 'Shabbat Table'}
              </span>
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navigationItems.map((item) => {
              if (item.requiresAuth && !isAuthenticated) return null;
              
              return (
                <button
                  key={item.name}
                  onClick={() => router.push(item.href)}
                  className="flex items-center space-x-1 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
                >
                  <item.icon className="h-4 w-4" />
                  <span>{item.name}</span>
                </button>
              );
            })}

            {isAuthenticated && user?.role === 'restaurant_owner' && (
              <button
                onClick={() => router.push('/restaurant-dashboard')}
                className="flex items-center space-x-1 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
              >
                <BuildingStorefrontIcon className="h-4 w-4" />
                <span>Dashboard</span>
              </button>
            )}
          </nav>

          {/* Right side */}
          <div className="flex items-center space-x-4">
            {/* Desktop Cart and Auth */}
            <div className="hidden lg:flex items-center space-x-4">
              <CartButton />
              <AuthButton />
            </div>

            {/* Mobile Navigation */}
            <MobileNavigation />
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
