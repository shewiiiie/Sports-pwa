# Quick MongoDB Setup Guide

## Option 1: MongoDB Atlas (Cloud - EASIEST & RECOMMENDED) ⭐

### Step 1: Create Free Account
1. Go to: https://www.mongodb.com/cloud/atlas/register
2. Sign up with your email (free tier available)
3. Verify your email

### Step 2: Create a Cluster
1. After login, click "Build a Database"
2. Choose **FREE** tier (M0 Sandbox)
3. Select a cloud provider and region (choose closest to you)
4. Click "Create"

### Step 3: Create Database User
1. Go to "Database Access" in left menu
2. Click "Add New Database User"
3. Choose "Password" authentication
4. Enter username (e.g., `sportspwa`)
5. Enter password (save this!)
6. Set privileges to "Atlas admin" or "Read and write to any database"
7. Click "Add User"

### Step 4: Whitelist Your IP
1. Go to "Network Access" in left menu
2. Click "Add IP Address"
3. Click "Allow Access from Anywhere" (for development)
   - Or add your current IP: `0.0.0.0/0`
4. Click "Confirm"

### Step 5: Get Connection String
1. Go to "Database" → Click "Connect" on your cluster
2. Choose "Connect your application"
3. Copy the connection string (looks like):
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

### Step 6: Update Your .env File
1. Go to `backend` folder
2. Create `.env` file (copy from `.env.example` if it exists)
3. Add your connection string:
   ```env
   MONGODB_URI=mongodb+srv://sportspwa:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/sports-pwa?retryWrites=true&w=majority
   ```
   **Replace:**
   - `sportspwa` with your database username
   - `YOUR_PASSWORD` with your database password
   - `cluster0.xxxxx` with your actual cluster address
   - Keep `/sports-pwa` at the end (this is your database name)

### Step 7: Restart Backend
```bash
cd backend
npm start
```

You should see: `MongoDB connected successfully`

---

## Option 2: Install MongoDB Locally

### For Windows:

1. **Download MongoDB:**
   - Go to: https://www.mongodb.com/try/download/community
   - Select: Windows, MSI package
   - Click "Download"

2. **Install MongoDB:**
   - Run the downloaded `.msi` file
   - Choose "Complete" installation
   - Check "Install MongoDB as a Service"
   - Service name: `MongoDB`
   - Check "Run service as Network Service user"
   - Check "Install MongoDB Compass" (GUI tool)
   - Click "Install"

3. **Verify Installation:**
   ```bash
   # Check if service is running
   net start | findstr MongoDB
   
   # Or check in Services
   # Press Win+R, type: services.msc
   # Look for "MongoDB Server"
   ```

4. **Test Connection:**
   ```bash
   mongosh
   # Or
   mongo
   ```

5. **Update .env (if needed):**
   ```env
   MONGODB_URI=mongodb://localhost:27017/sports-pwa
   ```

---

## Troubleshooting

### If MongoDB Atlas connection fails:
- Check username and password are correct
- Verify IP is whitelisted (use `0.0.0.0/0` for development)
- Make sure connection string includes database name: `/sports-pwa`

### If local MongoDB fails:
- Check if service is running: `services.msc`
- Try starting manually: `net start MongoDB`
- Check if port 27017 is available
- Check Windows Firewall settings

---

## Recommended: Use MongoDB Atlas
- ✅ No installation needed
- ✅ Works immediately
- ✅ Free tier available
- ✅ Accessible from anywhere
- ✅ Automatic backups
- ✅ No local setup required

