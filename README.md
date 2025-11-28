# Sports PWA - Full-Stack Real-Time Progressive Web Application

A full-stack Progressive Web Application with secure authentication, built with React, Express, and MongoDB. The app features a sports theme and allows users to manage tasks with offline support.

## Features

- ✅ **Authentication**
  - Local username/password registration and login
  - Google OAuth 2.0 / OIDC login
  - Secure JWT-based authentication

- ✅ **Task Management**
  - Create, edit, and delete tasks
  - Categorize tasks (Training, Match, Equipment, Nutrition, Other)
  - Set priorities (Low, Medium, High)
  - Track status (Pending, In Progress, Completed)
  - Set due dates

- ✅ **Progressive Web App (PWA)**
  - Installable on devices
  - Offline support with service worker
  - Cached content accessible offline
  - Responsive design

- ✅ **Pages**
  - Home page
  - Login page
  - Register page
  - Tasks page
  - Profile page

## Tech Stack

### Frontend
- React 18
- React Router DOM
- Axios
- Service Worker for PWA

### Backend
- Node.js
- Express
- MongoDB with Mongoose
- Passport.js (Local & Google OAuth)
- JWT authentication
- Bcrypt for password hashing

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud)
- Google OAuth credentials (for Google login)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/sports-pwa
SESSION_SECRET=your-secret-key-here
FRONTEND_URL=http://localhost:3000
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
JWT_SECRET=your-jwt-secret-key
```

4. Start MongoDB (if using local):
```bash
# Make sure MongoDB is running on your system
```

5. Start the backend server:
```bash
npm start
# or for development with auto-reload:
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the frontend directory (optional):
```env
REACT_APP_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

### Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable Google+ API
4. Create OAuth 2.0 credentials
5. Add authorized redirect URI: `http://localhost:5000/api/auth/google/callback`
6. Copy the Client ID and Client Secret to your backend `.env` file

## Usage

1. **Register/Login**: Create an account with email/password or use Google OAuth
2. **Create Tasks**: Navigate to Tasks page and create new sports-related tasks
3. **Manage Tasks**: Edit or delete tasks as needed
4. **Install PWA**: 
   - On mobile: Use "Add to Home Screen" option
   - On desktop: Look for install prompt in browser
5. **Offline Mode**: Once cached, the app works offline with cached content

## Project Structure

```
LABEXAM-ANTINERO/
├── backend/
│   ├── config/
│   │   └── passport.js
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── tasks.js
│   ├── server.js
│   ├── package.json
│   └── .env
├── frontend/
│   ├── public/
│   │   ├── index.html
│   │   ├── manifest.json
│   │   └── service-worker.js
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   └── PrivateRoute.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Login.js
│   │   │   ├── Register.js
│   │   │   ├── Tasks.js
│   │   │   └── Profile.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/google` - Initiate Google OAuth
- `GET /api/auth/google/callback` - Google OAuth callback
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout user

### Tasks
- `GET /api/tasks` - Get all tasks (requires auth)
- `GET /api/tasks/:id` - Get single task (requires auth)
- `POST /api/tasks` - Create task (requires auth)
- `PUT /api/tasks/:id` - Update task (requires auth)
- `DELETE /api/tasks/:id` - Delete task (requires auth)

## Notes

- The app uses JWT tokens stored in localStorage for authentication
- Service worker caches content for offline access
- MongoDB connection string can be changed to use cloud MongoDB (MongoDB Atlas)
- All API requests require authentication token in the Authorization header

## License

This project is created for educational purposes.

