# Car Wash Center Website - Full Stack Application

A modern, professional web application for car washing center business management built with React.js, Node.js/Express.js, and MySQL.

## Project Features

### 🎯 Frontend Features
- Responsive UI (Mobile, Tablet, Desktop)
- Home page with services overview and testimonials
- Services listing page
- Online booking system
- Customer account management
- Admin dashboard with comprehensive management tools
- Modern design with Tailwind CSS
- Form validation and error handling

### 🔧 Backend Features
- RESTful API with Express.js
- JWT authentication and authorization
- Role-based access control (Admin/Customer)
- MVC architecture
- MySQL database with proper schema
- CORS enabled
- Error handling middleware
- Password hashing with bcrypt

### 📊 Admin Features
- Dashboard with statistics
- Manage bookings (View, Approve, Reject)
- Manage services (Add, Edit, Delete)
- Manage users
- View reports and analytics

### 👥 Customer Features
- User registration and login
- Browse services
- Book service appointments
- Manage bookings
- View booking history

## Project Structure

```
Matoshree Car Washing/
├── backend/
│   ├── src/
│   │   ├── routes/              # Express routes
│   │   ├── controllers/         # Request handlers
│   │   ├── models/              # Database models
│   │   ├── middleware/          # Auth middleware
│   │   └── config/              # Database config
│   ├── server.js                # Main server file
│   ├── package.json
│   ├── .env                     # Environment variables
│   └── .gitignore
├── frontend/
│   ├── src/
│   │   ├── pages/               # Route pages
│   │   ├── components/          # React components
│   │   ├── api/                 # API client
│   │   ├── context/             # React context
│   │   ├── App.jsx              # Main app component
│   │   ├── main.jsx             # Entry point
│   │   └── index.css            # Global styles
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── .env                     # Environment variables
│   └── index.html
├── sql/
│   └── schema.sql               # Database schema
└── README.md
```

## Technology Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MySQL** - Relational database
- **JWT** - Authentication
- **bcrypt** - Password hashing
- **CORS** - Cross-origin resource sharing

### Frontend
- **React 18** - UI library
- **Vite** - Build tool
- **React Router** - Navigation
- **Tailwind CSS** - Styling
- **Axios** - HTTP client

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MySQL (v5.7 or higher)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file with database credentials:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=car_wash_db
DB_PORT=3306
JWT_SECRET=your_jwt_secret_key
PORT=5000
NODE_ENV=development
```

4. Create database and import schema:
```bash
mysql -u root -p < ../sql/schema.sql
```

5. Start the backend server:
```bash
npm start
# or for development with auto-reload
npm run dev
```

Backend will run on http://localhost:5000

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```
VITE_API_URL=http://localhost:5000/api
```

4. Start development server:
```bash
npm run dev
```

Frontend will run on http://localhost:5173

## Database Schema

### users table
- `id` - Primary key
- `name` - User name
- `email` - Email (unique)
- `password` - Hashed password
- `phone` - Phone number
- `role` - admin | customer
- `created_at` - Creation timestamp
- `updated_at` - Update timestamp

### services table
- `id` - Primary key
- `service_name` - Name of service
- `description` - Service description
- `price` - Service price
- `duration` - Duration in minutes
- `created_at` - Creation timestamp
- `updated_at` - Update timestamp

### bookings table
- `id` - Primary key
- `user_id` - Foreign key to users
- `service_id` - Foreign key to services
- `car_type` - Type of car
- `booking_date` - Date of booking
- `booking_time` - Time of booking
- `status` - pending | approved | completed | rejected
- `notes` - Additional notes
- `created_at` - Creation timestamp
- `updated_at` - Update timestamp

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (Protected)

### Services
- `GET /api/services` - Get all services
- `GET /api/services/:id` - Get service by ID
- `POST /api/services` - Create service (Admin only)
- `PUT /api/services/:id` - Update service (Admin only)
- `DELETE /api/services/:id` - Delete service (Admin only)

### Bookings
- `POST /api/bookings` - Create booking (Protected)
- `GET /api/bookings` - Get user bookings (Protected)
- `GET /api/bookings/:id` - Get booking details (Protected)
- `DELETE /api/bookings/:id` - Cancel booking (Protected)

### Admin
- `GET /api/admin/bookings` - Get all bookings (Admin only)
- `PUT /api/admin/bookings/:id` - Update booking status (Admin only)
- `GET /api/admin/users` - Get all users (Admin only)
- `DELETE /api/admin/users/:id` - Delete user (Admin only)
- `GET /api/admin/stats` - Get dashboard statistics (Admin only)

## Available Pages

### Public Pages
- `/` - Home page
- `/about` - About us
- `/services` - Services listing
- `/contact` - Contact form
- `/login` - Login page
- `/register` - Registration page

### Protected Pages (Customer)
- `/book-service` - Booking form
- `/bookings` - My bookings

### Protected Pages (Admin)
- `/admin` - Dashboard
- `/admin/bookings` - Manage bookings
- `/admin/services` - Manage services
- `/admin/users` - Manage users

## Demo Credentials

### Admin Account
- **Email:** admin@carwash.com
- **Password:** Admin@123

## Features Implemented

### Authentication ✓
- User registration with validation
- Login with JWT tokens
- Password hashing with bcrypt
- Protected routes based on role

### Booking System ✓
- Create bookings with available slots
- View booking history
- Cancel bookings
- Booking status tracking

### Service Management ✓
- View all services
- Admin can create/edit/delete services
- Service pricing and description

### Admin Panel ✓
- Dashboard with statistics
- Booking management (approve/reject)
- User management (view/delete)
- Service management

### UI/UX ✓
- Responsive design
- Modern styling with Tailwind CSS
- Form validation
- Error and success messages
- Loading states
- Professional layout

## Deployment

### Backend Deployment (to a server)
1. Set up Node.js and MySQL on your server
2. Clone repository
3. Install dependencies: `npm install`
4. Configure `.env` with production values
5. Set `NODE_ENV=production`
6. Use PM2 for process management: `npm install -g pm2`
7. Start with: `pm2 start server.js --name "carwash-api"`

### Frontend Deployment (to Netlify/Vercel)
1. Build: `npm run build`
2. Deploy the `dist` folder
3. Set environment variable `VITE_API_URL` to production API URL

## Security Considerations

- API endpoints protected with JWT authentication
- Passwords hashed with bcrypt
- CORS configured properly
- Input validation on both frontend and backend
- SQL injection prevention with parameterized queries
- Role-based access control implemented

## Future Enhancements

- Email notifications for bookings
- Payment integration (Stripe/PayPal)
- SMS notifications
- Rating and review system
- Customer feedback emails
- Advanced analytics
- Multi-location support
- Loyalty program
- Appointment reminders
- Calendar view for availability

## Troubleshooting

### MySQL Connection Issues
- Ensure MySQL is running
- Check database credentials in `.env`
- Verify database and tables are created

### Frontend not connecting to API
- Check backend is running on port 5000
- Verify `VITE_API_URL` in `.env`
- Check CORS configuration in backend
- Browser console for specific errors

### Port conflicts
- Backend: Change PORT in `.env` (default 5000)
- Frontend: Vite will automatically use next available port

## Support & Contact

For issues or questions, please contact the development team or check the documentation.

## License

MIT License - Feel free to use this project for commercial or personal use.

---

**Created:** February 2026 | **Version:** 1.0.0
