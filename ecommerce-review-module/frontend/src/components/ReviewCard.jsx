import React from 'react';
import StarRating from './StarRating';

const ReviewCard = ({ review, onEdit, onDelete, isOwner }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-4 hover:shadow-lg transition-shadow duration-300">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h4 className="font-semibold text-lg text-gray-800">{review.userName}</h4>
          {review.verifiedPurchase && (
            <span className="inline-block mt-1 px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full font-medium">
              ✓ Verified Purchase
            </span>
          )}
        </div>
        <div className="flex items-center gap-3">
          <StarRating rating={review.rating} readonly />
          {isOwner && (
            <div className="flex gap-2">
              <button
                onClick={() => onEdit(review)}
                className="px-3 py-1 bg-blue-500 text-white text-sm rounded hover:bg-blue-600 transition-colors"
              >
                Edit
              </button>
              <button
                onClick={() => onDelete(review._id)}
                className="px-3 py-1 bg-red-500 text-white text-sm rounded hover:bg-red-600 transition-colors"
              >
                Delete
              </button>
            </div>
          )}
        </div>
      </div>

      <h5 className="font-medium text-gray-900 mb-2">{review.title}</h5>
      <p className="text-gray-600 mb-3">{review.comment}</p>
      
      <p className="text-sm text-gray-400">{formatDate(review.createdAt)}</p>
    </div>
  );
};

export default ReviewCard;
