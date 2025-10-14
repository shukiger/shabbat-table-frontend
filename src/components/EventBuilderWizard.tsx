'use client';

import { useState } from 'react';
import { EventType, ServingStyle, ServiceNeeds } from '../types';
import { Button } from './Button';
import { 
  CalendarIcon, 
  UsersIcon, 
  SparklesIcon, 
  CheckIcon,
  ChevronRightIcon,
  ChevronLeftIcon
} from '@heroicons/react/24/outline';

interface EventBuilderWizardProps {
  onComplete: (wizardData: any) => void;
  onCancel: () => void;
}

interface WizardData {
  eventType: EventType;
  guestCount: number;
  servingStyle: ServingStyle;
  foodPreferences: string[];
  servicesNeeded: ServiceNeeds;
}

export default function EventBuilderWizard({ onComplete, onCancel }: EventBuilderWizardProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [wizardData, setWizardData] = useState<WizardData>({
    eventType: EventType.OTHER,
    guestCount: 20,
    servingStyle: ServingStyle.BUFFET,
    foodPreferences: [],
    servicesNeeded: {
      servingUtensils: false,
      hotPlates: false,
      hotWaterUrn: false,
      waitstaff: false,
      postEventCleaning: false,
      tableclothsCutlery: false,
    },
  });

  const eventTypes = [
    { id: EventType.KIDDUSH, name: 'Kiddush', icon: SparklesIcon, description: 'Post-service refreshments' },
    { id: EventType.BAR_MITZVAH, name: 'Bar Mitzvah', icon: UsersIcon, description: 'Coming of age celebration' },
    { id: EventType.BAT_MITZVAH, name: 'Bat Mitzvah', icon: UsersIcon, description: 'Coming of age celebration' },
    { id: EventType.SHEVA_BRACHOT, name: 'Sheva Brachot', icon: SparklesIcon, description: 'Wedding week celebrations' },
    { id: EventType.AUFRUF, name: 'Aufruf', icon: CalendarIcon, description: 'Pre-wedding celebration' },
    { id: EventType.SHALOSH_SEUDOT, name: 'Shalosh Seudot', icon: CalendarIcon, description: 'Third meal of Shabbat' },
    { id: EventType.FAMILY_GATHERING, name: 'Family Gathering', icon: UsersIcon, description: 'Family celebration' },
    { id: EventType.OTHER, name: 'Other', icon: CalendarIcon, description: 'Special occasion' },
  ];

  const foodPreferenceOptions = [
    { id: 'appetizers_only', name: 'Appetizers Only', description: 'Light refreshments and finger foods' },
    { id: 'full_meal', name: 'Full Meal', description: 'Complete multi-course meal' },
    { id: 'dessert_coffee', name: 'Dessert & Coffee', description: 'Sweet treats and beverages' },
  ];

  const serviceOptions = [
    { id: 'servingUtensils', name: 'Serving Utensils', hebrew: 'כלי הגשה' },
    { id: 'hotPlates', name: 'Hot Plates', hebrew: 'פלטות' },
    { id: 'hotWaterUrn', name: 'Hot Water Urn', hebrew: 'מיחם מים' },
    { id: 'waitstaff', name: 'Waitstaff', hebrew: 'מלצרים' },
    { id: 'postEventCleaning', name: 'Post-Event Cleaning', hebrew: 'ניקיון' },
    { id: 'tableclothsCutlery', name: 'Tablecloths & Cutlery', hebrew: 'מפות וסכו"ם' },
  ];

  const updateWizardData = (updates: Partial<WizardData>) => {
    setWizardData(prev => ({ ...prev, ...updates }));
  };

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete(wizardData);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const toggleFoodPreference = (preferenceId: string) => {
    const current = wizardData.foodPreferences;
    const updated = current.includes(preferenceId)
      ? current.filter(id => id !== preferenceId)
      : [...current, preferenceId];
    updateWizardData({ foodPreferences: updated });
  };

  const toggleService = (serviceId: keyof ServiceNeeds) => {
    updateWizardData({
      servicesNeeded: {
        ...wizardData.servicesNeeded,
        [serviceId]: !wizardData.servicesNeeded[serviceId],
      },
    });
  };

  const renderStep1 = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-4">What is the nature of the event?</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {eventTypes.map((eventType) => (
            <button
              key={eventType.id}
              onClick={() => updateWizardData({ eventType: eventType.id })}
              className={`p-4 border rounded-lg text-left transition-colors ${
                wizardData.eventType === eventType.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center space-x-3">
                <eventType.icon className="h-6 w-6 text-blue-600" />
                <div>
                  <div className="font-medium text-gray-900">{eventType.name}</div>
                  <div className="text-sm text-gray-500">{eventType.description}</div>
                </div>
                {wizardData.eventType === eventType.id && (
                  <CheckIcon className="h-5 w-5 text-blue-600 ml-auto" />
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-4">How many guests are you expecting?</h3>
        <div className="max-w-xs">
          <input
            type="number"
            min="1"
            max="1000"
            value={wizardData.guestCount}
            onChange={(e) => updateWizardData({ guestCount: parseInt(e.target.value) || 1 })}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-4">What is your preferred serving style?</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            onClick={() => updateWizardData({ servingStyle: ServingStyle.BUFFET })}
            className={`p-4 border rounded-lg text-left transition-colors ${
              wizardData.servingStyle === ServingStyle.BUFFET
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center">
                <span className="text-white text-sm font-bold">B</span>
              </div>
              <div>
                <div className="font-medium text-gray-900">Buffet Style</div>
                <div className="text-sm text-gray-500">Self-service with multiple options</div>
              </div>
              {wizardData.servingStyle === ServingStyle.BUFFET && (
                <CheckIcon className="h-5 w-5 text-blue-600 ml-auto" />
              )}
            </div>
          </button>

          <button
            onClick={() => updateWizardData({ servingStyle: ServingStyle.PLATED })}
            className={`p-4 border rounded-lg text-left transition-colors ${
              wizardData.servingStyle === ServingStyle.PLATED
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 rounded-full bg-green-600 flex items-center justify-center">
                <span className="text-white text-sm font-bold">P</span>
              </div>
              <div>
                <div className="font-medium text-gray-900">Plated Courses</div>
                <div className="text-sm text-gray-500">Formal service with individual plates</div>
              </div>
              {wizardData.servingStyle === ServingStyle.PLATED && (
                <CheckIcon className="h-5 w-5 text-blue-600 ml-auto" />
              )}
            </div>
          </button>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-4">What kind of food are you looking for?</h3>
        <div className="space-y-3">
          {foodPreferenceOptions.map((option) => (
            <label key={option.id} className="flex items-start space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={wizardData.foodPreferences.includes(option.id)}
                onChange={() => toggleFoodPreference(option.id)}
                className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <div>
                <div className="font-medium text-gray-900">{option.name}</div>
                <div className="text-sm text-gray-500">{option.description}</div>
              </div>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-4">
          What else do you need to make your event perfect?
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {serviceOptions.map((service) => (
            <label key={service.id} className="flex items-start space-x-3 cursor-pointer p-4 border border-gray-200 rounded-lg hover:border-gray-300">
              <input
                type="checkbox"
                checked={wizardData.servicesNeeded[service.id as keyof ServiceNeeds]}
                onChange={() => toggleService(service.id as keyof ServiceNeeds)}
                className="mt-1 h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
              />
              <div className="flex-1">
                <div className="font-medium text-gray-900">{service.name}</div>
                <div className="text-sm text-gray-500">{service.hebrew}</div>
              </div>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return renderStep1();
      case 2:
        return renderStep2();
      case 3:
        return renderStep3();
      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold text-gray-900">Event Builder Wizard</h2>
            <button
              onClick={onCancel}
              className="text-gray-400 hover:text-gray-600"
            >
              <span className="sr-only">Close</span>
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          {/* Progress Bar */}
          <div className="mt-4">
            <div className="flex items-center justify-between text-sm text-gray-500 mb-2">
              <span>Step {currentStep} of 3</span>
              <span>{Math.round((currentStep / 3) * 100)}% Complete</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${(currentStep / 3) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {renderStepContent()}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200 flex justify-between">
          <Button
            onClick={handleBack}
            disabled={currentStep === 1}
            variant="secondary"
            className="flex items-center space-x-2"
          >
            <ChevronLeftIcon className="h-4 w-4" />
            <span>Back</span>
          </Button>

          <div className="flex space-x-3">
            <Button onClick={onCancel} variant="secondary">
              Cancel
            </Button>
            <Button
              onClick={handleNext}
              variant="primary"
              className="flex items-center space-x-2"
            >
              <span>{currentStep === 3 ? 'Complete' : 'Next'}</span>
              {currentStep < 3 && <ChevronRightIcon className="h-4 w-4" />}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
