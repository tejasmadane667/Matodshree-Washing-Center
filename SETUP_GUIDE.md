# Setup & Installation Guide

Complete step-by-step guide to set up and run the Car Wash Center application.

## Prerequisites

Before starting, ensure you have installed:
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MySQL** (v5.7 or higher) - [Download](https://www.mysql.com/downloads/)
- **npm** or **yarn** (comes with Node.js)
- **Git** (optional) - [Download](https://git-scm.com/)

### Verify Installation

Open terminal and check versions:
```bash
node --version
npm --version
mysql --version
```

---

## Database Setup

### Step 1: Start MySQL Service

**Windows:**
```bash
# MySQL should start automatically when installed
# Or start via Services app
```

**macOS:**
```bash
mysql.server start
```

**Linux:**
```bash
sudo systemctl start mysql
```

### Step 2: Create Database

Open MySQL command line:
```bash
mysql -u root -p
# Enter your MySQL root password when prompted
```

Execute the SQL schema:
```bash
source C:/path/to/sql/schema.sql
# Or paste the contents of schema.sql
```

Verify database creation:
```bash
SHOW DATABASES;
USE car_wash_db;
SHOW TABLES;
```

---

## Backend Setup

### Step 1: Navigate to Backend Directory

```bash
cd "C:\Users\HP\Matoshree Car Washing\backend"
```

### Step 2: Install Dependencies

```bash
npm install
```

This installs:
- express
- mysql2
- bcrypt
- jwt-simple
- cors
- dotenv
- body-parser

### Step 3: Configure Environment Variables

Create a `.env` file in the backend directory:

```bash
# Windows Command Prompt
type nul > .env

# Or using Notepad
notepad .env
```

Add these variables to `.env`:

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=car_wash_db
DB_PORT=3306
JWT_SECRET=your_super_secret_key_that_is_very_long_and_random_12345
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:5173
```

Replace `your_mysql_password` with your actual MySQL password.

### Step 4: Start Backend Server

```bash
# Development mode (with auto-reload)
npm run dev

# Or production mode
npm start
```

You should see:
```
✓ MySQL Connected Successfully
✓ Server running on http://localhost:5000
```

**Keep this terminal open** - the backend will keep running.

---

## Frontend Setup

### Step 1: Open New Terminal

In a new terminal window, navigate to frontend:

```bash
cd "C:\Users\HP\Matoshree Car Washing\frontend"
```

### Step 2: Install Dependencies

```bash
npm install
```

This installs:
- react
- react-dom
- react-router-dom
- axios
- vite
- tailwindcss

### Step 3: Configure Environment Variables

Create `.env` file:

```bash
# Windows
type nul > .env

# macOS/Linux
touch .env
```

Add to `.env`:

```
VITE_API_URL=http://localhost:5000/api
```

### Step 4: Start Frontend Server

```bash
npm run dev
```

You should see:
```
  VITE v4.X.X  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  ps'd via file to http://localhost:5173/
```

The application will open automatically in your browser.

---

## Accessing the Application

### Frontend
- **URL:** http://localhost:5173
- **Available Pages:**
  - Home: `/`
  - Services: `/services`
  - About: `/about`
  - Contact: `/contact`
  - Login: `/login`
  - Register: `/register`

### Backend API
- **Base URL:** http://localhost:5000/api
- **Health Check:** http://localhost:5000/api/health

### Admin Access
- **Email:** admin@carwash.com
- **Password:** Admin@123
- **Dashboard:** `/admin`

---

## Test the Application

### 1. Create Account & Login

1. Go to http://localhost:5173
2. Click **Register**
3. Fill in details (name, email, password)
4. Click **Register**
5. You'll be redirected to bookings page

### 2. Book a Service

1. Click "Book Service" or navigate to `/book-service`
2. Select a service
3. Choose car type
4. Select date and time
5. Click **Confirm Booking**
6. View booking in **My Bookings**

### 3. Admin Functions

1. Logout and login with admin credentials:
   - Email: `admin@carwash.com`
   - Password: `Admin@123`
2. Access Admin Dashboard at `/admin`
3. View bookings, manage services, manage users

---

## Troubleshooting

### Issue: MySQL Connection Error

**Error Message:**
```
Error: connect ECONNREFUSED 127.0.0.1:3306
```

**Solution:**
1. Ensure MySQL is running
2. Check credentials in `.env`
3. Verify database exists: `CREATE DATABASE car_wash_db;`
4. Check DB_PORT in `.env` (default 3306)

### Issue: Port Already in Use

**Error Message:**
```
EADDRINUSE: address already in use :::5000
```

**Solution:**
```bash
# Windows - Find and kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -ti:5000 | xargs kill -9

# Or change PORT in .env file
PORT=5001
```

### Issue: Backend Not Responding

**Error:** "Failed to fetch" in browser console

**Solution:**
1. Verify backend is running (`npm run dev`)
2. Check `CORS_ORIGIN` in backend `.env`
3. Verify `VITE_API_URL` in frontend `.env`
4. Check network in browser DevTools

### Issue: Can't Login

**Solution:**
1. Check email and password
2. Try demo admin account
3. Register a new account
4. Check terminal for API errors

### Issue: Blank React Page

**Solution:**
1. Hard refresh: `Ctrl + Shift + R`
2. Clear browser cache
3. Check browser console for errors
4. Verify `npm run dev` in frontend terminal

---

## Database Management

### View Database

Open MySQL command line:
```bash
mysql -u root -p car_wash_db
```

### View Tables

```sql
SHOW TABLES;
DESCRIBE users;
DESCRIBE services;
DESCRIBE bookings;
```

### View Data

```sql
SELECT * FROM users;
SELECT * FROM services;
SELECT * FROM bookings;
```

### Reset Database

```bash
# Drop and recreate database
mysql -u root -p < ../sql/schema.sql
```

---

## Development Workflow

### For Backend Development

1. Keep `npm run dev` running in backend terminal
2. Make changes to files in `backend/src/`
3. Changes auto-reload (via nodemon)
4. Check terminal for errors

### For Frontend Development

1. Keep `npm run dev` running in frontend terminal
2. Make changes to files in `frontend/src/`
3. HMR (Hot Module Reload) automatically updates browser
4. Check browser console for errors

### Testing APIs

Use Postman or Thunder Client:

**Example Request:**
```
POST http://localhost:5000/api/auth/login
Content-Type: application/json

{
  "email": "admin@carwash.com",
  "password": "Admin@123"
}
```

---

## Production Build

### Build Frontend

```bash
cd frontend
npm run build
```

Creates optimized `dist` folder.

### Deploy Frontend

- Deploy `dist` folder to Netlify, Vercel, or any static hosting
- Update `VITE_API_URL` to production backend URL

### Deploy Backend

1. Set `NODE_ENV=production` in `.env`
2. Use PM2 for process management:
   ```bash
   npm install -g pm2
   pm2 start server.js --name carwash-api
   pm2 save
   ```
3. Deploy to server (Heroku, DigitalOcean, AWS, etc.)

---

## Useful Commands

### Backend
```bash
npm install          # Install dependencies
npm run dev          # Start with auto-reload
npm start            # Start normally
npm test             # Run tests (if added)
```

### Frontend
```bash
npm install          # Install dependencies
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
```

### MySQL
```bash
mysql -u root -p                    # Login to MySQL
mysql -u root -p < schema.sql       # Import SQL file
mysql -u root -p car_wash_db < file.sql  # Import to specific database
```

---

## File Locations

```
Project Root: C:\Users\HP\Matoshree Car Washing\

Backend .env
├─ C:\Users\HP\Matoshree Car Washing\backend\.env

Frontend .env
├─ C:\Users\HP\Matoshree Car Washing\frontend\.env

Database Schema
├─ C:\Users\HP\Matoshree Car Washing\sql\schema.sql
```

---

## Next Steps

1. **Customize:** Update company info, colors, content
2. **Add Features:** Implement payments, email, SMS
3. **Deploy:** Push to production servers
4. **Monitor:** Set up error tracking and analytics
5. **Maintain:** Keep dependencies updated

---

## Support

For issues or questions:
1. Check error messages in console
2. Review README files in backend/ and frontend/
3. Check API_DOCUMENTATION.md
4. Verify all steps in this guide

---

**Version:** 1.0.0 | **Last Updated:** February 2026
