# Quick Setup Guide

## Prerequisites Check
- [ ] Node.js installed (v14+)
- [ ] MongoDB installed and running (or MongoDB Atlas account)
- [ ] Google Cloud Console account (for OAuth)

## Step-by-Step Setup

### 1. Backend Setup

```bash
cd backend
npm install
```

Create `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/sports-pwa
SESSION_SECRET=change-this-to-a-random-string
FRONTEND_URL=http://localhost:3000
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
JWT_SECRET=change-this-to-a-random-string
```

Start backend:
```bash
npm start
# or
npm run dev
```

### 2. Frontend Setup

```bash
cd frontend
npm install
```

Create `.env` file (optional):
```env
REACT_APP_API_URL=http://localhost:5000/api
```

Start frontend:
```bash
npm start
```

### 3. Google OAuth Setup

1. Go to https://console.cloud.google.com/
2. Create a new project
3. Enable Google+ API
4. Go to Credentials → Create Credentials → OAuth 2.0 Client ID
5. Application type: Web application
6. Authorized redirect URIs: `http://localhost:5000/api/auth/google/callback`
7. Copy Client ID and Client Secret to backend `.env`

### 4. PWA Icons (Optional but Recommended)

For full PWA functionality, add these icon files to `frontend/public/`:
- `logo192.png` (192x192 pixels)
- `logo512.png` (512x512 pixels)

You can create these using any image editor or online tool. Use sports-themed icons (football, trophy, etc.)

## Testing the Application

1. Open http://localhost:3000
2. Register a new account or use Google login
3. Create some tasks
4. Test offline mode:
   - Open DevTools → Application → Service Workers
   - Check "Offline" checkbox
   - Refresh page - content should still load from cache

## Installing as PWA

### Desktop (Chrome/Edge):
- Look for install icon in address bar
- Or: Menu → Install Sports PWA

### Mobile:
- iOS Safari: Share → Add to Home Screen
- Android Chrome: Menu → Add to Home Screen

## Troubleshooting

**Backend won't start:**
- Check MongoDB is running
- Verify `.env` file exists and has correct values
- Check port 5000 is not in use

**Frontend won't connect to backend:**
- Verify backend is running on port 5000
- Check CORS settings in backend
- Verify `REACT_APP_API_URL` in frontend `.env`

**Google OAuth not working:**
- Verify redirect URI matches exactly
- Check Client ID and Secret in `.env`
- Ensure Google+ API is enabled

**PWA not installing:**
- Must be served over HTTPS (or localhost)
- Check manifest.json is valid
- Verify service worker is registered

