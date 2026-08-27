# Odyse — Full-Stack Travel Booking Platform

Odyse is a full-stack travel booking and management platform built to provide a smooth experience for travelers while giving administrators complete control over users, bookings, travel packages, and destinations.

## ✨ Features

* User registration and secure login
* JWT-based authentication and role-based User/Admin authorization
* Browse travel packages and destinations
* Create and manage travel bookings
* View and manage personal bookings
* Admin dashboard with users, bookings, packages, and locations
* Booking status management
* RESTful backend APIs
* Secure password hashing using bcrypt
* Responsive and user-friendly interface

## 🛠️ Tech Stack

**Frontend:** React.js, JavaScript, HTML, CSS
**Backend:** Node.js, Express.js
**Database:** MongoDB, Mongoose
**Authentication:** JWT, bcrypt
**Deployment:** Vercel, Render, MongoDB Atlas

## 📁 Project Structure

```text
Odyse/
├── frontend/          # React frontend
├── backend/           # Node.js + Express backend
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── server.js
└── README.md
```

## 🔐 Authentication

Odyse uses JWT authentication for protected routes and bcrypt for secure password hashing. The platform supports two roles:

* **User** — Browse destinations, explore packages, and manage bookings.
* **Admin** — Manage users, bookings, packages, locations, and booking statuses.

## 🚀 Deployment

The application is deployed using:

* **Frontend:** Vercel
* **Backend:** Render
* **Database:** MongoDB Atlas

## 🎯 Purpose

This project was developed to demonstrate full-stack web development concepts including REST API development, database management, authentication, authorization, CRUD operations, and cloud deployment.

## 👨‍💻 Author

**Rajat Verma**
