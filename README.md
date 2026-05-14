# Campus Lost & Found Portal

A modern, full-stack web application that helps students report, search, and recover lost items on campus. Built with React, Node.js, Express, MongoDB, and Socket.IO for real-time communication.

## 🚀 Features

### Core Functionality
- **User Authentication**: Secure registration and login with JWT tokens
- **Lost Item Reports**: Report missing items with detailed descriptions and images
- **Found Item Reports**: Report discovered items to help reunite them with owners
- **Advanced Search & Filtering**: Find items by category, location, keywords, and date
- **Item Details**: View comprehensive item information with images and contact details
- **Claim System**: Secure verification process for claiming found items
- **Real-time Chat**: Instant messaging between users for item coordination
- **Notifications**: Stay updated on claim requests, messages, and system alerts
- **Admin Panel**: Administrative tools for managing reports and users

### Technical Features
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Real-time Updates**: Socket.IO powered live chat and notifications
- **Image Upload**: Cloudinary integration for secure image storage
- **Security**: Helmet, CORS, rate limiting, and XSS protection
- **Email Notifications**: Automated email alerts for important events
- **Data Validation**: Comprehensive input validation and error handling

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks and functional components
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations and transitions
- **Axios** - HTTP client for API requests
- **React Router** - Client-side routing
- **Socket.IO Client** - Real-time communication

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **Socket.IO** - Real-time bidirectional communication
- **JWT** - JSON Web Tokens for authentication
- **bcrypt** - Password hashing
- **Cloudinary** - Image upload and management
- **Nodemailer** - Email sending

### Security & Middleware
- **Helmet** - Security headers
- **CORS** - Cross-origin resource sharing
- **Rate Limiting** - API request throttling
- **XSS Clean** - Cross-site scripting protection
- **Morgan** - HTTP request logger

## 📁 Project Structure

```
campus-lost-found-portal/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js              # MongoDB connection
│   │   ├── controllers/           # Route handlers
│   │   │   ├── auth.js
│   │   │   ├── items.js
│   │   │   ├── chat.js
│   │   │   ├── claims.js
│   │   │   ├── admin.js
│   │   │   └── notifications.js
│   │   ├── middlewares/           # Custom middleware
│   │   │   ├── auth.js
│   │   │   ├── errorHandler.js
│   │   │   └── rateLimiter.js
│   │   ├── models/                # MongoDB schemas
│   │   │   ├── User.js
│   │   │   ├── LostItem.js
│   │   │   ├── FoundItem.js
│   │   │   ├── Chat.js
│   │   │   ├── ClaimRequest.js
│   │   │   └── Notification.js
│   │   ├── routes/                # API routes
│   │   │   ├── auth.js
│   │   │   ├── items.js
│   │   │   ├── chat.js
│   │   │   ├── claims.js
│   │   │   ├── admin.js
│   │   │   └── notifications.js
│   │   └── utils/                 # Utility functions
│   ├── server.js                  # Main server file
│   ├── package.json
│   ├── .env                       # Environment variables
│   └── seed.js                    # Database seeding script
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── Navbar.jsx
│   │   │   │   ├── ProtectedRoute.jsx
│   │   │   │   └── AdminRoute.jsx
│   │   │   └── ui/                 # Reusable UI components
│   │   ├── contexts/
│   │   │   └── AuthContext.jsx    # Authentication context
│   │   ├── pages/                 # Page components
│   │   │   ├── LandingPage.jsx
│   │   │   ├── LoginPage.jsx
│   │   │   ├── RegisterPage.jsx
│   │   │   ├── DashboardPage.jsx
│   │   │   ├── LostItemsPage.jsx
│   │   │   ├── FoundItemsPage.jsx
│   │   │   ├── ItemDetailsPage.jsx
│   │   │   ├── ChatPage.jsx
│   │   │   ├── AdminPanelPage.jsx
│   │   │   ├── ProfilePage.jsx
│   │   │   ├── CreateLostItemPage.jsx
│   │   │   ├── CreateFoundItemPage.jsx
│   │   │   ├── NotificationsPage.jsx
│   │   │   └── NotFound.jsx
│   │   ├── services/
│   │   │   └── api.js             # Axios configuration
│   │   ├── App.jsx                # Main app component
│   │   ├── main.jsx               # App entry point
│   │   └── index.css              # Global styles
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── index.html
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd campus-lost-found-portal
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   ```

3. **Frontend Setup**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Environment Configuration**

   Create a `.env` file in the backend directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/campusLostFound
   JWT_SECRET=your_jwt_secret_here
   JWT_EXPIRES_IN=7d
   CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret
   CLIENT_URL=http://localhost:5173
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_app_password
   ```

5. **Seed Database (Optional)**
   ```bash
   cd backend
   node seed.js
   ```

### Running the Application

1. **Start Backend Server**
   ```bash
   cd backend
   npm start
   ```
   Server will run on `http://localhost:5000`

2. **Start Frontend Development Server**
   ```bash
   cd frontend
   npm run dev
   ```
   Frontend will run on `http://localhost:5173`

## 📋 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update user profile

