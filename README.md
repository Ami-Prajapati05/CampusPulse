# CampusPulse – MERN Event Management System

CampusPulse is a full-stack MERN Event Management System that simplifies event planning, management, participation, and administration for colleges, universities, and organizations. The platform provides secure authentication, role-based dashboards, event booking, online payment integration, QR-based attendance, certificate generation, analytics, notifications, and organizer management.

---

## Features

### Authentication

- JWT Authentication
- Login & Registration
- Role-Based Access Control
- Protected Routes

### Student

- Browse Events
- Book Event Tickets
- Wishlist
- QR Ticket
- Attendance
- Certificates
- Notifications
- Student Dashboard

### Organizer

- Create Events
- Edit Events
- Delete Events
- Manage Bookings
- QR Attendance Scanner
- Organizer Analytics
- Organizer Dashboard

### Admin

- Manage Users
- Manage Organizers
- Manage Events
- Manage Categories
- Manage Payments
- Notifications
- Analytics Dashboard
- Settings Panel

### Additional Features

- Razorpay Payment Gateway
- Cloudinary Image Upload
- QR Code Generation
- PDF Certificate Generation
- Email Notifications
- Dashboard Charts
- Dark Mode
- Responsive UI

---

## Tech Stack

### Frontend

- React.js
- Vite
- React Router
- Context API
- Axios

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication

### Third Party Services

- Razorpay
- Cloudinary
- Nodemailer

---

## Folder Structure

```text
CampusPulse
│
├── backend/
├── frontend/
├── README.md
└── .gitignore
```

---

## Installation

Backend

```bash
cd backend
npm install
npm run dev
```

Frontend

```bash
cd frontend
npm install
npm run dev
```

---

## Environment Variables

Create a `.env` file inside the backend folder.

```env
PORT=5000
CLIENT_URL=http://localhost:5173

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret_key
JWT_EXPIRE=7d

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret

EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@example.com
EMAIL_PASS=your_email_app_password
```

---

## Project Modules

- Authentication
- User Management
- Event Management
- Booking Management
- Payment System
- QR Attendance
- Certificate Generation
- Notification System
- Wishlist
- Analytics
- Dashboard
- Category Management

---

## Security

- JWT Authentication
- Password Hashing
- Role-Based Authorization
- Protected APIs
- Centralized Error Handling
- Environment Variables

---

## Future Enhancements

- Google Authentication
- AI Event Recommendation
- Mobile Application
- Email Verification
- Live Chat
- Multi-language Support

---

## Learning Outcomes

This project helped me gain practical experience in:

- MERN Stack Development
- REST API Development
- MongoDB Database Design
- JWT Authentication
- Payment Gateway Integration
- Cloudinary Integration
- QR Code Generation
- PDF Generation
- Dashboard Analytics
- Role-Based Authorization

---

## Roles

- Student
- Organizer
- Administrator
