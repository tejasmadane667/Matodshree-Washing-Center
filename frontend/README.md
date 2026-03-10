# Frontend - React.js Application

React 18 + Vite frontend for the Car Wash Center application.

## Quick Start

### Prerequisites
- Node.js v14+
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```
VITE_API_URL=http://localhost:5000/api
```

3. Start development server:
```bash
npm run dev
```

Application runs on: `http://localhost:5173`

## Project Structure

```
frontend/
├── src/
│   ├── pages/
│   │   ├── HomePage.jsx          # Home page
│   │   ├── AboutPage.jsx         # About page
│   │   ├── ServicesPage.jsx      # Services listing
│   │   ├── BookServicePage.jsx   # Booking form
│   │   ├── ContactPage.jsx       # Contact form
│   │   ├── LoginPage.jsx         # Login
│   │   ├── RegisterPage.jsx      # Registration
│   │   ├── MyBookingsPage.jsx    # My bookings
│   │   ├── AdminDashboard.jsx    # Admin dashboard
│   │   ├── AdminBookings.jsx     # Admin bookings
│   │   ├── AdminServices.jsx     # Admin services
│   │   └── AdminUsers.jsx        # Admin users
│   ├── components/
│   │   ├── Header.jsx            # Navigation header
│   │   ├── Footer.jsx            # Footer
│   │   └── ProtectedRoute.jsx    # Protected route wrapper
│   ├── api/
│   │   ├── config.js             # API configuration
│   │   ├── client.js             # Axios instance
│   │   └── endpoints.js          # API endpoints
│   ├── context/
│   │   └── AuthContext.jsx       # Auth context provider
│   ├── App.jsx                   # Main app component
│   ├── main.jsx                  # Entry point
│   └── index.css                 # Global styles
├── index.html                    # HTML template
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── .env                          # Environment variables
└── README.md                     # This file
```

## Available Scripts

### `npm run dev`
Runs the app in development mode.
Open http://localhost:5173 to view it in the browser.

### `npm run build`
Builds the app for production to the `dist` folder.
Build is minified and optimized.

### `npm run preview`
Preview the production build locally before deploying.

## Pages

### Public Pages
- **Home (`/`)** 
  - Hero section
  - Services overview
  - Why choose us
  - Customer testimonials
  - CTA button

- **About (`/about`)**
  - Mission & vision
  - Team section
  - Why choose us details

- **Services (`/services`)**
  - All services grid
  - Service details
  - Book buttons

- **Contact (`/contact`)**
  - Contact form
  - Contact information
  - Google Map placeholder

- **Login (`/login`)**
  - Email/password login
  - Link to register
  - Demo credentials

- **Register (`/register`)**
  - User registration form
  - Password validation
  - Link to login

### Protected Pages (Customer)
- **Book Service (`/book-service`)**
  - Service selection
  - Car type selection
  - Date & time picker
  - Booking confirmation

- **My Bookings (`/bookings`)**
  - List of user's bookings
  - Booking details
  - Cancel booking option
  - Status tracking

### Protected Pages (Admin)
- **Dashboard (`/admin`)**
  - Statistics cards
  - Total bookings
  - User counts
  - Quick actions

- **Manage Bookings (`/admin/bookings`)**
  - All bookings table
  - Status filters
  - Update status
  - Customer details

- **Manage Services (`/admin/services`)**
  - Services grid
  - Add new service
  - Edit service
  - Delete service

- **Manage Users (`/admin/users`)**
  - Users table
  - Delete user
  - Role display
  - Join date

## Key Features

### Authentication
- Login/Register with validation
- JWT token stored in localStorage
- Protected routes based on user role
- Automatic logout on token expiration

### State Management
- React Context API for global auth state
- Local component state for forms
- LocalStorage for persistence

### API Integration
- Axios client with interceptors
- Automatic token attachment to requests
- Centralized endpoint definitions
- Error handling and logging

### UI/UX
- Responsive Tailwind CSS design
- Form validation
- Loading states
- Error/success messages
- Smooth transitions
- Professional layout