### Items
- `GET /api/items?type=lost|found` - Get items with filtering
- `GET /api/items/:type/:id` - Get specific item details
- `POST /api/items/lost` - Create lost item report
- `POST /api/items/found` - Create found item report
- `PUT /api/items/:id` - Update item
- `DELETE /api/items/:id` - Delete item

### Claims
- `POST /api/claims` - Submit claim request
- `GET /api/claims` - Get user's claims
- `PUT /api/claims/:id/respond` - Respond to claim (admin/owner)

### Chat
- `GET /api/chat/conversations` - Get user conversations
- `GET /api/chat/messages/:conversationId` - Get conversation messages
- `POST /api/chat/messages` - Send message

### Notifications
- `GET /api/notifications` - Get user notifications
- `PATCH /api/notifications/:id/read` - Mark notification as read
- `PATCH /api/notifications/read-all` - Mark all notifications as read
- `GET /api/notifications/unread-count` - Get unread count

### Admin
- `GET /api/admin/stats` - Get system statistics
- `GET /api/admin/items` - Get all items (admin)
- `PUT /api/admin/items/:id/verify` - Verify item report
- `DELETE /api/admin/items/:id` - Delete item (admin)
- `GET /api/admin/users` - Get all users
- `PUT /api/admin/users/:id/role` - Update user role

## 🔧 Configuration

### Environment Variables
- `PORT`: Server port (default: 5000)
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT tokens
- `JWT_EXPIRES_IN`: JWT token expiration time
- `CLIENT_URL`: Frontend URL for CORS
- `CLOUDINARY_*`: Cloudinary configuration for image uploads
- `EMAIL_*`: Email configuration for notifications

### Database Models

#### User
- `name`: String (required)
- `email`: String (required, unique)
- `password`: String (required, hashed)
- `role`: String (enum: 'user', 'admin', default: 'user')
- `createdAt`: Date

#### LostItem/FoundItem
- `title`: String (required)
- `description/notes`: String
- `category`: String (enum)
- `location`: String (required)
- `dateLost/dateFound`: Date (required)
- `image`: String (Cloudinary URL)
- `tags`: Array of strings
- `contact`: String
- `owner`: ObjectId (ref: User)
- `status`: String (enum: 'pending', 'verified', 'resolved')
- `createdAt`: Date

#### ClaimRequest
- `item`: ObjectId (ref: Item)
- `claimant`: ObjectId (ref: User)
- `answers`: Array of strings
- `status`: String (enum: 'pending', 'approved', 'rejected')
- `createdAt`: Date

#### Chat
- `participants`: Array of ObjectIds (ref: User)
- `messages`: Array of message objects
- `lastMessage`: Object
- `updatedAt`: Date

#### Notification
- `user`: ObjectId (ref: User)
- `title`: String
- `message`: String
- `type`: String
- `read`: Boolean (default: false)
- `createdAt`: Date

## 🎨 UI/UX Features

### Design System
- **Dark Theme**: Modern dark color scheme with slate colors
- **Responsive**: Mobile-first design that works on all devices
- **Animations**: Smooth transitions with Framer Motion
- **Typography**: Clean, readable fonts with proper hierarchy
- **Icons**: Consistent iconography throughout the app

### User Experience
- **Intuitive Navigation**: Clear navbar with user role-based links
- **Search & Filter**: Advanced filtering options for easy item discovery
- **Real-time Updates**: Live notifications and chat messages
- **Form Validation**: Client-side validation with helpful error messages
- **Loading States**: Proper loading indicators for better UX
- **Error Handling**: Comprehensive error handling with user-friendly messages

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcrypt for secure password storage
- **Rate Limiting**: Protection against brute force attacks
- **XSS Protection**: Input sanitization and validation
- **CORS Configuration**: Proper cross-origin resource sharing
- **Helmet Security Headers**: Security headers for production
- **Input Validation**: Comprehensive validation on all inputs

## 📱 Responsive Design

The application is fully responsive and optimized for:
- **Desktop**: Full feature set with multi-column layouts
- **Tablet**: Adapted layouts with touch-friendly interactions
- **Mobile**: Single-column layouts with mobile-optimized navigation

## 🚀 Deployment

### Backend Deployment
1. Set production environment variables
2. Use a process manager like PM2
3. Configure reverse proxy (nginx)
4. Set up SSL certificates

### Frontend Deployment
1. Build the production bundle: `npm run build`
2. Deploy to static hosting (Vercel, Netlify, etc.)
3. Configure environment variables
4. Set up CDN for assets

### Database
- Use MongoDB Atlas for cloud database
- Configure connection pooling
- Set up database backups
- Monitor performance

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For support or questions, please contact the development team or create an issue in the repository.

---

**Built with ❤️ for campus communities**

- Functional demo-ready full-stack app with authentication, data flow, and real-time chat.
- Clean, responsive UI and dashboard layout optimized for campus users.
- Secure architecture: JWT auth, bcrypt hashing, rate limiting, input sanitization.
- Modular design with MVC backend and reusable frontend components.
- Ready for extension with maps, PWA, campus email verification, and advanced analytics.

## Resume-ready project description

Campus Lost & Found Portal is a scalable full-stack web application built with React, Tailwind CSS, Node.js, Express, and MongoDB Atlas. It features secure JWT authentication, image-backed item reports, real-time Socket.IO chat, admin moderation controls, and a polished responsive UI for campus users.
