# MERN Stack Project

A clean and scalable **MERN Stack** application built with MongoDB, Express.js, React.js, and Node.js.

## 🚀 Tech Stack

### Frontend

* React.js
* Vite
* Axios
* React Router
* JavaScript / JSX

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* CORS
* dotenv
* Nodemon

---

## 📁 Project Structure

```text
project-root/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── layouts/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── context/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── .env
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── services/
│   │   ├── validations/
│   │   ├── utils/
│   │   ├── app.js
│   │   └── server.js
│   │
│   ├── .env
│   ├── .env.example
│   ├── .gitignore
│   └── package.json
│
├── .gitignore
├── package.json
└── README.md
```

---

## ⚙️ Requirements

Make sure you have installed:

* Node.js
* npm
* MongoDB or MongoDB Atlas
* Git

Check versions:

```bash
node -v
npm -v
git --version
```

---

## 📥 Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Go to the project folder:

```bash
cd project-root
```

---

## 🔧 Backend Setup

Go to the backend:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

Backend will run on:

```text
http://localhost:5000
```

---

## 💻 Frontend Setup

Open another terminal and go to frontend:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create `.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

Frontend will normally run on:

```text
http://localhost:5173
```

---

## 🔐 Environment Variables

### Backend `.env`

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

### Frontend `.env`

```env
VITE_API_URL=http://localhost:5000/api
```

### Important

Never upload `.env` files containing passwords, API keys, database credentials, or other secrets to GitHub.

Use `.env.example` as a template:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

---

## 🗄️ MongoDB Connection

The backend connects to MongoDB using Mongoose.

Database connection file:

```text
backend/src/config/db.js
```

The MongoDB connection string is loaded from:

```env
MONGO_URI=your_mongodb_connection_string
```

The MongoDB credentials should never be exposed in the frontend.

---

## 🔗 Frontend & Backend Connection

The frontend communicates with the backend using Axios.

```text
React Frontend
      │
      │ Axios
      ↓
VITE_API_URL
      │
      ↓
Express Backend
      │
      ↓
Controllers
      │
      ↓
Services
      │
      ↓
MongoDB
```

---

## ❤️ Health Check API

The backend includes a health-check endpoint:

```http
GET /api/health
```

Response:

```json
{
  "success": true,
  "message": "API is running"
}
```

You can test it by opening:

```text
http://localhost:5000/api/health
```

---

## ▶️ Run Full Project

From the root folder:

```bash
npm run dev
```

This starts both:

```text
Frontend → http://localhost:5173
Backend  → http://localhost:5000
```

---

## 📦 Available Scripts

### Root

```bash
npm run dev
npm run frontend
npm run backend
```

### Frontend

```bash
npm run dev
npm run build
npm run preview
```

### Backend

```bash
npm run dev
npm start
```

---

## 🔒 Git & GitHub

The project ignores sensitive and generated files.

Example `.gitignore`:

```gitignore
node_modules/
.env
.env.*
!.env.example
dist/
build/
coverage/
*.log
.DS_Store
```

`.env` should **never** be pushed to GitHub.

`.env.example` should be pushed so other developers know which environment variables are required.

---

## 🌿 Git Workflow

Create a new branch:

```bash
git checkout -b feature/your-feature
```

Check changes:

```bash
git status
```

Add files:

```bash
git add .
```

Commit:

```bash
git commit -m "Add new feature"
```

Push:

```bash
git push origin feature/your-feature
```

---

## 🚀 Production Build

Build the frontend:

```bash
cd frontend
npm run build
```

The production files will be generated inside:

```text
frontend/dist/
```

For production deployment, configure environment variables on your hosting platform instead of uploading `.env`.

---

## 🛠️ Development Guidelines

* Keep frontend and backend separated.
* Use environment variables for configuration.
* Never hardcode secrets.
* Never commit `.env`.
* Keep `.env.example` updated.
* Use reusable components.
* Keep API logic inside the services layer.
* Use controllers for request handling.
* Use models for MongoDB schemas.
* Use middleware for reusable request processing.
* Handle errors properly.
* Keep the project structure scalable.

---

## 📌 Future Features

The project structure is ready to support:

* User Authentication
* JWT Authentication
* Role-Based Access
* User Management
* Product Management
* CRUD APIs
* Image Upload
* Payment Gateway
* Orders
* Admin Dashboard
* Email Notifications
* Search & Filtering
* Pagination
* Deployment
* CI/CD

---

## 👨💻 Author

**Code2Coder**

MERN Stack Developer

---

## 📄 License

This project is for development and learning purposes.
