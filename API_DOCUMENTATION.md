# API Documentation

Comprehensive API documentation for the Car Wash Center backend.

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected endpoints require JWT token in the Authorization header:
```
Authorization: Bearer {token}
```

Get token by logging in via `/auth/login` endpoint.

---

## Auth Endpoints

### 1. Register User
**POST** `/auth/register`

Register a new user account.

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "SecurePassword123",
  "role": "customer"  // Optional, defaults to "customer"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "userId": 1,
    "email": "john@example.com",
    "role": "customer",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error Response (409):**
```json
{
  "success": false,
  "message": "Email already registered"
}
```

---

### 2. Login User
**POST** `/auth/login`

Login to existing account.

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "SecurePassword123"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "userId": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "customer",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

**Error Response (401):**
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

---

### 3. Get User Profile
**GET** `/auth/profile`

Get current authenticated user's profile.

**Headers:**
```
Authorization: Bearer {token}
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "John Doe",
    "email": "john@example.com",
    "role": "customer",
    "created_at": "2024-01-15T10:30:00.000Z"
  }
}
```

**Error Response (401):**
```json
{
  "success": false,
  "message": "Invalid or expired token"
}
```

---

## Service Endpoints

### 1. Get All Services
**GET** `/services`

Retrieve all available car washing services.

