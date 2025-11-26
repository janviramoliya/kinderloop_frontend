# KidsCycle - E-commerce Platform

A modern React-based e-commerce platform for buying and selling pre-loved kids' items. Built with TypeScript, Vite, Redux Toolkit, and Tailwind CSS.

## 🚀 Features

- **User Authentication**: Login/Register with form validation
- **Product Management**: Browse, search, and filter products
- **Shopping Cart**: Add/remove items with quantity management
- **Wishlist**: Save favorite items for later
- **Order Management**: Complete checkout process and order tracking
- **Sell Items**: User-friendly interface for listing items
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **State Management**: Redux Toolkit for global state
- **Form Handling**: React Hook Form with Zod validation

## 🛠️ Tech Stack

- **Frontend Framework**: React 19.1.0
- **Build Tool**: Vite 6.3.5
- **Language**: TypeScript 5.8.3
- **State Management**: Redux Toolkit 2.8.2
- **Routing**: React Router DOM 6.30.1
- **Styling**: Tailwind CSS 4.1.10
- **Forms**: React Hook Form 7.57.0 + Zod 3.25.64
- **HTTP Client**: Axios 1.9.0
- **Icons**: Lucide React 0.519.0
- **Linting**: ESLint 9.25.0

## 📋 Prerequisites

Before running this project, make sure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** or **yarn** package manager

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Bhargav-Ponkiya/kids-cycle.git
cd Frontend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Setup

Create a `.env` file in the root directory and add your environment variables:

```env
VITE_API_BASE_URL=your_api_base_url_here
VITE_APP_NAME=KidsCycle
```

### 4. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### 5. Build for Production

```bash
npm run build
```

### 6. Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── assets/           # Static assets (images, SVGs)
├── components/       # Reusable UI components
│   ├── Button.tsx
│   ├── FormInputField.tsx
│   ├── Loader.tsx
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── HowItWorks/   # How it works page components
│   └── Shop/         # Shop page components
├── data/            # Static data files
├── features/        # Redux slices
│   ├── auth/        # Authentication related slices
│   ├── cartSlice.ts
│   ├── productSlice.ts
│   └── ...
├── pages/           # Page components
│   ├── Home/
│   ├── Shop/
│   ├── Cart/
│   ├── Login/
│   └── ...
├── routes/          # Routing configuration
├── services/        # API service functions
├── store/           # Redux store configuration
├── styles/          # Global styles
├── types/           # TypeScript type definitions
├── validators/      # Form validation schemas
├── App.tsx          # Main App component
└── main.tsx         # Application entry point
```

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🎨 Styling

This project uses **Tailwind CSS** for styling. The configuration is set up in:

- `tailwind.config.js` - Tailwind configuration
- `postcss.config.js` - PostCSS configuration
- `src/index.css` - Global styles

## 🔄 State Management

The project uses **Redux Toolkit** for state management with the following slices:

- `authSlice` - User authentication state
- `cartSlice` - Shopping cart state
- `productSlice` - Product data state
- `wishlistSlice` - Wishlist state
- `orderSlice` - Order management state
- `checkoutSlice` - Checkout process state

## 📱 Pages & Routes

- `/` - Home page
- `/shop` - Product catalog
- `/product/:id` - Product details
- `/cart` - Shopping cart
- `/checkout` - Checkout process
- `/wishlist` - User wishlist
- `/orders` - Order history
- `/login` - User login
- `/signup` - User registration
- `/sell` - Sell items page
- `/sell/form` - Sell item form
- `/about` - About page
- `/contact` - Contact page
- `/how-it-works` - How it works guide
- `/offers` - Special offers
- `/settings` - User settings

## 🔐 Authentication

The app includes a complete authentication system with:

- User registration with validation
- User login/logout
- Protected routes
- Form validation using Zod schemas

## 🛒 E-commerce Features

- **Product Catalog**: Browse and search products
- **Shopping Cart**: Add/remove items with quantity control
- **Wishlist**: Save items for later purchase
- **Checkout**: Complete purchase process
- **Order Management**: Track order status
- **Sell Items**: List items for sale

## 🧪 Development Guidelines

### Code Style

- Use TypeScript for type safety
- Follow ESLint configuration
- Use functional components with hooks
- Implement proper error handling

### Component Structure

- Keep components small and focused
- Use proper prop typing
- Implement loading states
- Handle error states gracefully

### State Management

- Use Redux Toolkit for global state
- Keep local state in components when appropriate
- Use React Query for server state (if needed)

## 🚀 Deployment

### Build the Application

```bash
npm run build
```

### Deploy to Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

### Deploy to Netlify

1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Troubleshooting

### Common Issues

1. **Port already in use**: Change the port in `vite.config.ts`
2. **TypeScript errors**: Run `npm run build` to check for type issues
3. **Dependencies issues**: Delete `node_modules` and `package-lock.json`, then run `npm install`

### Getting Help

If you encounter any issues:

1. Check the console for error messages
2. Verify all dependencies are installed
3. Ensure Node.js version is compatible
4. Check environment variables are set correctly
