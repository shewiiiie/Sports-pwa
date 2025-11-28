# Install MongoDB Locally on Windows - Step by Step

## Step 1: Download MongoDB

1. Go to: **https://www.mongodb.com/try/download/community**
2. You'll see download options:
   - **Version:** Leave as latest (e.g., 7.0.x)
   - **Platform:** Windows
   - **Package:** MSI
3. Click **"Download"** button
4. Wait for download to complete (about 200-300 MB)

---

## Step 2: Install MongoDB

1. **Run the downloaded file** (e.g., `mongodb-windows-x86_64-7.0.x-signed.msi`)
2. Click **"Next"** on the welcome screen
3. **Accept the license** → Click "Next"
4. **Choose Setup Type:**
   - Select **"Complete"** (recommended)
   - Click "Next"
5. **Service Configuration:**
   - ✅ **CHECK:** "Install MongoDB as a Service"
   - ✅ **CHECK:** "Run service as Network Service user"
   - Service name: Leave as **"MongoDB"**
   - Click "Next"
6. **Install MongoDB Compass:**
   - ✅ **CHECK:** "Install MongoDB Compass" (GUI tool - helpful!)
   - Click "Next"
7. **Ready to Install:**
   - Click "Install"
   - Wait for installation (2-5 minutes)
8. **Installation Complete:**
   - Click "Finish"

---

## Step 3: Verify Installation

### Check if MongoDB Service is Running:

1. Press **Windows Key + R**
2. Type: `services.msc`
3. Press Enter
4. Look for **"MongoDB Server"** in the list
5. Check if Status shows **"Running"**

**OR use Command Prompt:**
```bash
net start | findstr MongoDB
```

If you see "MongoDB Server" in the list, it's running! ✅

---

## Step 4: Test MongoDB Connection

### Option 1: Check if Service is Running (EASIEST)

**In Command Prompt (not Git Bash):**
```bash
net start | findstr MongoDB
```

If you see "MongoDB Server", it's running! ✅

**OR check in Services:**
1. Press Windows Key + R
2. Type: `services.msc`
3. Look for "MongoDB Server"
4. Status should be "Running"

### Option 2: Test with mongosh (if PATH is set)

**In Command Prompt (not Git Bash):**
```bash
mongosh
```

If it connects, you'll see MongoDB shell. Type `exit` to leave.

### Option 3: Use Full Path (if mongosh not found)

**In Command Prompt:**
```bash
"C:\Program Files\MongoDB\Server\7.0\bin\mongosh.exe"
```

**Note:** Replace `7.0` with your MongoDB version number if different.

### Option 4: Skip Testing - Just Verify Service is Running

You don't need to test with `mongosh`. If the MongoDB service is running, your app will connect automatically!

---

## Step 5: Configure Your .env File

1. Go to `backend` folder
2. Create a file named `.env` (if it doesn't exist)
3. Add this content:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/sports-pwa
SESSION_SECRET=sports-pwa-secret-key-change-this
FRONTEND_URL=http://localhost:3000
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
JWT_SECRET=sports-pwa-jwt-secret-change-this
```

**Important:** The `MONGODB_URI` line should be:
```
MONGODB_URI=mongodb://localhost:27017/sports-pwa
```

---

## Step 6: Start Your Backend

```bash
cd backend
npm start
```

You should see:
```
MongoDB connected successfully
Server running on port 5000
```

---

## Troubleshooting

### If MongoDB Service is Not Running:

1. Open **Services** (Windows Key + R → `services.msc`)
2. Find **"MongoDB Server"**
3. Right-click → **"Start"**

**OR use Command Prompt (as Administrator):**
```bash
net start MongoDB
```

### If you get "mongosh is not recognized":

1. MongoDB might not be in your PATH
2. Try using full path:
   ```bash
   "C:\Program Files\MongoDB\Server\7.0\bin\mongosh.exe"
   ```
3. Or restart your computer after installation

### If connection still fails:

1. Check if port 27017 is being used:
   ```bash
   netstat -ano | findstr :27017
   ```
2. Make sure Windows Firewall allows MongoDB
3. Try restarting MongoDB service:
   ```bash
   net stop MongoDB
   net start MongoDB
   ```

### If installation fails:

1. Make sure you have Administrator rights
2. Disable antivirus temporarily during installation
3. Try installing as Administrator (right-click installer → "Run as administrator")

---

## MongoDB Compass (GUI Tool)

After installation, you should have **MongoDB Compass** installed. It's a visual tool to see your databases.

1. Open **MongoDB Compass** from Start Menu
2. Connect to: `mongodb://localhost:27017`
3. Click "Connect"
4. You'll see your databases (including `sports-pwa` after you run your app)

---

## Summary

✅ Download MongoDB Community Server (MSI)
✅ Install with "Complete" setup
✅ Check "Install MongoDB as a Service"
✅ Check "Install MongoDB Compass"
✅ Verify service is running
✅ Update `.env` with: `mongodb://localhost:27017/sports-pwa`
✅ Start your backend

That's it! MongoDB is now running locally on your computer.

