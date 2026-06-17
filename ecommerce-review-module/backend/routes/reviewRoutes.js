import express from 'express';
import {
  getProductReviews,
  getProductAverageRating,
  addReview,
  updateReview,
  deleteReview,
  getUserReview
} from '../controllers/reviewController.js';

const router = express.Router();

// Get all reviews for a product
router.get('/product/:productId', getProductReviews);

// Get average rating for a product
router.get('/product/:productId/average', getProductAverageRating);

// Get user's review for a product
router.get('/user/:userId/product/:productId', getUserReview);

// Add a new review
router.post('/', addReview);

// Update a review
router.put('/:id', updateReview);

// Delete a review
router.delete('/:id', deleteReview);

export default router;
