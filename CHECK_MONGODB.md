# Check if MongoDB is Installed and Running

## Quick Check (Easiest Method)

### Step 1: Check if MongoDB Service Exists

**Open Command Prompt (not Git Bash):**
```bash
net start | findstr MongoDB
```

**What you'll see:**
- If MongoDB is installed: You'll see "MongoDB Server" in the list
- If not installed: Nothing will appear

### Step 2: Check if Service is Running

**Open Services:**
1. Press **Windows Key + R**
2. Type: `services.msc`
3. Press Enter
4. Look for **"MongoDB Server"** in the list

**Status meanings:**
- ✅ **Running** = MongoDB is working!
- ⚠️ **Stopped** = MongoDB is installed but not running (start it)
- ❌ **Not found** = MongoDB is not installed

---

## If MongoDB is NOT Installed

Follow the installation steps in `INSTALL_MONGODB_LOCAL.md`

**Quick install:**
1. Download from: https://www.mongodb.com/try/download/community
2. Run installer
3. Check "Install MongoDB as a Service"
4. Check "Install MongoDB Compass"
5. Click Install

---

## If MongoDB Service is STOPPED

**Start it using Command Prompt (as Administrator):**
```bash
net start MongoDB
```

**OR in Services:**
1. Find "MongoDB Server"
2. Right-click → "Start"

---

## If MongoDB is Running

✅ **You're good to go!** 

Your backend will connect automatically. You don't need to test with `mongosh`.

Just:
1. Make sure you have `.env` file in `backend` folder with:
   ```
   MONGODB_URI=mongodb://localhost:27017/sports-pwa
   ```
2. Start your backend:
   ```bash
   cd backend
   npm start
   ```

You should see: `MongoDB connected successfully` ✅

---

## Why mongosh Command Not Found?

**Possible reasons:**
1. MongoDB not installed yet
2. MongoDB installed but not added to PATH
3. Using Git Bash (PATH might be different)

**Solution:** You don't need `mongosh` to use MongoDB! Just make sure the service is running.

---

## Test Connection Without mongosh

Just start your backend server. If MongoDB is running, it will connect automatically!

```bash
cd backend
npm start
```

**Success message:**
```
MongoDB connected successfully
Server running on port 5000
```

**Error message:**
```
MongoDB connection error: ...
```

If you get an error, MongoDB is not running or not installed.

