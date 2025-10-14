'use client';

import { useState, useEffect } from 'react';
import { 
  MagnifyingGlassIcon, 
  FunnelIcon, 
  StarIcon,
  MapPinIcon,
  ClockIcon,
  FireIcon,
  SparklesIcon
} from '@heroicons/react/24/outline';
import { StarIcon as StarSolidIcon } from '@heroicons/react/24/solid';

interface SearchFilters {
  query: string;
  cuisineType: string;
  minRating: number;
  maxDeliveryTime: number;
  priceRange: string;
  dietaryRestrictions: string[];
  sortBy: string;
  location: string;
}

interface AdvancedSearchProps {
  onSearch: (filters: SearchFilters) => void;
  onClear: () => void;
  initialFilters?: Partial<SearchFilters>;
}

const cuisineTypes = [
  'ITALIAN', 'CHINESE', 'JAPANESE', 'MEXICAN', 'INDIAN', 'THAI', 
  'AMERICAN', 'MEDITERRANEAN', 'FRENCH', 'GREEK', 'TURKISH', 'LEBANESE'
];

const dietaryRestrictions = [
  'VEGETARIAN', 'VEGAN', 'GLUTEN_FREE', 'DAIRY_FREE', 'NUT_FREE', 'HALAL', 'KOSHER'
];

const priceRanges = [
  { value: 'budget', label: 'Budget ($)', description: 'Under $15' },
  { value: 'moderate', label: 'Moderate ($$)', description: '$15 - $30' },
  { value: 'premium', label: 'Premium ($$$)', description: '$30 - $50' },
  { value: 'luxury', label: 'Luxury ($$$$)', description: 'Over $50' },
];

const sortOptions = [
  { value: 'relevance', label: 'Relevance', icon: SparklesIcon },
  { value: 'rating', label: 'Rating', icon: StarIcon },
  { value: 'delivery_time', label: 'Fastest Delivery', icon: ClockIcon },
  { value: 'distance', label: 'Distance', icon: MapPinIcon },
  { value: 'popularity', label: 'Popularity', icon: FireIcon },
];

