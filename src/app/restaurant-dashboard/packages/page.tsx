'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '../../../contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { restaurantsApi, packagesApi } from '../../../services/api';
import { Restaurant, Package, UserRole } from '../../../types';
import { Button } from '../../../components/Button';
import { Card } from '../../../components/Card';
import { AuthButton } from '../../../components/AuthButton';
import { 
  ArrowLeftIcon,
  PlusIcon,
  PencilIcon,
  TrashIcon,
  EyeIcon,
  EyeSlashIcon,
  CubeIcon
} from '@heroicons/react/24/outline';

export default function PackageManagement() {
  const { state } = useAuth();
  const router = useRouter();
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null);
  const [packages, setPackages] = useState<Package[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateForm, setShowCreateForm] = useState(false);

  useEffect(() => {
    if (!state.isAuthenticated || state.user?.role !== UserRole.RESTAURANT_OWNER) {
      router.push('/');
      return;
    }

    loadPackageData();
  }, [state.isAuthenticated, state.user]);

  const loadPackageData = async () => {
    try {
      setLoading(true);
      
      // Get restaurant owned by current user
      const restaurantsResponse = await restaurantsApi.getByOwner(state.user!.id);
      if (restaurantsResponse.data.length > 0) {
        const userRestaurant = restaurantsResponse.data[0];
        setRestaurant(userRestaurant);
        
        // Get all packages for this restaurant
        const packagesResponse = await packagesApi.getByRestaurant(userRestaurant.id);
        setPackages(packagesResponse.data);
      }
    } catch (error) {
      console.error('Error loading package data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeletePackage = async (packageId: string) => {
    if (!confirm('Are you sure you want to delete this package?')) {
      return;
    }

    try {
      await packagesApi.delete(packageId);
      setPackages(prev => prev.filter(p => p.id !== packageId));
    } catch (error) {
      console.error('Error deleting package:', error);
      alert('Failed to delete package');
    }
  };

  const handleTogglePackageStatus = async (packageId: string, isActive: boolean) => {
    try {
      await packagesApi.update(packageId, { isActive: !isActive });
      setPackages(prev => 
        prev.map(p => 
          p.id === packageId ? { ...p, isActive: !isActive } : p
        )
      );
    } catch (error) {
      console.error('Error updating package status:', error);
      alert('Failed to update package status');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!restaurant) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">No Restaurant Found</h1>
          <p className="text-gray-600 mb-4">You need to create a restaurant first.</p>
          <Button onClick={() => router.push('/restaurant-dashboard')}>
            <ArrowLeftIcon className="h-5 w-5 mr-2" />
            Back to Dashboard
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
            <div className="flex items-center space-x-4">
              <Button onClick={() => router.push('/restaurant-dashboard')} variant="secondary" size="sm">
                <ArrowLeftIcon className="h-5 w-5 mr-2" />
                Back to Dashboard
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Package Management</h1>
                <p className="text-gray-600">{restaurant.name}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button
                onClick={() => setShowCreateForm(true)}
                variant="primary"
                className="flex items-center space-x-2"
              >
                <PlusIcon className="h-5 w-5" />
                <span>Create Package</span>
              </Button>
              <AuthButton />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center">
              <CubeIcon className="h-8 w-8 text-blue-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Packages</p>
                <p className="text-2xl font-semibold text-gray-900">{packages.length}</p>
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center">
              <EyeIcon className="h-8 w-8 text-green-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Active Packages</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {packages.filter(p => p.isActive).length}
                </p>
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center">
              <CubeIcon className="h-8 w-8 text-yellow-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Total Orders</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {packages.reduce((sum, p) => sum + p.orderCount, 0)}
                </p>
              </div>
            </div>
          </Card>
          <Card className="p-6">
            <div className="flex items-center">
              <CubeIcon className="h-8 w-8 text-purple-600" />
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">Avg Rating</p>
                <p className="text-2xl font-semibold text-gray-900">
                  {packages.length > 0 
                    ? (packages.reduce((sum, p) => sum + p.rating, 0) / packages.length).toFixed(1)
                    : '0.0'
                  }
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Packages List */}
        <div className="bg-white rounded-lg shadow">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Combo Packages</h2>
          </div>

          {packages.length === 0 ? (
            <div className="p-8 text-center">
              <CubeIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No packages yet</h3>
              <p className="text-gray-600 mb-4">
                Create your first combo package to offer pre-configured Shabbat meals
              </p>
              <Button
                onClick={() => setShowCreateForm(true)}
                variant="primary"
              >
                <PlusIcon className="h-5 w-5 mr-2" />
                Create First Package
              </Button>
            </div>
          ) : (
            <div className="divide-y divide-gray-200">
              {packages.map((package_) => (
                <div key={package_.id} className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3">
                        <h3 className="text-lg font-medium text-gray-900">{package_.name}</h3>
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                          package_.isActive 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          {package_.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                      
                      {package_.description && (
                        <p className="text-gray-600 mt-1">{package_.description}</p>
                      )}
                      
                      <div className="flex items-center space-x-6 mt-3 text-sm text-gray-500">
                        <span className="font-semibold text-green-600">${package_.price}</span>
                        {package_.servingInfo && (
                          <span>Serves: {package_.servingInfo}</span>
                        )}
                        <span>{package_.orderCount} orders</span>
                        <span>Rating: {package_.rating.toFixed(1)}</span>
                      </div>

                      {/* Package Rules */}
                      <div className="mt-3">
                        <h4 className="text-sm font-medium text-gray-900 mb-2">Package Includes:</h4>
                        <ul className="text-sm text-gray-600 space-y-1">
                          {package_.rules.map((rule, index) => (
                            <li key={index}>
                              • Choose {rule.select} from {rule.category}
                              {rule.description && ` (${rule.description})`}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 ml-6">
                      <Button
                        onClick={() => handleTogglePackageStatus(package_.id, package_.isActive)}
                        variant="secondary"
                        size="sm"
                      >
                        {package_.isActive ? (
                          <EyeSlashIcon className="h-4 w-4" />
                        ) : (
                          <EyeIcon className="h-4 w-4" />
                        )}
                      </Button>
                      <Button
                        onClick={() => router.push(`/restaurant-dashboard/packages/${package_.id}/edit`)}
                        variant="secondary"
                        size="sm"
                      >
                        <PencilIcon className="h-4 w-4" />
                      </Button>
                      <Button
                        onClick={() => handleDeletePackage(package_.id)}
                        variant="secondary"
                        size="sm"
                        className="text-red-600 hover:text-red-700"
                      >
                        <TrashIcon className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Create Package Modal would go here */}
      {showCreateForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900">Create New Package</h2>
            </div>
            <div className="p-6">
              <p className="text-gray-600 mb-4">
                Package creation form will be implemented here with rules configuration.
              </p>
              <div className="flex justify-end space-x-3">
                <Button
                  onClick={() => setShowCreateForm(false)}
                  variant="secondary"
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => {
                    setShowCreateForm(false);
                    alert('Package creation will be implemented in the next phase');
                  }}
                  variant="primary"
                >
                  Create Package
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
