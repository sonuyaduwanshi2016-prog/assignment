# Mobile Application Developer Assessment

A comprehensive React Native mobile application built with Expo, demonstrating modern mobile development practices.

## Features

### 🔐 Authentication System
- **Welcome Screen**: Beautiful landing page with gradient background
- **Login Screen**: Form validation with error handling
- **Register Screen**: Complete user registration flow
- **Auth Guard**: Automatic navigation based on authentication state

### 🧭 Navigation
- **Stack Navigation**: For authentication and product detail screens
- **Tab Navigation**: Main app navigation (Home, Explore)
- **Drawer Navigation**: Side menu with user profile and settings
- **Auth/Guest Routers**: Separate navigation flows for authenticated and guest users

### 🛍️ Product Management
- **FakeStoreAPI Integration**: Real product data from external API
- **Product Listing**: Grid and horizontal scroll layouts
- **Product Details**: Detailed product information with actions
- **Search Functionality**: Real-time product search and filtering
- **Loading States**: Proper loading indicators and error handling

### 🎨 UI/UX & Animations
- **Smooth Animations**: React Native Reanimated for fluid transitions
- **Greeting Animation**: Animated greeting that fades out on scroll
- **Search Transition**: Search bar appears with smooth animation
- **Pull-to-Refresh**: Refresh product data with visual feedback
- **Dark/Light Theme**: Complete theme support with system preference

### 🧩 Custom Native Components
- **CustomButton**: Consistent button component with variants and sizes
- **CustomCard**: Flexible card component with elevation and styling options
- **ProductCard**: Specialized card for product display
- **InfoCard**: Information display card variant

### 📱 State Management
- **Redux Toolkit**: Modern Redux with async thunks
- **User State**: Authentication, user data, and session management
- **Product State**: Product listing, search, and detail management
- **Error Handling**: Comprehensive error states and user feedback

## Tech Stack

- **React Native**: Cross-platform mobile development
- **Expo**: Development platform and build tools
- **TypeScript**: Type-safe JavaScript
- **Redux Toolkit**: State management
- **React Navigation**: Navigation library
- **React Native Reanimated**: High-performance animations
- **FakeStoreAPI**: External product data API

## Project Structure

```
app/
├── (auth)/                 # Authentication screens
│   ├── welcome.tsx        # Welcome/landing screen
│   ├── login.tsx          # Login form
│   └── register.tsx       # Registration form
├── (tabs)/                # Main app tabs
│   ├── index.tsx          # Home screen with animations
│   └── explore.tsx        # Explore/features screen
├── (drawer)/              # Drawer navigation screens
│   ├── profile.tsx        # User profile
│   └── settings.tsx       # App settings
├── product/               # Product detail screens
│   └── [id].tsx          # Dynamic product detail
└── _layout.tsx           # Root layout with providers

components/
├── ui/                   # Custom UI components
│   ├── CustomButton.tsx  # Reusable button component
│   └── CustomCard.tsx    # Flexible card component
└── AuthGuard.tsx         # Authentication guard

store/
├── slices/               # Redux slices
│   ├── authSlice.ts      # Authentication state
│   └── productSlice.ts   # Product data state
├── thunks/               # Async actions
│   ├── authThunks.ts     # Auth async actions
│   └── productThunks.ts  # Product async actions
└── index.ts              # Store configuration

services/
└── api.ts                # API service layer

constants/
├── StringConstants.ts    # App string constants
└── colors.ts            # Color theme definitions

utils/
└── CommonFunction.ts     # Utility functions
```

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm start
   ```

3. **Run on Device/Simulator**
   ```bash
   # iOS
   npm run ios
   
   # Android
   npm run android
   
   # Web
   npm run web
   ```

## Key Features Implementation

### Authentication Flow
- Users start at the welcome screen
- Can navigate to login or register
- After authentication, automatically redirected to main app
- Auth guard prevents unauthorized access to protected screens

### Home Screen Animations
- Greeting appears with user's name and time-based message
- As user scrolls down, greeting fades out smoothly
- Search bar slides in from top with spring animation
- Pull-to-refresh updates product data

### Product Management
- Fetches real product data from FakeStoreAPI
- Displays products in grid and horizontal layouts
- Search functionality filters products in real-time
- Product detail screen shows full information
- Loading states and error handling throughout

### Custom Components
- **CustomButton**: Supports multiple variants (primary, secondary, outline, ghost) and sizes
- **CustomCard**: Flexible card with elevation, padding, and border radius options
- Consistent styling across light and dark themes

### State Management
- Redux store manages user authentication and product data
- Async thunks handle API calls with proper loading and error states
- Search functionality updates filtered products in real-time

## Assessment Requirements Met

✅ **Navigation**: Stack, Tab, and Drawer navigation implemented  
✅ **Authentication**: Complete auth flow with guest and authenticated routers  
✅ **Mock API**: FakeStoreAPI integration with error handling and loading states  
✅ **Redux**: User data and product state management  
✅ **Animations**: Smooth home screen transitions with Reanimated  
✅ **Native Components**: Custom button and card components  
✅ **State Management**: Comprehensive Redux implementation  

## Additional Features

- **Dark/Light Theme**: Complete theme support
- **Form Validation**: Comprehensive input validation with error display
- **Toast Notifications**: User feedback for actions
- **Pull-to-Refresh**: Data refresh functionality
- **Search**: Real-time product search and filtering
- **Profile Management**: User profile and settings screens
- **Error Handling**: Comprehensive error states and user feedback
- **Loading States**: Proper loading indicators throughout the app
- **Responsive Design**: Works on different screen sizes
- **TypeScript**: Full type safety throughout the application

This application demonstrates modern React Native development practices with a focus on user experience, performance, and maintainable code architecture.