export default function AdvancedSearch({ onSearch, onClear, initialFilters }: AdvancedSearchProps) {
  const [filters, setFilters] = useState<SearchFilters>({
    query: '',
    cuisineType: '',
    minRating: 0,
    maxDeliveryTime: 60,
    priceRange: '',
    dietaryRestrictions: [],
    sortBy: 'relevance',
    location: '',
    ...initialFilters,
  });

  const [showFilters, setShowFilters] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const [popularSearches] = useState([
    'Pizza', 'Sushi', 'Burgers', 'Pasta', 'Salad', 'Dessert'
  ]);

  useEffect(() => {
    // Load recent searches from localStorage
    const saved = localStorage.getItem('recentSearches');
    if (saved) {
      setRecentSearches(JSON.parse(saved));
    }
  }, []);

  const handleSearch = () => {
    if (filters.query.trim()) {
      // Save to recent searches
      const updated = [filters.query, ...recentSearches.filter(s => s !== filters.query)].slice(0, 5);
      setRecentSearches(updated);
      localStorage.setItem('recentSearches', JSON.stringify(updated));
    }
    
    onSearch(filters);
  };

  const handleClear = () => {
    setFilters({
      query: '',
      cuisineType: '',
      minRating: 0,
      maxDeliveryTime: 60,
      priceRange: '',
      dietaryRestrictions: [],
      sortBy: 'relevance',
      location: '',
    });
    onClear();
  };

  const handleQuickSearch = (query: string) => {
    setFilters(prev => ({ ...prev, query }));
    onSearch({ ...filters, query });
  };

  const toggleDietaryRestriction = (restriction: string) => {
    setFilters(prev => ({
      ...prev,
      dietaryRestrictions: prev.dietaryRestrictions.includes(restriction)
        ? prev.dietaryRestrictions.filter(r => r !== restriction)
        : [...prev.dietaryRestrictions, restriction],
    }));
  };

  const hasActiveFilters = () => {
    return filters.cuisineType || 
           filters.minRating > 0 || 
           filters.maxDeliveryTime < 60 || 
           filters.priceRange || 
           filters.dietaryRestrictions.length > 0 ||
           filters.location;
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      {/* Main Search Bar */}
      <div className="flex items-center space-x-3 mb-4">
        <div className="flex-1 relative">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search restaurants, dishes, or cuisines..."
            value={filters.query}
            onChange={(e) => setFilters(prev => ({ ...prev, query: e.target.value }))}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`px-4 py-3 border rounded-lg flex items-center space-x-2 transition-colors ${
            showFilters || hasActiveFilters()
              ? 'border-blue-500 text-blue-600 bg-blue-50'
              : 'border-gray-300 text-gray-600 hover:border-gray-400'
          }`}
        >
          <FunnelIcon className="h-5 w-5" />
          <span className="hidden sm:inline">Filters</span>
          {hasActiveFilters() && (
            <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
          )}
        </button>
        
        <button
          onClick={handleSearch}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          Search
        </button>
      </div>

      {/* Quick Search Suggestions */}
      {(recentSearches.length > 0 || popularSearches.length > 0) && !filters.query && (
        <div className="mb-4">
          {recentSearches.length > 0 && (
            <div className="mb-3">
              <h4 className="text-sm font-medium text-gray-700 mb-2">Recent Searches</h4>
              <div className="flex flex-wrap gap-2">
                {recentSearches.map((search, index) => (
                  <button
                    key={index}
                    onClick={() => handleQuickSearch(search)}
                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-colors"
                  >
                    {search}
                  </button>
                ))}
              </div>
            </div>
          )}
          
          <div>
            <h4 className="text-sm font-medium text-gray-700 mb-2">Popular Searches</h4>
            <div className="flex flex-wrap gap-2">
              {popularSearches.map((search, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickSearch(search)}
                  className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm hover:bg-blue-100 transition-colors"
                >
                  {search}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Advanced Filters */}
      {showFilters && (
        <div className="border-t border-gray-200 pt-4 space-y-6">
          {/* Cuisine Type */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Cuisine Type</label>
            <select
              value={filters.cuisineType}
              onChange={(e) => setFilters(prev => ({ ...prev, cuisineType: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">All Cuisines</option>
              {cuisineTypes.map(cuisine => (
                <option key={cuisine} value={cuisine}>
                  {cuisine.replace('_', ' ')}
                </option>
              ))}
            </select>
          </div>

          {/* Rating Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Minimum Rating: {filters.minRating > 0 ? `${filters.minRating}+ stars` : 'Any rating'}
            </label>
            <div className="flex items-center space-x-2">
              {[0, 3, 3.5, 4, 4.5].map(rating => (
                <button
                  key={rating}
                  onClick={() => setFilters(prev => ({ ...prev, minRating: rating }))}
                  className={`flex items-center space-x-1 px-3 py-1 rounded-md border transition-colors ${
                    filters.minRating === rating
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-300 text-gray-600 hover:border-gray-400'
                  }`}
                >
                  {rating === 0 ? (
                    <span className="text-sm">Any</span>
                  ) : (
                    <>
                      <StarSolidIcon className="h-4 w-4 text-yellow-400" />
                      <span className="text-sm">{rating}</span>
                    </>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Delivery Time */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Max Delivery Time: {filters.maxDeliveryTime} minutes
            </label>
            <input
              type="range"
              min="15"
              max="90"
              step="15"
              value={filters.maxDeliveryTime}
              onChange={(e) => setFilters(prev => ({ ...prev, maxDeliveryTime: parseInt(e.target.value) }))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>15 min</span>
              <span>45 min</span>
              <span>90 min</span>
            </div>
          </div>

          {/* Price Range */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
            <div className="grid grid-cols-2 gap-2">
              {priceRanges.map(range => (
                <button
                  key={range.value}
                  onClick={() => setFilters(prev => ({ 
                    ...prev, 
                    priceRange: prev.priceRange === range.value ? '' : range.value 
                  }))}
                  className={`p-3 text-left rounded-md border transition-colors ${
                    filters.priceRange === range.value
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-300 text-gray-600 hover:border-gray-400'
                  }`}
                >
                  <div className="font-medium">{range.label}</div>
                  <div className="text-xs text-gray-500">{range.description}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Dietary Restrictions */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Dietary Restrictions</label>
            <div className="grid grid-cols-2 gap-2">
              {dietaryRestrictions.map(restriction => (
                <button
                  key={restriction}
                  onClick={() => toggleDietaryRestriction(restriction)}
                  className={`p-2 text-sm rounded-md border transition-colors ${
                    filters.dietaryRestrictions.includes(restriction)
                      ? 'border-green-500 bg-green-50 text-green-700'
                      : 'border-gray-300 text-gray-600 hover:border-gray-400'
                  }`}
                >
                  {restriction.replace('_', ' ')}
                </button>
              ))}
            </div>
          </div>

          {/* Sort Options */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
            <div className="grid grid-cols-2 gap-2">
              {sortOptions.map(option => {
                const Icon = option.icon;
                return (
                  <button
                    key={option.value}
                    onClick={() => setFilters(prev => ({ ...prev, sortBy: option.value }))}
                    className={`p-3 text-left rounded-md border transition-colors flex items-center space-x-2 ${
                      filters.sortBy === option.value
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-300 text-gray-600 hover:border-gray-400'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="text-sm">{option.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Location */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
            <div className="relative">
              <MapPinIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Enter your address or neighborhood"
                value={filters.location}
                onChange={(e) => setFilters(prev => ({ ...prev, location: e.target.value }))}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          {/* Filter Actions */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-200">
            <button
              onClick={handleClear}
              className="text-sm text-gray-600 hover:text-gray-800 transition-colors"
            >
              Clear all filters
            </button>
            
            <div className="flex items-center space-x-3">
              <span className="text-sm text-gray-500">
                {hasActiveFilters() ? 'Filters applied' : 'No filters'}
              </span>
              <button
                onClick={handleSearch}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
