# 🛒 ShopEase — MERN Stack E-Commerce Platform

ShopEase is a full-stack e-commerce web application built using the MERN stack. It provides a platform where users can explore products, manage their shopping cart, place orders, and track purchases. It also includes an admin dashboard for managing products, users, and orders.

## 🚀 Features

### 👤 User Features
- User registration and login
- Secure authentication using JWT
- Browse and search products
- Product details and categories
- Add, update, and remove cart items
- Place orders with Cash on Delivery
- View order history
- Product reviews and ratings

### 🔐 Admin Features
- Admin dashboard
- Product management (Create, Read, Update, Delete)
- Manage customer orders
- Update order status
- View registered users
- Dashboard statistics

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- React Router
- Axios
- Context API
- Lucide React

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcrypt

## 📁 Project Structure

```text
ShopEase/
│
├── client/              # React frontend
│
├── server/              # Express backend
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   └── utils/
│
├── .gitignore
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/devidraghav/ShopEase.git
cd ShopEase
```

### 2. Setup Backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` directory:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/shopease
JWT_SECRET=your_secret_key
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

Backend runs at:

```text
http://localhost:5000
```

### 3. Setup Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

## 🔑 Admin Setup

1. Register a user account through the application.
2. Open the server terminal.
3. Run the following command with your registered email:

```bash
npm run make-admin -- your-email@example.com
```

Your account will be assigned the admin role.

## 🔒 Security

- Passwords are hashed before storage.
- JWT is used for authentication.
- Protected routes restrict unauthorized access.
- Admin routes require admin privileges.
- Environment variables are used for sensitive configuration.

**Important:** Never commit your `.env` file or expose your database credentials and JWT secret.

## 🎯 Project Purpose

ShopEase is developed as a practical full-stack development project to understand and implement:

- RESTful API development
- Frontend and backend integration
- MongoDB database operations
- Authentication and authorization
- State management in React
- CRUD operations
- E-commerce application architecture

## 👨‍💻 Author

**Devid Raghav**

- GitHub: [@devidraghav](https://github.com/devidraghav)

---

⭐ If you find this project interesting, consider giving it a star!