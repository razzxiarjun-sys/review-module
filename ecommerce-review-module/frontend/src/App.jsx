import React, { useState, useEffect } from 'react';
import AverageRating from './components/AverageRating';
import ReviewCard from './components/ReviewCard';
import ReviewForm from './components/ReviewForm';
import {
  getProductReviews,
  getProductAverageRating,
  addReview,
  updateReview,
  deleteReview,
  getUserReview
} from './services/reviewService';

function App() {
  const [reviews, setReviews] = useState([]);
  const [averageRating, setAverageRating] = useState(0);
  const [totalReviews, setTotalReviews] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingReview, setEditingReview] = useState(null);
  const [showForm, setShowForm] = useState(false);
  
  // Demo user ID - in real app this would come from auth context
  const currentUserId = 'USER001';
  const productId = 'PROD001';

  useEffect(() => {
    loadReviews();
    loadAverageRating();
  }, []);

  const loadReviews = async () => {
    try {
      setLoading(true);
      const response = await getProductReviews(productId);
      if (response.success) {
        setReviews(response.data);
      }
      setError(null);
    } catch (err) {
      setError('Failed to load reviews');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadAverageRating = async () => {
    try {
      const response = await getProductAverageRating(productId);
      if (response.success) {
        setAverageRating(response.data.averageRating);
        setTotalReviews(response.data.totalReviews);
      }
    } catch (err) {
      console.error('Failed to load average rating:', err);
    }
  };

  const handleAddReview = async (reviewData) => {
    try {
      const response = await addReview(reviewData);
      if (response.success) {
        setReviews([response.data, ...reviews]);
        loadAverageRating();
        setShowForm(false);
      }
    } catch (err) {
      if (err.response?.data?.message) {
        alert(err.response.data.message);
      } else {
        alert('Failed to add review');
      }
      console.error(err);
    }
  };

  const handleUpdateReview = async (reviewData) => {
    try {
      const response = await updateReview(editingReview._id, reviewData);
      if (response.success) {
        setReviews(reviews.map(r => 
          r._id === editingReview._id ? response.data : r
        ));
        loadAverageRating();
        setEditingReview(null);
        setShowForm(false);
      }
    } catch (err) {
      alert('Failed to update review');
      console.error(err);
    }
  };

  const handleDeleteReview = async (reviewId) => {
    if (!window.confirm('Are you sure you want to delete this review?')) {
      return;
    }

    try {
      const response = await deleteReview(reviewId);
      if (response.success) {
        setReviews(reviews.filter(r => r._id !== reviewId));
        loadAverageRating();
      }
    } catch (err) {
      alert('Failed to delete review');
      console.error(err);
    }
  };

  const handleEditClick = (review) => {
    setEditingReview(review);
    setShowForm(true);
  };

  const handleCancelEdit = () => {
    setEditingReview(null);
    setShowForm(false);
  };

  const isOwner = (userId) => userId === currentUserId;

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-800">
            Product Reviews & Ratings
          </h1>
          <p className="text-gray-600 mt-2">
            Share your experience and help others make informed decisions
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Average Rating Summary */}
        <AverageRating 
          averageRating={averageRating} 
          totalReviews={totalReviews} 
        />

        {/* Add Review Button / Form */}
        {!showForm ? (
          <button
            onClick={() => setShowForm(true)}
            className="w-full mb-6 px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors shadow-md"
          >
            Write a Review
          </button>
        ) : (
          <ReviewForm
            onSubmit={editingReview ? handleUpdateReview : handleAddReview}
            initialData={editingReview}
            isEditing={!!editingReview}
            onCancel={handleCancelEdit}
          />
        )}

        {/* Error Message */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        {/* Reviews List */}
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Customer Reviews ({reviews.length})
          </h2>
          
          {loading ? (
            <div className="flex justify-center items-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          ) : reviews.length === 0 ? (
            <div className="bg-white rounded-lg shadow-md p-12 text-center">
              <svg className="mx-auto h-16 w-16 text-gray-400 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              <h3 className="text-xl font-medium text-gray-700 mb-2">No reviews yet</h3>
              <p className="text-gray-500">Be the first to share your experience!</p>
            </div>
          ) : (
            <div className="space-y-4">
              {reviews.map((review) => (
                <ReviewCard
                  key={review._id}
                  review={review}
                  onEdit={handleEditClick}
                  onDelete={handleDeleteReview}
                  isOwner={isOwner(review.userId)}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-12">
        <div className="max-w-6xl mx-auto px-4 py-6 text-center text-gray-600">
          <p>&copy; 2024 E-Commerce Review Module. Built with MERN Stack + Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
