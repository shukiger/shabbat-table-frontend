'use client';

import { useState } from 'react';
import { AuthButton } from '../../components/AuthButton';
import EventBuilderWizard from '../../components/EventBuilderWizard';
import CateringMenuBuilder from '../../components/CateringMenuBuilder';
import LeadForm from '../../components/LeadForm';
import { Button } from '../../components/Button';
import { Card } from '../../components/Card';
import { 
  CalendarIcon, 
  UsersIcon, 
  MapPinIcon, 
  StarIcon,
  PhoneIcon,
  GlobeAltIcon,
  ClockIcon,
  SparklesIcon,
  BuildingOfficeIcon,
  ClipboardDocumentListIcon
} from '@heroicons/react/24/outline';

type PageState = 'initial' | 'wizard' | 'post-wizard' | 'menu-builder' | 'custom-quote';

export default function ShabbatEventsPage() {
  const [pageState, setPageState] = useState<PageState>('initial');
  const [selectedEventType, setSelectedEventType] = useState<string>('all');
  const [wizardData, setWizardData] = useState<any>(null);
  const [selectedRestaurant, setSelectedRestaurant] = useState<any>(null);

  const restaurants = [
    {
      id: '1',
      name: 'Shabbat Delights Catering',
      description: 'Premium kosher catering specializing in Shabbat events, Bar/Bat Mitzvahs, and special occasions',
      address: '456 Shabbat Avenue, New York, NY 10002',
      phone: '+1-555-SHABBAT',
      website: 'https://shabbatdelights.com',
      rating: 4.8,
      reviewCount: 89,
      cateringDescription: 'Specializing in traditional and modern kosher catering for all Shabbat events. We offer custom menus, professional service, and beautiful presentation.',
    },
    {
      id: '2',
      name: 'Kosher Elegance Events',
      description: 'Luxury kosher catering for the most special Shabbat celebrations and life cycle events',
      address: '789 Event Plaza, Brooklyn, NY 11201',
      phone: '+1-555-KOSHER',
      website: 'https://kosherelegance.com',
      rating: 4.9,
      reviewCount: 156,
      cateringDescription: 'Premium kosher catering with gourmet cuisine, elegant presentation, and personalized service for Bar/Bat Mitzvahs, Sheva Brachot, and special Shabbat events.',
    }
  ];

  const eventTypes = [
    { id: 'kiddush', name: 'Kiddush', icon: SparklesIcon },
    { id: 'bar_mitzvah', name: 'Bar Mitzvah', icon: UsersIcon },
    { id: 'bat_mitzvah', name: 'Bat Mitzvah', icon: UsersIcon },
    { id: 'sheva_brachot', name: 'Sheva Brachot', icon: SparklesIcon },
    { id: 'aufruf', name: 'Aufruf', icon: CalendarIcon },
    { id: 'shalosh_seudot', name: 'Shalosh Seudot', icon: ClockIcon },
  ];

  const handleWizardComplete = (data: any) => {
    setWizardData(data);
    setPageState('post-wizard');
  };

  const handleWizardCancel = () => {
    setPageState('initial');
  };

  const handleBuildYourOwnMenu = (restaurant: any) => {
    setSelectedRestaurant(restaurant);
    setPageState('menu-builder');
  };

  const handleCustomQuote = (restaurant: any) => {
    setSelectedRestaurant(restaurant);
    setPageState('custom-quote');
  };

  const handleQuoteSubmit = (selectedItems: any[], wizardData: any) => {
    // Handle quote submission - this would typically create a lead
    console.log('Quote submitted:', { selectedItems, wizardData, restaurant: selectedRestaurant });
    alert('Quote submitted successfully! The caterer will contact you soon.');
    setPageState('initial');
  };

  const handleLeadSubmit = () => {
    // Handle lead submission
    alert('Lead submitted successfully! The caterer will contact you soon.');
    setPageState('initial');
  };

  const filteredRestaurants = selectedEventType === 'all' 
    ? restaurants 
    : restaurants.filter(restaurant => 
        restaurant.cateringDescription.toLowerCase().includes(selectedEventType.toLowerCase())
      );

  if (pageState === 'wizard') {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <EventBuilderWizard 
            onComplete={handleWizardComplete}
            onCancel={handleWizardCancel}
          />
        </div>
      </div>
    );
  }

  if (pageState === 'menu-builder') {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <CateringMenuBuilder
            restaurant={selectedRestaurant}
            guestCount={wizardData?.guestCount || 20}
            onQuoteSubmit={handleQuoteSubmit}
            wizardData={wizardData}
          />
        </div>
      </div>
    );
  }

  if (pageState === 'custom-quote') {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <LeadForm
            restaurantId={selectedRestaurant.id}
            restaurantName={selectedRestaurant.name}
            onSuccess={handleLeadSubmit}
            onCancel={() => setPageState('post-wizard')}
          />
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
            <div className="flex items-center space-x-8">
              <div className="flex items-center space-x-3">
                <div className="text-2xl">🍽️</div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">SHUK</h1>
                  <p className="text-sm text-gray-600">Catering Market & Shabbat Meals</p>
                </div>
              </div>
              <nav className="flex space-x-6">
                <a href="/" className="text-gray-700 hover:text-blue-600 font-medium">
                  Market
                </a>
                <a href="/shabbat-events" className="text-blue-600 font-medium">
                  Events
                </a>
                <a href="/restaurant-dashboard" className="text-gray-700 hover:text-blue-600 font-medium">
                  Restaurant Portal
                </a>
              </nav>
            </div>
            <div className="flex items-center space-x-4">
              <AuthButton />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {pageState === 'initial' && (
          <>
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                Shabbat Events & Catering
              </h1>
              <p className="text-xl text-gray-600 mb-8">
                Plan your perfect Shabbat celebration with our premium kosher caterers
              </p>
              <Button 
                onClick={() => setPageState('wizard')}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg"
              >
                Start Planning Your Event
              </Button>
            </div>

            {/* Event Types */}
            <div className="mb-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Event Types</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {eventTypes.map((eventType) => (
                  <button
                    key={eventType.id}
                    onClick={() => setSelectedEventType(eventType.id)}
                    className={`p-4 rounded-lg border-2 transition-colors ${
                      selectedEventType === eventType.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <eventType.icon className="h-8 w-8 mx-auto mb-2 text-gray-600" />
                    <p className="text-sm font-medium text-gray-900">{eventType.name}</p>
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {pageState === 'post-wizard' && (
          <div className="mb-8">
            <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8">
              <h2 className="text-xl font-semibold text-green-800 mb-2">
                Event Details Captured!
              </h2>
              <p className="text-green-700">
                We've captured your event details. Now choose how you'd like to proceed with your catering.
              </p>
            </div>
          </div>
        )}

        {/* Restaurants */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Premium Kosher Caterers</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {filteredRestaurants.map((restaurant) => (
              <Card key={restaurant.id} className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {restaurant.name}
                    </h3>
                    <p className="text-gray-600 mb-2">{restaurant.description}</p>
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center">
                        <MapPinIcon className="h-4 w-4 mr-1" />
                        {restaurant.address}
                      </div>
                      <div className="flex items-center">
                        <StarIcon className="h-4 w-4 mr-1 text-yellow-400" />
                        {restaurant.rating} ({restaurant.reviewCount} reviews)
                      </div>
                    </div>
                  </div>
                </div>
                
                <p className="text-gray-700 mb-6">{restaurant.cateringDescription}</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <a
                      href={`tel:${restaurant.phone}`}
                      className="flex items-center text-blue-600 hover:text-blue-700"
                    >
                      <PhoneIcon className="h-4 w-4 mr-1" />
                      {restaurant.phone}
                    </a>
                    <a
                      href={restaurant.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center text-blue-600 hover:text-blue-700"
                    >
                      <GlobeAltIcon className="h-4 w-4 mr-1" />
                      Website
                    </a>
                  </div>
                  
                  {pageState === 'post-wizard' && (
                    <div className="flex space-x-3">
                      <Button
                        onClick={() => handleBuildYourOwnMenu(restaurant)}
                        variant="outline"
                        size="sm"
                      >
                        Build Your Own Menu
                      </Button>
                      <Button
                        onClick={() => handleCustomQuote(restaurant)}
                        size="sm"
                      >
                        Request Custom Quote
                      </Button>
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
