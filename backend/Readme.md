# Computer Shop Backend API

A complete RESTful API for a computer shop e-commerce platform built with Node.js, Express, and MongoDB.

## Features

- 🔐 JWT Authentication (Email/Password)
- 👥 Role-based access control (User & Admin)
- 🛍️ Complete product management
- 🛒 Shopping cart functionality
- ❤️ Wishlist management
- 📦 Order processing and tracking
- ⭐ Product reviews and ratings
- 📊 Admin dashboard analytics
- 🔍 Advanced product filtering and search
- 📱 Category management
- 💳 Payment status tracking

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB with Mongoose
- **Authentication:** JWT (JSON Web Tokens)
- **Password Hashing:** bcryptjs
- **Validation:** express-validator

## Project Structure

```
backend/
├── config/
│   └── db.js                 # Database configuration
├── controllers/
│   ├── authController.js     # Authentication logic
│   ├── productController.js  # Product CRUD operations
│   ├── categoryController.js # Category management
│   ├── orderController.js    # Order processing
│   ├── cartController.js     # Cart operations
│   ├── wishlistController.js # Wishlist management
│   ├── reviewController.js   # Review system
│   └── userController.js     # User management (Admin)
├── middleware/
│   ├── authMiddleware.js     # JWT authentication & authorization
│   └── errorMiddleware.js    # Error handling
├── models/
│   ├── User.js              # User schema
│   ├── Product.js           # Product schema
│   ├── Category.js          # Category schema
│   ├── Order.js             # Order schema
│   ├── Cart.js              # Cart schema
│   ├── Wishlist.js          # Wishlist schema
│   └── Review.js            # Review schema
├── routes/
│   ├── authRoutes.js        # Authentication routes
│   ├── productRoutes.js     # Product routes
│   ├── categoryRoutes.js    # Category routes
│   ├── orderRoutes.js       # Order routes
│   ├── cartRoutes.js        # Cart routes
│   ├── wishlistRoutes.js    # Wishlist routes
│   ├── reviewRoutes.js      # Review routes
│   └── userRoutes.js        # User routes (Admin)
├── .env                      # Environment variables
├── .gitignore
├── package.json
└── server.js                 # Entry point
```

## Installation

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Setup Steps

1. **Clone the repository**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Create a `.env` file in the root directory and add:
   ```env
   PORT=5000
   NODE_ENV=development
   
   MONGO_URI=mongodb://localhost:27017/computer-shop
   # Or for MongoDB Atlas:
   # MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/computer-shop
   
   JWT_SECRET=your_super_secret_jwt_key_change_this
   JWT_EXPIRE=7d
   
   FRONTEND_URL=http://localhost:5173
   ```

4. **Start MongoDB**
   
   If using local MongoDB:
   ```bash
   mongod
   ```

5. **Run the server**
   
   Development mode:
   ```bash
   npm run dev
   ```
   
   Production mode:
   ```bash
   npm start
   ```

6. **Verify installation**
   
   Visit: `http://localhost:5000`
   
   You should see the API welcome message.

## API Endpoints

### Authentication Routes (`/api/auth`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/register` | Register new user | Public |
| POST | `/login` | Login user | Public |
| GET | `/me` | Get current user | Private |
| PUT | `/profile` | Update user profile | Private |

### Product Routes (`/api/products`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/` | Get all products (with filters) | Public |
| GET | `/featured` | Get featured products | Public |
| GET | `/brands/all` | Get all brands | Public |
| GET | `/:id` | Get single product | Public |
| POST | `/` | Create product | Admin |
| PUT | `/:id` | Update product | Admin |
| DELETE | `/:id` | Delete product | Admin |

**Product Query Parameters:**
- `search` - Search by name
- `category` - Filter by category ID
- `brand` - Filter by brand
- `minPrice` - Minimum price
- `maxPrice` - Maximum price
- `rating` - Minimum rating
- `sort` - Sort by (price-asc, price-desc, rating, newest, popular)
- `pageSize` - Items per page
- `pageNumber` - Page number

### Category Routes (`/api/categories`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/` | Get all categories | Public |
| GET | `/:id` | Get single category | Public |
| POST | `/` | Create category | Admin |
| PUT | `/:id` | Update category | Admin |
| DELETE | `/:id` | Delete category | Admin |

### Order Routes (`/api/orders`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/` | Create new order | Private |
| GET | `/myorders` | Get user's orders | Private |
| GET | `/stats/analytics` | Get order statistics | Admin |
| GET | `/:id` | Get order by ID | Private |
| GET | `/` | Get all orders | Admin |
| PUT | `/:id/status` | Update order status | Admin |
| PUT | `/:id/payment` | Update payment status | Admin |
| DELETE | `/:id` | Delete order | Admin |

