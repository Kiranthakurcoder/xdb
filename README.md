# XDB - Backend Database API

A robust and scalable backend REST API built with **Node.js**, **Express.js**, and **MongoDB**. This project includes features like user authentication, file uploads via Cloudinary, and structured error handling.

## 🚀 Features
- **RESTful API:** Well-structured routes for seamless data flow.
- **Database Integration:** MongoDB for efficient data storage and retrieval.
- **File Uploads:** Cloudinary integration for image/media handling.
- **Authentication & Security:** Secure endpoints with middleware.
- **Error Handling:** Centralized error handling with proper HTTP status codes.

## 🛠️ Tech Stack
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **File Storage:** Cloudinary
- **Tools:** Nodemon, Postman (for API testing)

## 📁 Project Structure
```text
xdb/
├── config/          # Database and Cloudinary configurations
├── controllers/     # API logic and business rules
├── middlewares/     # Custom middleware (e.g., auth, error handlers)
├── models/          # Mongoose schemas and models
├── routes/          # Express route definitions
├── utils/           # Helper functions
├── public/          # Static files
├── apps.js          # Main Express application entry point
└── package.json     # Project dependencies


git clone https://github.com/Kiranthakurcoder/xdb.git
cd xdb

npm install

PORT=5000
MONGO_URI=your_mongodb_connection_string
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

npm run dev

The server should start at http://localhost:5000.
