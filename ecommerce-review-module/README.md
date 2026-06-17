# MERN Stack E-Commerce Review & Rating Module

A complete review and rating system for e-commerce websites built with MongoDB, Express.js, React, and Node.js, styled with Tailwind CSS.

## Features

- ✅ Add Reviews
- ✅ Edit Reviews
- ✅ Delete Reviews
- ✅ Star Rating (1-5 stars)
- ✅ Average Rating Calculation
- ✅ Review Cards with User Info
- ✅ Verified Purchase Badge
- ✅ Responsive Design (Mobile & Desktop)
- ✅ Form Validation
- ✅ Real-time Updates

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (v5 or higher) - [Download](https://www.mongodb.com/try/download/community)
- **npm** or **yarn** package manager

## Project Structure

```
ecommerce-review-module/
├── backend/
│   ├── config/
│   │   └── db.js                 # Database connection
│   ├── controllers/
│   │   └── reviewController.js   # Review CRUD operations
│   ├── models/
│   │   └── Review.js             # Review schema
│   ├── routes/
│   │   └── reviewRoutes.js       # API routes
│   ├── .env.example              # Environment variables template
│   ├── package.json
│   └── server.js                 # Express server entry point
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AverageRating.jsx # Average rating display
│   │   │   ├── ReviewCard.jsx    # Individual review card
│   │   │   ├── ReviewForm.jsx    # Add/Edit review form
│   │   │   └── StarRating.jsx    # Interactive star rating
│   │   ├── services/
│   │   │   └── reviewService.js  # API service calls
│   │   ├── App.jsx               # Main application component
│   │   ├── index.css             # Global styles with Tailwind
│   │   └── main.jsx              # React entry point
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js
└── package.json                  # Root package.json
```

## Installation Guide

### Step 1: Clone/Navigate to Project

```bash
cd ecommerce-review-module
```

### Step 2: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 3: Setup Environment Variables

Create a `.env` file in the backend directory:

```bash
cd backend
cp .env.example .env
```

Edit `.env` with your MongoDB connection string:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ecommerce-reviews
```

### Step 4: Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

### Step 5: Start MongoDB

Make sure MongoDB is running on your local machine:

**Windows:**
```bash
mongod
```

**macOS/Linux:**
```bash
sudo systemctl start mongod
# or
brew services start mongodb-community
```

### Step 6: Run the Application

**Option A: Run Both Servers Simultaneously (Recommended)**

From the root directory:
```bash
npm run dev
```

**Option B: Run Servers Separately**

Terminal 1 - Backend:
```bash
cd backend
npm run dev
```

Terminal 2 - Frontend:
```bash
cd frontend
npm run dev
```

### Step 7: Access the Application

- **Frontend**: Open your browser and navigate to `http://localhost:3000`
- **Backend API**: Available at `http://localhost:5000`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/reviews/product/:productId` | Get all reviews for a product |
| GET | `/api/reviews/product/:productId/average` | Get average rating for a product |
| GET | `/api/reviews/user/:userId/product/:productId` | Get user's review for a product |
| POST | `/api/reviews` | Add a new review |
| PUT | `/api/reviews/:id` | Update a review |
| DELETE | `/api/reviews/:id` | Delete a review |

## Usage Instructions

### Adding a Review

1. Click the "Write a Review" button
2. Fill in the form:
   - Select star rating (1-5)
   - Enter your name
   - Add a review title (max 100 characters)
   - Write your review (max 500 characters)
   - Optionally check "Verified Purchase"
3. Click "Submit Review"

### Editing a Review

1. Find your review in the list
2. Click the "Edit" button
3. Modify the fields as needed
4. Click "Update Review"

### Deleting a Review

1. Find your review in the list
2. Click the "Delete" button
3. Confirm the deletion

## Demo Data

The app comes with demo configuration:
- **Product ID**: `PROD001`
- **User ID**: `USER001`

You can modify these values in `frontend/src/App.jsx` to test with different products/users.

## Technologies Used

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB

### Frontend
- **React** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client

## Customization

### Changing Colors

Edit `tailwind.config.js` to customize the color scheme:

```javascript
theme: {
  extend: {
    colors: {
      primary: '#your-color',
      secondary: '#your-color',
    }
  }
}
```

### Adding Authentication

To add real authentication:
1. Install JWT: `npm install jsonwebtoken bcryptjs`
2. Create user authentication middleware
3. Replace demo user IDs with authenticated user data

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running
- Check the connection string in `.env`
- Verify MongoDB is listening on the correct port

### Port Already in Use
- Change the PORT in backend `.env` file
- Update the proxy target in `frontend/vite.config.js`

### CORS Issues
- Ensure the backend CORS middleware is configured correctly
- Check that frontend is making requests to the correct URL

## License

MIT License - feel free to use this project for learning or commercial purposes.

## Support

For issues or questions, please create an issue in the repository.
