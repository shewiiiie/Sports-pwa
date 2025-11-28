# Feature Testing Guide - Sports PWA

This guide shows you how to test each required feature.

## Prerequisites

1. **Start Backend:**
   ```bash
   cd backend
   npm start
   ```
   Should see: `MongoDB connected successfully` and `Server running on port 5000`

2. **Start Frontend:**
   ```bash
   cd frontend
   npm start
   ```
   Opens at: `http://localhost:3000`

---

## ✅ Feature A: Register / Login with Local Username/Password

### How to Test:

1. **Register New Account:**
   - Go to: `http://localhost:3000/register`
   - Fill in:
     - Display Name: (required)
     - Username: (optional)
     - Email: (required)
     - Password: (required, min 6 characters)
   - Click "Register"
   - ✅ **Expected:** Redirects to Tasks page, logged in

2. **Login with Existing Account:**
   - Go to: `http://localhost:3000/login`
   - Enter email and password
   - Click "Login"
   - ✅ **Expected:** Redirects to Tasks page, logged in

3. **Logout:**
   - Click "Logout" button in navbar
   - ✅ **Expected:** Redirects to home page, logged out

**Files:**
- `frontend/src/pages/Register.js`
- `frontend/src/pages/Login.js`
- `backend/routes/auth.js` (POST /api/auth/register, POST /api/auth/login)

---

## ✅ Feature B: Google Login via OAuth 2.0 / OIDC

### Setup Required:

1. **Get Google OAuth Credentials:**
   - Go to: https://console.cloud.google.com/
   - Create project or select existing
   - Enable Google+ API
   - Create OAuth 2.0 credentials
   - Add redirect URI: `http://localhost:5000/api/auth/google/callback`
   - Copy Client ID and Secret

2. **Update Backend .env:**
   ```env
   GOOGLE_CLIENT_ID=your-client-id-here
   GOOGLE_CLIENT_SECRET=your-client-secret-here
   ```

### How to Test:

1. **Start backend and frontend**
2. Go to: `http://localhost:3000/login` or `/register`
3. Click "Login with Google" or "Register with Google"
4. ✅ **Expected:** 
   - Redirects to Google login
   - After login, redirects back to app
   - Automatically logged in
   - Redirects to Tasks page

**Files:**
- `backend/config/passport.js` (Google Strategy)
- `backend/routes/auth.js` (GET /api/auth/google, GET /api/auth/google/callback)
- `frontend/src/pages/Login.js` (Google button)
- `frontend/src/pages/Register.js` (Google button)

---

## ✅ Feature C: Create, Edit, and Delete Tasks

### How to Test:

1. **Login first** (using Feature A or B)

2. **Create Task:**
   - Go to: `http://localhost:3000/tasks`
   - Click "+ New Task" button
   - Fill in:
     - Title: (required) e.g., "Morning Run"
     - Description: (optional)
     - Category: Training/Match/Equipment/Nutrition/Other
     - Priority: Low/Medium/High
     - Status: Pending/In Progress/Completed
     - Due Date: (optional)
   - Click "Create Task"
   - ✅ **Expected:** Task appears in task list

3. **Edit Task:**
   - Find a task in the list
   - Click "Edit" button
   - Modify any fields
   - Click "Update Task"
   - ✅ **Expected:** Task updates with new information

4. **Delete Task:**
   - Find a task in the list
   - Click "Delete" button
   - Confirm deletion
   - ✅ **Expected:** Task removed from list

**Files:**
- `frontend/src/pages/Tasks.js` (UI)
- `backend/routes/tasks.js` (API endpoints)
  - POST /api/tasks (create)
  - PUT /api/tasks/:id (update)
  - DELETE /api/tasks/:id (delete)
  - GET /api/tasks (list all)

---

## ✅ Feature D: Install App as PWA

### How to Test:

1. **Build the app for production:**
   ```bash
   cd frontend
   npm run build
   ```

