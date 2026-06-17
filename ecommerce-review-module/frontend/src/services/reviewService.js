import axios from 'axios';

const API_URL = '/api/reviews';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Get all reviews for a product
export const getProductReviews = async (productId) => {
  const response = await api.get(`/product/${productId}`);
  return response.data;
};

// Get average rating for a product
export const getProductAverageRating = async (productId) => {
  const response = await api.get(`/product/${productId}/average`);
  return response.data;
};

// Add a new review
export const addReview = async (reviewData) => {
  const response = await api.post('/', reviewData);
  return response.data;
};

// Update a review
export const updateReview = async (id, reviewData) => {
  const response = await api.put(`/${id}`, reviewData);
  return response.data;
};

// Delete a review
export const deleteReview = async (id) => {
  const response = await api.delete(`/${id}`);
  return response.data;
};

// Get user's review for a product
export const getUserReview = async (userId, productId) => {
  const response = await api.get(`/user/${userId}/product/${productId}`);
  return response.data;
};