### Cart Routes (`/api/cart`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/` | Get user cart | Private |
| POST | `/` | Add item to cart | Private |
| PUT | `/:itemId` | Update cart item | Private |
| DELETE | `/:itemId` | Remove item from cart | Private |
| DELETE | `/` | Clear cart | Private |

### Wishlist Routes (`/api/wishlist`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/` | Get user wishlist | Private |
| POST | `/:productId` | Add to wishlist | Private |
| DELETE | `/:productId` | Remove from wishlist | Private |
| DELETE | `/` | Clear wishlist | Private |

### Review Routes (`/api/reviews`)

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/product/:productId` | Get product reviews | Public |
| POST | `/` | Create review | Private |
| PUT | `/:id` | Update review | Private |
| DELETE | `/:id` | Delete review | Private/Admin |

### User Routes (`/api/users`) - Admin Only

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| GET | `/` | Get all users | Admin |
| GET | `/stats/analytics` | Get user statistics | Admin |
| GET | `/:id` | Get user by ID | Admin |
| PUT | `/:id` | Update user | Admin |
| DELETE | `/:id` | Delete user | Admin |
| PUT | `/:id/make-admin` | Make user admin | Admin |
| PUT | `/:id/remove-admin` | Remove admin role | Admin |

## Request/Response Examples

### Register User

**Request:**
```json
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "+8801234567890"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "_id": "65f1a2b3c4d5e6f7g8h9i0j1",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  },
  "message": "User registered successfully"
}
```

### Create Product (Admin)

**Request:**
```json
POST /api/products
Authorization: Bearer YOUR_JWT_TOKEN

{
  "name": "MSI Gaming Laptop",
  "images": ["https://example.com/image1.jpg"],
  "category": "65f1a2b3c4d5e6f7g8h9i0j1",
  "brand": "MSI",
  "price": 85000,
  "discount": 10,
  "description": "High-performance gaming laptop",
  "specifications": [
    { "key": "Processor", "value": "Intel Core i7" },
    { "key": "RAM", "value": "16GB DDR4" },
    { "key": "Storage", "value": "512GB NVMe SSD" }
  ],
  "stock": 50,
  "isFeatured": true
}
```

### Create Order

**Request:**
```json
POST /api/orders
Authorization: Bearer YOUR_JWT_TOKEN


{
  "orderItems": [
    {
      "product": "65f1a2b3c4d5e6f7g8h9i0j1",
      "name": "MSI Gaming Laptop",
      "quantity": 1,
      "price": 76500,
      "image": "https://example.com/image1.jpg"
    }
  ],
  "shippingAddress": {
    "name": "John Doe",
    "phone": "+8801234567890",
    "address": "123 Main Street",
    "city": "Dhaka",
    "state": "Dhaka",
    "zipCode": "1205",
    "country": "Bangladesh"
  },
  "paymentMethod": "cash_on_delivery",
  "itemsPrice": 76500,
  "shippingPrice": 100,
  "taxPrice": 0,
  "totalPrice": 76600
}
```

## Authentication

All protected routes require a JWT token in the Authorization header:

```
Authorization: Bearer YOUR_JWT_TOKEN
```

The token is returned when a user logs in or registers.

## Error Handling

The API uses standard HTTP status codes and returns errors in the following format:

```json
{
  "success": false,
  "message": "Error message here"
}
```

### Common Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error

## Database Models

### User Model
- name, email, password (hashed)
- role (user/admin)
- address, phone
- timestamps

### Product Model
- name, slug, images
- category (ref), brand
- price, discount, description
- specifications, rating, numReviews
- stock, isFeatured, isActive
- timestamps

### Category Model
- name, slug, description
- image, isActive
- timestamps

### Order Model
- user (ref), orderItems
- shippingAddress, paymentMethod
- paymentStatus, orderStatus
- prices (items, shipping, tax, total)
- timestamps

### Cart Model
- user (ref), items
- totalAmount
- timestamps

### Wishlist Model
- user (ref), products
- timestamps

### Review Model
- user (ref), product (ref)
- rating, comment
- isVerifiedPurchase
- timestamps

## Security Features

- Password hashing with bcryptjs
- JWT token authentication
- Role-based access control
- Input validation
- CORS protection
- Environment variable protection

## Future Enhancements

- [ ] Google OAuth integration
- [ ] Email verification
- [ ] Password reset functionality
- [ ] File upload for product images
- [ ] Real payment gateway integration (Stripe/PayPal)
- [ ] Order tracking with shipping APIs
- [ ] Email notifications
- [ ] Rate limiting
- [ ] API documentation with Swagger

## Support

For issues and questions, please create an issue in the repository.

## License

MIT License