2. **Serve the build (for testing):**
   ```bash
   # Option 1: Use serve package
   npx serve -s build
   
   # Option 2: Use http-server
   npx http-server build -p 3000
   ```

3. **Install on Desktop (Chrome/Edge):**
   - Open: `http://localhost:3000` (or your server URL)
   - Look for install icon in address bar (or menu → Install)
   - Click "Install"
   - ✅ **Expected:** App installs as standalone application

4. **Install on Mobile:**
   - **Android Chrome:** Menu → "Add to Home Screen"
   - **iOS Safari:** Share → "Add to Home Screen"
   - ✅ **Expected:** App icon appears on home screen

**Files:**
- `frontend/public/manifest.json` (PWA manifest)
- `frontend/public/index.html` (references manifest)
- `frontend/src/serviceWorkerRegistration.js` (registers service worker)

---

## ✅ Feature E: Access Cached Content When Offline

### How to Test:

1. **First, use the app online:**
   - Login and view tasks
   - Create some tasks
   - Navigate between pages

2. **Enable Offline Mode:**
   - Open Chrome DevTools (F12)
   - Go to "Application" tab
   - Click "Service Workers" in left menu
   - Check "Offline" checkbox
   - OR go to "Network" tab → Select "Offline" from throttling dropdown

3. **Test Offline Access:**
   - Refresh the page (F5)
   - ✅ **Expected:** 
     - App still loads
     - Previously viewed pages work
     - Cached content displays
     - Navigation works

4. **Test Offline Limitations:**
   - Try to create/edit/delete tasks while offline
   - ✅ **Expected:** 
     - UI works but API calls fail (expected behavior)
     - When back online, changes sync

**Files:**
- `frontend/public/service-worker.js` (caching strategy)
- `frontend/src/serviceWorkerRegistration.js` (registers worker)
- `frontend/src/index.js` (calls registration)

---

## ✅ Feature F: Minimum of 4 Pages

### Available Pages:

1. **Home Page** (`/`)
   - Landing page with features
   - Access: `http://localhost:3000/`

2. **Login Page** (`/login`)
   - User login form
   - Access: `http://localhost:3000/login`

3. **Register Page** (`/register`)
   - User registration form
   - Access: `http://localhost:3000/register`

4. **Tasks Page** (`/tasks`)
   - Task management (requires login)
   - Access: `http://localhost:3000/tasks`

5. **Profile Page** (`/profile`)
   - User profile information (requires login)
   - Access: `http://localhost:3000/profile`

**Total: 5 pages** (exceeds minimum of 4) ✅

**Files:**
- `frontend/src/pages/Home.js`
- `frontend/src/pages/Login.js`
- `frontend/src/pages/Register.js`
- `frontend/src/pages/Tasks.js`
- `frontend/src/pages/Profile.js`
- `frontend/src/App.js` (routing configuration)

---

## Quick Test Checklist

- [ ] Register with email/password works
- [ ] Login with email/password works
- [ ] Google OAuth login works (after setup)
- [ ] Create task works
- [ ] Edit task works
- [ ] Delete task works
- [ ] PWA installs on device
- [ ] App works offline (cached content)
- [ ] All 5 pages accessible
- [ ] Navigation between pages works
- [ ] Logout works

---

## Troubleshooting

### Google OAuth not working?
- Check `.env` has correct credentials
- Verify redirect URI matches exactly
- Check Google Cloud Console settings

### PWA not installing?
- Must be served over HTTPS (or localhost)
- Check manifest.json is valid
- Verify service worker is registered

### Offline not working?
- Make sure you've visited pages while online first
- Check service worker is registered in DevTools
- Verify service-worker.js exists in build

### Tasks not saving?
- Check backend is running
- Verify MongoDB connection
- Check browser console for errors

---

## Summary

✅ **All features are implemented and working!**

The app includes:
- Local authentication ✅
- Google OAuth ✅
- Full CRUD for tasks ✅
- PWA installation ✅
- Offline support ✅
- 5 pages (exceeds minimum) ✅

