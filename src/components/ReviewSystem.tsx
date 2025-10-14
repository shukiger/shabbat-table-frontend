'use client';

import { useState, useEffect } from 'react';
import { StarIcon } from '@heroicons/react/24/solid';
import { StarIcon as StarOutlineIcon } from '@heroicons/react/24/outline';
import { UserIcon, CalendarIcon, HandThumbUpIcon, HandThumbDownIcon } from '@heroicons/react/24/outline';

interface Review {
  id: string;
  userId: string;
  userName: string;
  rating: number;
  title: string;
  comment: string;
  date: Date;
  helpful: number;
  notHelpful: number;
  userHasVoted?: 'helpful' | 'notHelpful';
}

interface ReviewSystemProps {
  restaurantId: string;
  currentRating: number;
  reviewCount: number;
  onReviewSubmit?: (review: Omit<Review, 'id' | 'date' | 'helpful' | 'notHelpful'>) => void;
}

export default function ReviewSystem({ 
  restaurantId, 
  currentRating, 
  reviewCount,
  onReviewSubmit 
}: ReviewSystemProps) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [newReview, setNewReview] = useState({
    rating: 0,
    title: '',
    comment: ''
  });
  const [hoveredRating, setHoveredRating] = useState(0);

  // Mock reviews for demo
  useEffect(() => {
    const mockReviews: Review[] = [
      {
        id: '1',
        userId: 'user1',
        userName: 'Sarah M.',
        rating: 5,
        title: 'Excellent Shabbat Experience',
        comment: 'The food was absolutely delicious and the service was impeccable. Perfect for our family Shabbat dinner. The challah was fresh and the brisket was tender. Highly recommend!',
        date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2), // 2 days ago
        helpful: 12,
        notHelpful: 1
      },
      {
        id: '2',
        userId: 'user2',
        userName: 'David L.',
        rating: 4,
        title: 'Great Catering Service',
        comment: 'Used them for our Bar Mitzvah celebration. The food was great and they were very accommodating with our dietary requirements. Would use again.',
        date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7), // 1 week ago
        helpful: 8,
        notHelpful: 0
      },
      {
        id: '3',
        userId: 'user3',
        userName: 'Rachel K.',
        rating: 5,
        title: 'Perfect for Shabbat',
        comment: 'Amazing kosher food! The gefilte fish was homemade and the chicken soup was exactly like my grandmother\'s. Will definitely order again.',
        date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 14), // 2 weeks ago
        helpful: 15,
        notHelpful: 2
      }
    ];

    setReviews(mockReviews);
  }, []);

  const handleRatingChange = (rating: number) => {
    setNewReview(prev => ({ ...prev, rating }));
  };

  const handleSubmitReview = () => {
    if (newReview.rating === 0) {
      alert('Please select a rating');
      return;
    }

    if (!newReview.title.trim()) {
      alert('Please enter a review title');
      return;
    }

    if (!newReview.comment.trim()) {
      alert('Please enter a review comment');
      return;
    }

    const review: Omit<Review, 'id' | 'date' | 'helpful' | 'notHelpful'> = {
      userId: 'current-user',
      userName: 'Current User',
      rating: newReview.rating,
      title: newReview.title,
      comment: newReview.comment
    };

    if (onReviewSubmit) {
      onReviewSubmit(review);
    }

    // Add to local state for demo
    const newReviewWithId: Review = {
      ...review,
      id: Date.now().toString(),
      date: new Date(),
      helpful: 0,
      notHelpful: 0
    };

    setReviews(prev => [newReviewWithId, ...prev]);
    setNewReview({ rating: 0, title: '', comment: '' });
    setShowReviewForm(false);
  };

  const handleVote = (reviewId: string, voteType: 'helpful' | 'notHelpful') => {
    setReviews(prev => 
      prev.map(review => {
        if (review.id === reviewId) {
          const currentVote = review.userHasVoted;
          let helpful = review.helpful;
          let notHelpful = review.notHelpful;

          if (currentVote === voteType) {
            // Remove vote
            if (voteType === 'helpful') helpful--;
            else notHelpful--;
            return { ...review, helpful, notHelpful, userHasVoted: undefined };
          } else if (currentVote) {
            // Change vote
            if (currentVote === 'helpful') helpful--;
            else notHelpful--;
            if (voteType === 'helpful') helpful++;
            else notHelpful++;
            return { ...review, helpful, notHelpful, userHasVoted: voteType };
          } else {
            // New vote
            if (voteType === 'helpful') helpful++;
            else notHelpful++;
            return { ...review, helpful, notHelpful, userHasVoted: voteType };
          }
        }
        return review;
      })
    );
  };

  const formatDate = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days} days ago`;
    if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
    return date.toLocaleDateString();
  };

  const averageRating = reviews.length > 0 
    ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length 
    : currentRating;

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      {/* Rating Summary */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900">{averageRating.toFixed(1)}</div>
            <div className="flex items-center justify-center mt-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <StarIcon
                  key={star}
                  className={`h-5 w-5 ${
                    star <= averageRating ? 'text-yellow-400' : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <div className="text-sm text-gray-600 mt-1">
              {reviews.length} reviews
            </div>
          </div>
        </div>
        <button
          onClick={() => setShowReviewForm(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Write a Review
        </button>
      </div>

      {/* Review Form */}
      {showReviewForm && (
        <div className="border border-gray-200 rounded-lg p-6 mb-6 bg-gray-50">
          <h3 className="text-lg font-semibold mb-4">Write Your Review</h3>
          
          {/* Star Rating */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Rating *
            </label>
            <div className="flex items-center space-x-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => handleRatingChange(star)}
                  onMouseEnter={() => setHoveredRating(star)}
                  onMouseLeave={() => setHoveredRating(0)}
                  className="focus:outline-none"
                >
                  {star <= (hoveredRating || newReview.rating) ? (
                    <StarIcon className="h-8 w-8 text-yellow-400" />
                  ) : (
                    <StarOutlineIcon className="h-8 w-8 text-gray-300" />
                  )}
                </button>
              ))}
            </div>
            <p className="text-sm text-gray-600 mt-1">
              {newReview.rating > 0 && (
                <span>
                  {newReview.rating === 1 && 'Poor'}
                  {newReview.rating === 2 && 'Fair'}
                  {newReview.rating === 3 && 'Good'}
                  {newReview.rating === 4 && 'Very Good'}
                  {newReview.rating === 5 && 'Excellent'}
                </span>
              )}
            </p>
          </div>

          {/* Review Title */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Review Title *
            </label>
            <input
              type="text"
              value={newReview.title}
              onChange={(e) => setNewReview(prev => ({ ...prev, title: e.target.value }))}
              placeholder="Summarize your experience"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              maxLength={100}
            />
          </div>

          {/* Review Comment */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Review Comment *
            </label>
            <textarea
              value={newReview.comment}
              onChange={(e) => setNewReview(prev => ({ ...prev, comment: e.target.value }))}
              placeholder="Share your experience with this restaurant..."
              rows={4}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              maxLength={500}
            />
            <p className="text-sm text-gray-500 mt-1">
              {newReview.comment.length}/500 characters
            </p>
          </div>

          {/* Form Actions */}
          <div className="flex items-center space-x-3">
            <button
              onClick={handleSubmitReview}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Submit Review
            </button>
            <button
              onClick={() => {
                setShowReviewForm(false);
                setNewReview({ rating: 0, title: '', comment: '' });
              }}
              className="text-gray-600 hover:text-gray-800 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Reviews List */}
      <div className="space-y-6">
        {reviews.map((review) => (
          <div key={review.id} className="border-b border-gray-200 pb-6 last:border-b-0">
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center">
                  <UserIcon className="h-6 w-6 text-gray-600" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-2">
                  <h4 className="text-sm font-medium text-gray-900">{review.userName}</h4>
                  <div className="flex items-center">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <StarIcon
                        key={star}
                        className={`h-4 w-4 ${
                          star <= review.rating ? 'text-yellow-400' : 'text-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-500">
                    {formatDate(review.date)}
                  </span>
                </div>
                
                <h5 className="text-sm font-semibold text-gray-900 mb-2">
                  {review.title}
                </h5>
                
                <p className="text-sm text-gray-600 mb-3">
                  {review.comment}
                </p>

                {/* Review Actions */}
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => handleVote(review.id, 'helpful')}
                    className={`flex items-center space-x-1 text-sm transition-colors ${
                      review.userHasVoted === 'helpful'
                        ? 'text-blue-600'
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    <HandThumbUpIcon className="h-4 w-4" />
                    <span>Helpful ({review.helpful})</span>
                  </button>
                  
                  <button
                    onClick={() => handleVote(review.id, 'notHelpful')}
                    className={`flex items-center space-x-1 text-sm transition-colors ${
                      review.userHasVoted === 'notHelpful'
                        ? 'text-red-600'
                        : 'text-gray-500 hover:text-gray-700'
                    }`}
                  >
                    <HandThumbDownIcon className="h-4 w-4" />
                    <span>Not Helpful ({review.notHelpful})</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {reviews.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          <p>No reviews yet. Be the first to review this restaurant!</p>
        </div>
      )}
    </div>
  );
}