**Success Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "service_name": "Basic Wash",
      "description": "Exterior wash and dry",
      "price": 15.00,
      "duration": 30,
      "created_at": "2024-01-15T10:30:00.000Z"
    },
    {
      "id": 2,
      "service_name": "Premium Wash",
      "description": "Full exterior and interior wash",
      "price": 35.00,
      "duration": 60,
      "created_at": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

---

### 2. Get Service by ID
**GET** `/services/:id`

Get details of a specific service.

**URL Parameters:**
```
id (integer) - Service ID
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "service_name": "Basic Wash",
    "description": "Exterior wash and dry",
    "price": 15.00,
    "duration": 30,
    "created_at": "2024-01-15T10:30:00.000Z"
  }
}
```

**Error Response (404):**
```json
{
  "success": false,
  "message": "Service not found"
}
```

---

### 3. Create Service (Admin)
**POST** `/services`

Create a new service. Admin only.

**Headers:**
```
Authorization: Bearer {admin_token}
```

**Request Body:**
```json
{
  "serviceName": "Deluxe Wash",
  "description": "Premium service with interior and exterior detailing",
  "price": 99.99
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "Service created successfully",
  "data": {
    "serviceId": 6
  }
}
```

**Error Response (403):**
```json
{
  "success": false,
  "message": "Admin access required"
}
```

---

### 4. Update Service (Admin)
**PUT** `/services/:id`

Update an existing service. Admin only.

**Headers:**
```
Authorization: Bearer {admin_token}
```

**URL Parameters:**
```
id (integer) - Service ID
```

**Request Body:**
```json
{
  "serviceName": "Premium Wash",
  "description": "Updated description",
  "price": 45.00
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Service updated successfully"
}
```

---

### 5. Delete Service (Admin)
**DELETE** `/services/:id`

Delete a service. Admin only.

**Headers:**
```
Authorization: Bearer {admin_token}
```

**URL Parameters:**
```
id (integer) - Service ID
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Service deleted successfully"
}
```

---

## Booking Endpoints

### 1. Create Booking
**POST** `/bookings`

Create a new car wash booking.

**Headers:**
```
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "serviceId": 2,
  "carType": "sedan",
  "bookingDate": "2024-02-10",
  "bookingTime": "14:00"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "Booking created successfully",
  "data": {
    "bookingId": 15,
    "status": "pending"
  }
}
```

**Error Response (409):**
```json
{
  "success": false,
  "message": "This time slot is fully booked"
}
```

---

### 2. Get User Bookings
**GET** `/bookings`

Get all bookings for the current user.

**Headers:**
```
Authorization: Bearer {token}
```

**Success Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "user_id": 5,
      "service_id": 2,
      "service_name": "Premium Wash",
      "price": 35.00,
      "car_type": "sedan",
      "booking_date": "2024-02-10",
      "booking_time": "14:00",
      "status": "pending",
      "created_at": "2024-01-15T10:30:00.000Z"
    }
  ]
}
```

---

### 3. Get Booking by ID
**GET** `/bookings/:id`

Get details of a specific booking.

**Headers:**
```
Authorization: Bearer {token}
```

**URL Parameters:**
```
id (integer) - Booking ID
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "user_id": 5,
    "service_id": 2,
    "service_name": "Premium Wash",
    "price": 35.00,
    "car_type": "sedan",
    "booking_date": "2024-02-10",
    "booking_time": "14:00",
    "status": "pending",
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "555-1234",
    "created_at": "2024-01-15T10:30:00.000Z"
  }
}
```

---

### 4. Cancel Booking
**DELETE** `/bookings/:id`

Cancel a booking.

**Headers:**
```
Authorization: Bearer {token}
```

**URL Parameters:**
```
id (integer) - Booking ID
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Booking cancelled successfully"
}
```

**Error Response (400):**
```json
{
  "success": false,
  "message": "Cannot cancel completed booking"
}
```

---

## Admin Endpoints

### 1. Get All Bookings (Admin)
**GET** `/admin/bookings`

Get all bookings with optional filters.

**Headers:**
```
Authorization: Bearer {admin_token}
```

**Query Parameters:**
```
status (optional): "pending" | "approved" | "completed" | "rejected"
dateFrom (optional): "2024-02-01"
dateTo (optional): "2024-02-28"
```

**Example URL:**
```
/admin/bookings?status=pending&dateFrom=2024-02-01
```

**Success Response (200):**
```json
{
  "success": true,
  "count": 5,
  "data": [
    {
      "id": 1,
      "user_id": 5,
      "service_id": 2,
      "service_name": "Premium Wash",
      "price": 35.00,
      "car_type": "sedan",
      "booking_date": "2024-02-10",
      "booking_time": "14:00",
      "status": "pending",
      "name": "John Doe",
      "email": "john@example.com",
      "phone": "555-1234"
    }
  ]
}
```

---

### 2. Update Booking Status (Admin)
**PUT** `/admin/bookings/:id`

Update the status of a booking.

**Headers:**
```
Authorization: Bearer {admin_token}
```

**URL Parameters:**
```
id (integer) - Booking ID
```

**Request Body:**
```json
{
  "status": "approved"  // "approved" | "completed" | "rejected"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Booking approved successfully"
}
```

---

### 3. Get All Users (Admin)
**GET** `/admin/users`

Get list of all registered users.

**Headers:**
```
Authorization: Bearer {admin_token}
```

**Success Response (200):**
```json
{
  "success": true,
  "count": 10,
  "data": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "role": "customer",
      "created_at": "2024-01-15T10:30:00.000Z"
    },
    {
      "id": 2,
      "name": "Admin User",
      "email": "admin@carwash.com",
      "role": "admin",
      "created_at": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

---

### 4. Delete User (Admin)
**DELETE** `/admin/users/:id`

Delete a user account.

**Headers:**
```
Authorization: Bearer {admin_token}
```

**URL Parameters:**
```
id (integer) - User ID
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "User deleted successfully"
}
```

---

### 5. Get Dashboard Statistics (Admin)
**GET** `/admin/stats`

Get dashboard statistics and analytics.

**Headers:**
```
Authorization: Bearer {admin_token}
```

**Success Response (200):**
```json
{
  "success": true,
  "data": {
    "totalBookings": 45,
    "pendingBookings": 5,
    "approvedBookings": 20,
    "completedBookings": 18,
    "totalUsers": 15,
    "customerCount": 14,
    "adminCount": 1
  }
}
```

---

## Error Handling

### Common Error Responses

**400 Bad Request:**
```json
{
  "success": false,
  "message": "All fields are required"
}
```

**401 Unauthorized:**
```json
{
  "success": false,
  "message": "Invalid or expired token"
}
```

**403 Forbidden:**
```json
{
  "success": false,
  "message": "Admin access required"
}
```

**404 Not Found:**
```json
{
  "success": false,
  "message": "Resource not found"
}
```

**409 Conflict:**
```json
{
  "success": false,
  "message": "Email already registered"
}
```

**500 Server Error:**
```json
{
  "success": false,
  "message": "Internal Server Error"
}
```

---

## Request/Response Examples

### Example: Complete Booking Flow

**1. Register User**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "SecurePass123"
  }'
```

**2. Login User**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "SecurePass123"
  }'
```

**3. Get Services**
```bash
curl -X GET http://localhost:5000/api/services
```

**4. Create Booking**
```bash
curl -X POST http://localhost:5000/api/bookings \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {token}" \
  -d '{
    "serviceId": 2,
    "carType": "sedan",
    "bookingDate": "2024-02-10",
    "bookingTime": "14:00"
  }'
```

---

## Rate Limiting

Currently, no rate limiting is implemented. Recommended for production:
- 100 requests per 15 minutes per IP
- Stricter limits for auth endpoints

---

## Pagination

Currently, all list endpoints return all results. 
Future enhancement: Implement pagination with `limit` and `offset` parameters.

---

## Versioning

Current API Version: **1.0.0**

All endpoints use v1 implicitly. Future versions may use `/api/v2/` etc.

---

**Last Updated:** February 2026
