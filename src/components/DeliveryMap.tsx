'use client';

import { useState, useEffect, useRef } from 'react';
import { MapPinIcon, TruckIcon, ClockIcon } from '@heroicons/react/24/outline';

interface Location {
  lat: number;
  lng: number;
  address: string;
  name: string;
}

interface DeliveryMapProps {
  restaurantLocation: Location;
  deliveryLocation?: Location;
  orderStatus: string;
  estimatedDeliveryTime?: Date;
  isDelivery?: boolean;
}

export default function DeliveryMap({ 
  restaurantLocation, 
  deliveryLocation, 
  orderStatus, 
  estimatedDeliveryTime,
  isDelivery = true 
}: DeliveryMapProps) {
  const [mapLoaded, setMapLoaded] = useState(false);
  const [currentLocation, setCurrentLocation] = useState<Location | null>(null);
  const mapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load Google Maps API
    const loadGoogleMaps = () => {
      if ((window as any).google && (window as any).google.maps) {
        setMapLoaded(true);
        return;
      }

      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || 'DEMO_KEY'}&libraries=geometry`;
      script.async = true;
      script.defer = true;
      script.onload = () => setMapLoaded(true);
      document.head.appendChild(script);
    };

    loadGoogleMaps();
  }, []);

  useEffect(() => {
    if (!mapLoaded || !mapRef.current) return;

    // Get current location for delivery tracking
    if (isDelivery && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCurrentLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
            address: 'Your Location',
            name: 'You',
          });
        },
        (error) => {
          console.log('Error getting location:', error);
        }
      );
    }

    // Initialize map
    const map = new (window as any).google.maps.Map(mapRef.current, {
      center: { lat: restaurantLocation.lat, lng: restaurantLocation.lng },
      zoom: 13,
      styles: [
        {
          featureType: 'poi',
          elementType: 'labels',
          stylers: [{ visibility: 'off' }],
        },
      ],
    });

    // Add restaurant marker
    const restaurantMarker = new (window as any).google.maps.Marker({
      position: { lat: restaurantLocation.lat, lng: restaurantLocation.lng },
      map,
      title: restaurantLocation.name,
      icon: {
        url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="16" cy="16" r="16" fill="#EF4444"/>
            <path d="M16 8C12.69 8 10 10.69 10 14C10 18 16 24 16 24C16 24 22 18 22 14C22 10.69 19.31 8 16 8ZM16 16C14.9 16 14 15.1 14 14C14 12.9 14.9 12 16 12C17.1 12 18 12.9 18 14C18 15.1 17.1 16 16 16Z" fill="white"/>
          </svg>
        `),
        scaledSize: new (window as any).google.maps.Size(32, 32),
        anchor: new (window as any).google.maps.Point(16, 16),
      },
    });

    // Add delivery location marker if available
    if (deliveryLocation) {
      const deliveryMarker = new (window as any).google.maps.Marker({
        position: { lat: deliveryLocation.lat, lng: deliveryLocation.lng },
        map,
        title: deliveryLocation.name,
        icon: {
          url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="16" cy="16" r="16" fill="#3B82F6"/>
              <path d="M16 8C12.69 8 10 10.69 10 14C10 18 16 24 16 24C16 24 22 18 22 14C22 10.69 19.31 8 16 8ZM16 16C14.9 16 14 15.1 14 14C14 12.9 14.9 12 16 12C17.1 12 18 12.9 18 14C18 15.1 17.1 16 16 16Z" fill="white"/>
            </svg>
          `),
          scaledSize: new (window as any).google.maps.Size(32, 32),
          anchor: new (window as any).google.maps.Point(16, 16),
        },
      });

      // Draw route between restaurant and delivery location
      const directionsService = new (window as any).google.maps.DirectionsService();
      const directionsRenderer = new (window as any).google.maps.DirectionsRenderer({
        map,
        suppressMarkers: true,
        polylineOptions: {
          strokeColor: '#3B82F6',
          strokeWeight: 4,
        },
      });

      directionsService.route(
        {
          origin: { lat: restaurantLocation.lat, lng: restaurantLocation.lng },
          destination: { lat: deliveryLocation.lat, lng: deliveryLocation.lng },
          travelMode: (window as any).google.maps.TravelMode.DRIVING,
        },
        (result: any, status: any) => {
          if (status === 'OK') {
            directionsRenderer.setDirections(result);
          }
        }
      );
    }

    // Add current location marker for delivery tracking
    if (currentLocation && isDelivery) {
      const currentMarker = new (window as any).google.maps.Marker({
        position: { lat: currentLocation.lat, lng: currentLocation.lng },
        map,
        title: currentLocation.name,
        icon: {
          url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="16" cy="16" r="16" fill="#10B981"/>
              <path d="M16 8C12.69 8 10 10.69 10 14C10 18 16 24 16 24C16 24 22 18 22 14C22 10.69 19.31 8 16 8ZM16 16C14.9 16 14 15.1 14 14C14 12.9 14.9 12 16 12C17.1 12 18 12.9 18 14C18 15.1 17.1 16 16 16Z" fill="white"/>
            </svg>
          `),
          scaledSize: new (window as any).google.maps.Size(32, 32),
          anchor: new (window as any).google.maps.Point(16, 16),
        },
      });
    }

    // Add info windows
    const restaurantInfoWindow = new (window as any).google.maps.InfoWindow({
      content: `
        <div style="padding: 8px;">
          <h3 style="margin: 0 0 4px 0; font-size: 14px; font-weight: bold;">${restaurantLocation.name}</h3>
          <p style="margin: 0; font-size: 12px; color: #666;">${restaurantLocation.address}</p>
        </div>
      `,
    });

    restaurantMarker.addListener('click', () => {
      restaurantInfoWindow.open(map, restaurantMarker);
    });

    if (deliveryLocation) {
      const deliveryInfoWindow = new (window as any).google.maps.InfoWindow({
        content: `
          <div style="padding: 8px;">
            <h3 style="margin: 0 0 4px 0; font-size: 14px; font-weight: bold;">${deliveryLocation.name}</h3>
            <p style="margin: 0; font-size: 12px; color: #666;">${deliveryLocation.address}</p>
          </div>
        `,
      });

      const deliveryMarker = map.getMarkers?.()?.find((m: any) => m.getTitle() === deliveryLocation.name);
      if (deliveryMarker) {
        deliveryMarker.addListener('click', () => {
          deliveryInfoWindow.open(map, deliveryMarker);
        });
      }
    }

  }, [mapLoaded, restaurantLocation, deliveryLocation, currentLocation, isDelivery]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'text-blue-600';
      case 'preparing':
        return 'text-yellow-600';
      case 'ready':
        return 'text-green-600';
      case 'delivering':
        return 'text-purple-600';
      case 'delivered':
        return 'text-green-600';
      default:
        return 'text-gray-600';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivering':
        return <TruckIcon className="h-5 w-5" />;
      case 'ready':
        return <MapPinIcon className="h-5 w-5" />;
      default:
        return <ClockIcon className="h-5 w-5" />;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Order Tracking</h3>
          <div className={`flex items-center space-x-2 ${getStatusColor(orderStatus)}`}>
            {getStatusIcon(orderStatus)}
            <span className="text-sm font-medium capitalize">{orderStatus}</span>
          </div>
        </div>
        
        {estimatedDeliveryTime && (
          <div className="mt-2 flex items-center space-x-2 text-sm text-gray-600">
            <ClockIcon className="h-4 w-4" />
            <span>Estimated delivery: {estimatedDeliveryTime.toLocaleTimeString()}</span>
          </div>
        )}
      </div>

      <div className="relative">
        <div 
          ref={mapRef} 
          className="w-full h-64 bg-gray-100"
          style={{ minHeight: '256px' }}
        >
          {!mapLoaded && (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
                <p className="text-sm text-gray-600">Loading map...</p>
              </div>
            </div>
          )}
        </div>

        {/* Map Legend */}
        <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-sm border border-gray-200 p-3">
          <div className="space-y-2 text-xs">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-red-500 rounded-full"></div>
              <span>Restaurant</span>
            </div>
            {deliveryLocation && (
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span>Delivery Location</span>
              </div>
            )}
            {currentLocation && isDelivery && (
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span>Your Location</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Location Details */}
      <div className="p-4 bg-gray-50">
        <div className="space-y-3">
          <div className="flex items-start space-x-3">
            <MapPinIcon className="h-5 w-5 text-red-500 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-gray-900">{restaurantLocation.name}</p>
              <p className="text-sm text-gray-600">{restaurantLocation.address}</p>
            </div>
          </div>
          
          {deliveryLocation && (
            <div className="flex items-start space-x-3">
              <MapPinIcon className="h-5 w-5 text-blue-500 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-gray-900">{deliveryLocation.name}</p>
                <p className="text-sm text-gray-600">{deliveryLocation.address}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