### Components

#### Header
- Navigation links
- User menu
- Logout button
- Admin dashboard link

#### Footer
- Company info
- Quick links
- Contact details
- Operating hours

#### ProtectedRoute
- Redirects to login if not authenticated
- Checks user role
- Shows loading state
- Protects admin routes

## API Client Usage

```javascript
import { authAPI, serviceAPI, bookingAPI, adminAPI } from './api/endpoints';

// Auth
await authAPI.register({ name, email, password });
await authAPI.login({ email, password });
await authAPI.getProfile();

// Services
await serviceAPI.getAllServices();
await serviceAPI.getServiceById(id);
await serviceAPI.createService(data);
await serviceAPI.updateService(id, data);
await serviceAPI.deleteService(id);

// Bookings
await bookingAPI.createBooking(data);
await bookingAPI.getUserBookings();
await bookingAPI.getBookingById(id);
await bookingAPI.cancelBooking(id);

// Admin
await adminAPI.getAllBookings(params);
await adminAPI.updateBookingStatus(id, data);
await adminAPI.getAllUsers();
await adminAPI.deleteUser(id);
await adminAPI.getDashboardStats();
```

## Styling

Uses Tailwind CSS with custom configurations:

```javascript
// tailwind.config.js
theme: {
  extend: {
    colors: {
      primary: '#2563eb',    // Blue
      secondary: '#1e40af',  // Dark Blue
      accent: '#f59e0b'      // Amber
    }
  }
}
```

### Custom CSS Classes

```css
.btn              /* Button base styles */
.btn-primary      /* Primary button */
.btn-secondary    /* Secondary button */
.btn-outline      /* Outline button */
.card             /* Card component */
.input            /* Input field */
.alert            /* Alert base */
.alert-success    /* Success alert */
.alert-error      /* Error alert */
.alert-info       /* Info alert */
```

## Context API (Auth)

### AuthContext Provider
Manages global authentication state.

```javascript
const { 
  user,              // Current user object
  isAuthenticated,   // Boolean
  loading,          // Loading state
  login,            // Set user and token
  logout            // Clear auth
} = useContext(AuthContext);
```

## Environment Variables

| Variable | Description |
|----------|-------------|
| VITE_API_URL | Backend API base URL |

## Build & Deployment

### Build for Production
```bash
npm run build
```

This creates an optimized `dist` folder.

### Deploy to Netlify
1. Connect your Git repository
2. Build command: `npm run build`
3. Publish directory: `dist`
4. Add environment variable `VITE_API_URL`

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

## Dependencies

```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^6.8.0",
  "axios": "^1.3.0"
}
```

## Development Dependencies

```json
{
  "@vitejs/plugin-react": "^3.1.0",
  "vite": "^4.1.0",
  "tailwindcss": "^3.2.7",
  "postcss": "^8.4.21",
  "autoprefixer": "^10.4.13"
}
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### "Failed to fetch" API errors
- Ensure backend is running on port 5000
- Check VITE_API_URL in .env
- Verify CORS is enabled in backend
- Check browser console for specific errors

### Infinite loading
- Check if backend is responding
- Verify API endpoint URLs
- Check network tab in DevTools

### Buttons not working
- Check form validation
- Review console for errors
- Verify API request structure

### Styling not applied
- Clear node_modules and reinstall
- Rebuild Tailwind CSS
- Check tailwind.config.js

## Tips for Development

1. Use React DevTools browser extension
2. Use Vite's HMR (Hot Module Replacement)
3. Check console for helpful error messages
4. Use localStorage to debug auth state
5. Network tab to inspect API calls
6. Use `npm run preview` before deploying

## Future Improvements

- Add PWA support
- Implement service worker
- Add offline capabilities
- Implement push notifications
- Add dark mode
- Improve performance with Code Splitting
- Add E2E tests with Cypress
- Add unit tests with Vitest

---

**Version:** 1.0.0 | **Last Updated:** February 2026
