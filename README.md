# 🎯 TechMart Skill Test - React & JavaScript Mastery

![TechMart Banner](https://via.placeholder.com/1200x300/1976d2/ffffff?text=TechMart+-+Skill+Test+Platform)

A **skill-based learning repository** where I implement real-world e-commerce features to demonstrate proficiency in **React.js**, **TypeScript**, and **modern JavaScript**. Each challenge is committed separately to track my learning journey and showcase incremental skill development.

## 🚀 Skill Test Overview

This repository serves as a comprehensive skill demonstration platform where I build industry-relevant features from scratch to showcase my coding abilities.

## 🎯 Challenge-Based Learning

Each feature is implemented as a separate challenge with its own branch, allowing you to see my coding process and skill progression:

### 🔐 Challenge 1: Authentication System
**Branch:** `challenge-authentication` | **Status:** 🚧 In Progress
- User registration with TypeScript validation
- Login/logout functionality with JWT
- Protected routes implementation
- Form validation with React Hook Form
- Error handling and user feedback

### 📦 Challenge 2: Product Catalog
**Branch:** `challenge-products` | **Status:** ⏳ Planned
- Product listing with search functionality
- Filtering and sorting capabilities
- Pagination implementation
- Responsive product cards
- Loading states and error handling

### 🛒 Challenge 3: Shopping Cart
**Branch:** `challenge-cart` | **Status:** ⏳ Planned
- Add/remove items functionality
- Quantity management
- Local storage persistence
- Cart calculations and totals
- Integration with checkout flow

### 💳 Challenge 4: Payment Integration
**Branch:** `challenge-payments` | **Status:** ⏳ Planned
- Stripe payment processing
- Order creation and management
- Payment validation and security
- Receipt generation and email notifications

### 📱 Challenge 5: Responsive Design
**Branch:** `challenge-responsive` | **Status:** ⏳ Planned
- Mobile-first approach
- Material-UI component integration
- Breakpoint management
- Touch-friendly interactions

### 🧪 Challenge 6: Testing Suite
**Branch:** `challenge-testing` | **Status:** ⏳ Planned
- Unit tests with Jest
- Component testing with React Testing Library
- Integration testing
- E2E testing setup

## 📈 Learning Progress Tracking

You can track my skill development through Git commits and branches:

```bash
# View all challenge branches
git branch -a

# Switch to a specific challenge
git checkout challenge-authentication

# See commit history for a challenge
git log --oneline

# Compare challenges
git diff main..challenge-authentication
```

## 🛠 Technologies Used

### Frontend Stack
```json
{
  "core": ["React 18", "TypeScript", "JavaScript ES6+"],
  "stateManagement": ["Redux Toolkit", "React Context"],
  "routing": ["React Router v6"],
  "ui": ["Material-UI", "Responsive Design"],
  "forms": ["React Hook Form", "Form Validation"],
  "http": ["Axios", "React Query"],
  "maps": ["React Leaflet", "Geolocation API"],
  "payments": ["Stripe.js"],
  "realtime": ["Socket.io Client"],
  "testing": ["Jest", "React Testing Library"]
}
```

### Backend Stack
```json
{
  "runtime": ["Node.js", "Express.js"],
  "database": ["MongoDB", "Mongoose"],
  "authentication": ["JWT", "bcryptjs"],
  "validation": ["Joi", "express-validator"],
  "payments": ["Stripe API"],
  "uploads": ["Multer", "Cloudinary"],
  "email": ["Nodemailer"],
  "security": ["Helmet", "Rate Limiting", "CORS"],
  "realtime": ["Socket.io"],
  "testing": ["Jest", "Supertest"]
}
```

## 📚 JavaScript & React Concepts Demonstrated

### ES6+ Features
- **Arrow Functions** - Modern function syntax
- **Destructuring** - Object and array destructuring
- **Template Literals** - String interpolation
- **Async/Await** - Modern asynchronous programming
- **Promises** - Handling asynchronous operations
- **Modules** - Import/export statements
- **Spread Operator** - Object and array spreading
- **Default Parameters** - Function parameter defaults

### React Concepts
- **Functional Components** - Modern React patterns
- **Hooks** - useState, useEffect, useContext, custom hooks
- **State Management** - Local state and global state with Redux
- **Component Lifecycle** - useEffect for lifecycle management
- **Event Handling** - Synthetic events and custom handlers
- **Conditional Rendering** - Dynamic UI based on state
- **Lists & Keys** - Rendering dynamic lists efficiently
- **Form Handling** - Controlled components and validation
- **Error Boundaries** - Error handling in components
- **Code Splitting** - Lazy loading for performance

### Advanced Patterns
- **Higher-Order Components** - Component composition
- **Render Props** - Flexible component patterns
- **Context API** - State sharing across components
- **Custom Hooks** - Reusable stateful logic
- **Memoization** - React.memo, useMemo, useCallback
- **Portal** - Rendering outside component hierarchy

## 🏗 Project Structure

```
techmart-ecommerce/
├── frontend/                 # React.js Application
│   ├── public/              # Static files
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   │   ├── common/      # Generic components
│   │   │   ├── layout/      # Layout components
│   │   │   └── forms/       # Form components
│   │   ├── pages/           # Page components
│   │   ├── store/           # Redux store
│   │   │   └── slices/      # Redux slices
│   │   ├── services/        # API services
│   │   ├── hooks/           # Custom hooks
│   │   ├── utils/           # Utility functions
│   │   └── types/           # TypeScript types
│   ├── package.json
│   └── tsconfig.json
├── backend/                  # Node.js API Server
│   ├── models/              # Database models
│   ├── routes/              # API routes
│   ├── middleware/          # Custom middleware
│   ├── controllers/         # Route controllers
│   ├── utils/               # Utility functions
│   ├── config/              # Configuration files
│   ├── tests/               # Test files
│   ├── server.js            # Server entry point
│   └── package.json
├── shared/                   # Shared utilities
└── package.json             # Root package.json
```

## 🚦 Getting Started

### Prerequisites
- Node.js 16+ and npm
- MongoDB (local or Atlas)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd techmart-ecommerce
   ```

2. **Install dependencies**
   ```bash
   npm run install:all
   ```

3. **Environment Setup**
   ```bash
   # Backend environment
   cd backend
   cp .env.example .env
   # Edit .env with your configurations
   ```

4. **Start development servers**
   ```bash
   # From root directory - starts both frontend and backend
   npm run dev
   ```

### Environment Variables

Create a `.env` file in the backend directory:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/techmart
JWT_SECRET=your_super_secret_jwt_key
STRIPE_SECRET_KEY=sk_test_...
CLOUDINARY_CLOUD_NAME=your_cloud_name
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```

## 🧪 Running Tests

```bash
# Run all tests
npm test

# Frontend tests only
npm run test:frontend

# Backend tests only
npm run test:backend
```

## 🌐 API Documentation

### Authentication Endpoints
```
POST   /api/auth/register     # User registration
POST   /api/auth/login        # User login
GET    /api/auth/me          # Get current user
PUT    /api/auth/profile     # Update profile
```

### Product Endpoints
```
GET    /api/products         # Get all products (with filters)
GET    /api/products/:id     # Get single product
GET    /api/products/featured # Get featured products
```

### Order Endpoints
```
POST   /api/orders           # Create new order
GET    /api/orders           # Get user orders
GET    /api/orders/:id       # Get single order
```

## 🎨 Key Learning Outcomes

After exploring this project, you'll understand:

1. **Modern React Development**
   - Functional components with hooks
   - State management with Redux Toolkit
   - TypeScript integration
   - Performance optimization techniques

2. **Backend API Development**
   - RESTful API design principles
   - Authentication and authorization
   - Database design and relationships
   - Error handling and validation

3. **Full-Stack Integration**
   - Client-server communication
   - Real-time features with WebSockets
   - File upload and processing
   - Payment integration

4. **Industry Best Practices**
   - Code organization and structure
   - Security considerations
   - Testing strategies
   - Deployment preparation

## 🔐 Security Features

- JWT token-based authentication
- Password hashing with bcrypt
- Rate limiting to prevent abuse
- Input validation and sanitization
- CORS configuration
- Security headers with Helmet
- SQL injection prevention

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones
- Progressive Web App features

## 🤝 Contributing

1. Fork the project
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🎯 Next Steps

To extend this project further:
- Add admin dashboard
- Implement product reviews
- Add wishlist functionality
- Integrate social login
- Add advanced analytics
- Implement PWA features
- Add internationalization

## 🤖 Skill Assessment

This repository demonstrates my ability to:

### Technical Skills
- ✅ **React & TypeScript** - Modern component development
- ✅ **State Management** - Redux Toolkit and local state
- ✅ **API Integration** - RESTful services and async operations  
- ✅ **Form Handling** - Validation and user input management
- ✅ **Responsive Design** - Mobile-first UI development
- ✅ **Testing** - Unit and integration testing
- ✅ **Git Workflow** - Feature branches and clean commits

### Soft Skills  
- ✅ **Problem Solving** - Breaking down complex features
- ✅ **Code Organization** - Clean, maintainable code structure
- ✅ **Documentation** - Clear README and code comments
- ✅ **Learning Agility** - Implementing new technologies
- ✅ **Best Practices** - Following industry standards

## 📊 Portfolio Highlights

Each challenge branch showcases different aspects of my development skills:
- **Clean Code** - Well-structured, readable implementation
- **TypeScript Usage** - Proper typing and interface definitions
- **Component Architecture** - Reusable, maintainable components
- **Error Handling** - Robust error management and user feedback
- **Performance** - Optimized rendering and state management

## 🔗 Repository Links

- **Main Branch** - Initial project setup and documentation
- **Challenge Branches** - Individual feature implementations
- **Commit History** - Detailed development progression
- **Code Reviews** - Self-documented learning process

---

**Built with ❤️ to showcase modern React development skills through practical challenges!**

> *"Each commit represents a step forward in my journey to master modern web development."*