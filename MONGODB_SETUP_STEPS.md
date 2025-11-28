# MongoDB Setup - Quick Steps

## ⚡ FASTEST WAY: MongoDB Atlas (Cloud - 5 minutes)

### Step 1: Sign Up (2 minutes)
1. Go to: **https://www.mongodb.com/cloud/atlas/register**
2. Sign up with email (FREE tier available)
3. Verify email

### Step 2: Create Cluster (1 minute)
1. Click **"Build a Database"**
2. Choose **FREE** (M0 Sandbox)
3. Select region closest to you
4. Click **"Create"**

### Step 3: Create Database User (1 minute)
1. Go to **"Database Access"** (left menu)
2. Click **"Add New Database User"**
3. Username: `sportspwa` (or any name)
4. Password: Create a strong password (SAVE IT!)
5. Click **"Add User"**

### Step 4: Allow Network Access (30 seconds)
1. Go to **"Network Access"** (left menu)
2. Click **"Add IP Address"**
3. Click **"Allow Access from Anywhere"** (for development)
4. Click **"Confirm"**

### Step 5: Get Connection String (30 seconds)
1. Go to **"Database"** → Click **"Connect"** on your cluster
2. Choose **"Connect your application"**
3. Copy the connection string (looks like):
   ```
   mongodb+srv://sportspwa:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

### Step 6: Update .env File
1. Open `backend/.env` file
2. Replace the `MONGODB_URI` line with your connection string
3. **IMPORTANT:** Replace `<password>` with your actual password
4. **IMPORTANT:** Add `/sports-pwa` before the `?` to specify database name

**Example:**
```env
MONGODB_URI=mongodb+srv://sportspwa:MyPassword123@cluster0.abc123.mongodb.net/sports-pwa?retryWrites=true&w=majority
```

### Step 7: Restart Backend
```bash
cd backend
npm start
```

You should see: **"MongoDB connected successfully"** ✅

---

## Alternative: Install MongoDB Locally

### Download & Install:
1. Go to: **https://www.mongodb.com/try/download/community**
2. Download Windows MSI installer
3. Run installer:
   - Choose "Complete" installation
   - ✅ Check "Install MongoDB as a Service"
   - ✅ Check "Install MongoDB Compass"
   - Click "Install"

### After Installation:
```bash
# Check if service is running
net start | findstr MongoDB

# If not running, start it:
net start MongoDB
```

### Update .env (if needed):
```env
MONGODB_URI=mongodb://localhost:27017/sports-pwa
```

---

## Which Should You Choose?

**MongoDB Atlas (Cloud):** ✅ RECOMMENDED
- No installation needed
- Works immediately
- Free forever (with limits)
- Accessible from anywhere
- Automatic backups

**Local MongoDB:**
- Requires installation
- Only works on your computer
- More setup required

---

## Need Help?

If you see connection errors:
1. Check your `.env` file has correct connection string
2. Make sure password in connection string matches your database user password
3. Verify IP is whitelisted in MongoDB Atlas
4. Check backend console for specific error messages

