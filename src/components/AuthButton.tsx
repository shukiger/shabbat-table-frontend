'use client';

import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Button } from './Button';
import { Modal } from './Modal';
import { LoginForm } from './LoginForm';
import { RegisterForm } from './RegisterForm';
import { UserMenu } from './UserMenu';

export function AuthButton() {
  const { user, isAuthenticated, isLoading } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  if (isLoading) {
    return (
      <div className="animate-pulse bg-gray-200 h-8 w-16 rounded"></div>
    );
  }

  if (isAuthenticated && user) {
    return <UserMenu user={user} />;
  }

  return (
    <>
      <Button 
        variant="primary" 
        size="sm" 
        onClick={() => setShowAuthModal(true)}
      >
        Login
      </Button>

      <Modal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        title={authMode === 'login' ? 'Sign In' : 'Create Account'}
      >
        <div className="space-y-4">
          {authMode === 'login' ? (
            <LoginForm 
              onSuccess={() => setShowAuthModal(false)}
              onSwitchToRegister={() => setAuthMode('register')}
            />
          ) : (
            <RegisterForm 
              onSuccess={() => setShowAuthModal(false)}
              onSwitchToLogin={() => setAuthMode('login')}
            />
          )}
        </div>
      </Modal>
    </>
  );
}

