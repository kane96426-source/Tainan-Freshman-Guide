import React, { useState } from 'react';
import { Restaurant, User, Review } from '../types';
import StarRating from './StarRating';
import { X, MessageSquarePlus, Sparkles } from 'lucide-react';
import { summarizeReviews } from '../services/geminiService';

interface RestaurantModalProps {
  restaurant: Restaurant;
  user: User;
  onClose: () => void;
  onAddReview: (restaurantId: string, review: Review) => void;
}

const RestaurantModal: React.FC<RestaurantModalProps> = ({ 
  restaurant, 
  user, 
  onClose,
  onAddReview 
}) => {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [summary, setSummary] = useState<string | null>(null);
  const [loadingSummary, setLoadingSummary] = useState(false);

  const averageRating = restaurant.reviews.length > 0
    ? restaurant.reviews.reduce((acc, r) => acc + r.rating, 0) / restaurant.reviews.length
    : 0;

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    const newReview: Review = {
      id: Date.now().toString(),
      username: user.username,
      nickname: user.nickname,
      rating,
      comment,
      timestamp: Date.now()
    };
    onAddReview(restaurant.id, newReview);
    setComment('');
    setRating(5);
    // Clear old summary as data changed
    setSummary(null);
  };

  const handleGetSummary = async () => {
    setLoadingSummary(true);
    const result = await summarizeReviews(restaurant.name, restaurant.reviews);
    setSummary(result);
    setLoadingSummary(false);
  };

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col animate-fadeIn">
        
        {/* Header Image */}
        <div className="relative h-48 w-full shrink-0">
          <img 
            src={restaurant.imageUrl} 
            alt={restaurant.name} 
            className="w-full h-full object-cover"
          />
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/80 p-2 rounded-full hover:bg-white transition-colors"
          >
            <X size={20} />
          </button>
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
            <h2 className="text-2xl font-bold text-white">{restaurant.name}</h2>
            <div className="flex items-center text-white/90 text-sm mt-1">
              <span className="bg-orange-500 px-2 py-0.5 rounded mr-2 text-xs font-bold uppercase">
                {restaurant.category}
              </span>
              <StarRating rating={averageRating} size={14} />
              <span className="ml-2">({restaurant.reviews.length} reviews)</span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <p className="text-gray-600 mb-6">{restaurant.description}</p>

          {/* AI Summary Section */}
          <div className="mb-8 p-4 bg-purple-50 rounded-lg border border-purple-100">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-purple-900 flex items-center gap-2">
                <Sparkles size={18} />
                AI Summary
              </h3>
              {!summary && restaurant.reviews.length > 0 && (
                <button 
                  onClick={handleGetSummary}
                  disabled={loadingSummary}
                  className="text-xs bg-purple-600 text-white px-3 py-1 rounded-full hover:bg-purple-700 disabled:opacity-50 transition-colors"
                >
                  {loadingSummary ? 'Thinking...' : 'Generate'}
                </button>
              )}
            </div>
            {summary ? (
              <p className="text-sm text-purple-800 leading-relaxed italic">
                "{summary}"
              </p>
            ) : (
              <p className="text-sm text-gray-400 italic">
                {restaurant.reviews.length > 0 
                  ? "Click generate to analyze reviews with Gemini." 
                  : "No reviews to analyze yet."}
              </p>
            )}
          </div>

          {/* Reviews List */}
          <h3 className="font-bold text-gray-800 mb-4 text-lg">Reviews</h3>
          <div className="space-y-4 mb-8">
            {restaurant.reviews.length === 0 ? (
              <p className="text-gray-400 text-center py-4">No reviews yet. Be the first!</p>
            ) : (
              restaurant.reviews.map((rev) => (
                <div key={rev.id} className="border-b border-gray-100 pb-4 last:border-0">
                  <div className="flex justify-between items-baseline mb-1">
                    <span className="font-semibold text-gray-800">{rev.nickname}</span>
                    <span className="text-xs text-gray-400">{new Date(rev.timestamp).toLocaleDateString()}</span>
                  </div>
                  <div className="mb-2">
                    <StarRating rating={rev.rating} size={12} />
                  </div>
                  <p className="text-gray-600 text-sm">{rev.comment}</p>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Add Review Form */}
        <div className="border-t p-4 bg-gray-50 shrink-0">
          <h4 className="font-semibold text-sm text-gray-700 mb-3 flex items-center gap-2">
            <MessageSquarePlus size={16} />
            Write a Review as <span className="text-orange-600">{user.nickname}</span>
          </h4>
          <form onSubmit={handleSubmitReview} className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-500">Rating:</span>
              <StarRating rating={rating} onRatingChange={setRating} editable size={20} />
            </div>
            <textarea
              required
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share your experience..."
              className="w-full p-3 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none resize-none h-20"
            />
            <button
              type="submit"
              className="w-full bg-orange-600 text-white py-2 rounded-lg hover:bg-orange-700 font-medium transition-colors"
            >
              Post Review
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RestaurantModal;
