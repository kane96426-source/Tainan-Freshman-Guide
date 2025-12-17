import React from 'react';
import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  maxRating?: number;
  onRatingChange?: (rating: number) => void;
  size?: number;
  editable?: boolean;
}

const StarRating: React.FC<StarRatingProps> = ({ 
  rating, 
  maxRating = 5, 
  onRatingChange, 
  size = 16,
  editable = false
}) => {
  return (
    <div className="flex items-center space-x-1">
      {Array.from({ length: maxRating }).map((_, index) => {
        const starValue = index + 1;
        const isFilled = starValue <= rating;
        
        return (
          <Star
            key={index}
            size={size}
            className={`
              ${isFilled ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'} 
              ${editable ? 'cursor-pointer hover:scale-110 transition-transform' : ''}
            `}
            onClick={() => {
              if (editable && onRatingChange) {
                onRatingChange(starValue);
              }
            }}
          />
        );
      })}
    </div>
  );
};

export default StarRating;
