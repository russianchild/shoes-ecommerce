# E-Commerce Frontend

A modern React-based frontend for the e-commerce application built with Vite, Tailwind CSS, and various modern libraries.

## Features

- **Authentication**: User signup, login, logout with JWT tokens
- **Product Browsing**: Browse products by categories, view featured products
- **Shopping Cart**: Add/remove items, update quantities, apply coupons
- **Admin Panel**: Create products, manage inventory, view analytics
- **Payment Integration**: Stripe checkout integration
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Smooth Animations**: Framer Motion animations throughout the app

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Zustand** - State management
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Axios** - HTTP client
- **React Hot Toast** - Notifications
- **Lucide React** - Icons
- **Stripe** - Payment processing

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and visit `http://localhost:5173`

## Project Structure

```
frontend/
├── public/                 # Static assets
├── src/
│   ├── components/        # Reusable UI components
│   ├── pages/            # Page components
│   ├── stores/           # Zustand state stores
│   ├── lib/              # Utility functions and configurations
│   ├── App.jsx           # Main app component
│   ├── main.jsx          # App entry point
│   └── index.css         # Global styles
├── package.json
├── vite.config.js
└── tailwind.config.js
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Environment Variables

The frontend automatically proxies API requests to `http://localhost:4000` in development mode through Vite's proxy configuration.

## Key Components

### Pages
- **HomePage** - Landing page with categories and featured products
- **LoginPage/SignUpPage** - Authentication pages
- **CategoryPage** - Products filtered by category
- **CartPage** - Shopping cart with checkout
- **AdminPage** - Admin dashboard with product management
- **PurchaseSuccessPage/PurchaseCancelPage** - Payment result pages

### Components
- **Navbar** - Navigation with cart indicator
- **ProductCard** - Product display component
- **CartItem** - Individual cart item with quantity controls
- **OrderSummary** - Checkout summary with totals
- **CreateProductForm** - Admin product creation form

### State Management
- **useUserStore** - User authentication state
- **useCartStore** - Shopping cart state and operations
- **useProductStore** - Product data and admin operations

## Features in Detail

### Authentication
- JWT-based authentication with automatic token refresh
- Protected routes for authenticated users
- Role-based access control for admin features

### Shopping Cart
- Persistent cart state
- Real-time quantity updates
- Coupon code application
- Stripe checkout integration

### Admin Features
- Product creation with image upload
- Product management (delete, toggle featured)
- Basic analytics dashboard
- Protected admin routes

### Payment Processing
- Stripe integration for secure payments
- Success/cancel page handling
- Order confirmation

## Styling

The app uses Tailwind CSS with a dark theme featuring:
- Gray-900 background
- Emerald accent colors
- Responsive grid layouts
- Smooth hover transitions
- Custom gradient backgrounds

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the ISC License.