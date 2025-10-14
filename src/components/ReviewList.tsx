'use client';

import { useState, useEffect } from 'react';
import { reviewsApi } from '@/services/api';
import { Review } from '@/types';
import { StarIcon } from '@heroicons/react/24/solid';
import { StarIcon as StarOutlineIcon } from '@heroicons/react/24/outline';

interface ReviewListProps {
  restaurantId?: string;
  productId?: string;
  limit?: number;
  showLoadMore?: boolean;
}

export default function ReviewList({ restaurantId, productId, limit = 5, showLoadMore = false }: ReviewListProps) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [displayCount, setDisplayCount] = useState(limit);

  useEffect(() => {
    loadReviews();
  }, [restaurantId, productId]);

  const loadReviews = async () => {
    try {
      setLoading(true);
      setError('');

      let response;
      if (restaurantId) {
        response = await reviewsApi.getByRestaurant(restaurantId);
      } else if (productId) {
        response = await reviewsApi.getByProduct(productId);
      } else {
        setError('No restaurant or product ID provided');
        return;
      }

      setReviews(response.data);
    } catch (error) {
      console.error('Error loading reviews:', error);
      setError('Failed to load reviews');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date: Date | string) => {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    return dateObj.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex items-center space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <span key={star}>
            {star <= rating ? (
              <StarIcon className="h-4 w-4 text-yellow-400" />
            ) : (
              <StarOutlineIcon className="h-4 w-4 text-gray-300" />
            )}
          </span>
        ))}
      </div>
    );
  };

  const getCustomerName = (review: Review) => {
    if (review.isAnonymous) {
      return 'Anonymous';
    }
    if (review.customer) {
      return `${review.customer.firstName} ${review.customer.lastName}`;
    }
    return 'Unknown Customer';
  };

  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 animate-pulse">
            <div className="flex items-center space-x-2 mb-2">
              <div className="h-4 w-4 bg-gray-200 rounded"></div>
              <div className="h-4 bg-gray-200 rounded w-24"></div>
            </div>
            <div className="h-3 bg-gray-200 rounded mb-2"></div>
            <div className="h-3 bg-gray-200 rounded w-2/3"></div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <p className="text-red-600">{error}</p>
      </div>
    );
  }

  if (reviews.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-500">No reviews yet. Be the first to review!</p>
      </div>
    );
  }

  const displayedReviews = reviews.slice(0, displayCount);

  return (
    <div className="space-y-4">
      {displayedReviews.map((review) => (
        <div key={review.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center space-x-2">
              {renderStars(review.rating)}
              <span className="text-sm font-medium text-gray-900">
                {getCustomerName(review)}
              </span>
              {review.isVerified && (
                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
                  Verified
                </span>
              )}
            </div>
            <span className="text-sm text-gray-500">
              {formatDate(review.createdAt)}
            </span>
          </div>
          
          {review.comment && (
            <p className="text-gray-700 text-sm leading-relaxed">
              {review.comment}
            </p>
          )}
        </div>
      ))}

      {showLoadMore && reviews.length > displayCount && (
        <div className="text-center">
          <button
            onClick={() => setDisplayCount(prev => prev + limit)}
            className="px-4 py-2 text-sm font-medium text-blue-600 bg-blue-50 border border-blue-200 rounded-md hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            Load More Reviews
          </button>
        </div>
      )}

      {!showLoadMore && reviews.length > limit && (
        <div className="text-center">
          <p className="text-sm text-gray-500">
            Showing {displayedReviews.length} of {reviews.length} reviews
          </p>
        </div>
      )}
    </div>
  );
}
