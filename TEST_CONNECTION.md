# Test MongoDB Connection

## Step 1: Verify MongoDB Service is Running

You saw "MongoDB Server (MongoDB)" which means it's installed. Now check if it's RUNNING:

**In Command Prompt:**
```bash
sc query MongoDB
```

Look for: `STATE : 4 RUNNING`

**OR check in Services:**
1. Press Windows Key + R
2. Type: `services.msc`
3. Find "MongoDB Server"
4. Check if Status says "Running"

---

## Step 2: If Service is Stopped, Start It

**In Command Prompt (as Administrator):**
```bash
net start MongoDB
```

---

## Step 3: Test Connection with Your Backend

1. Make sure you have `backend/.env` file with:
   ```env
   MONGODB_URI=mongodb://localhost:27017/sports-pwa
   ```

2. Go to backend folder:
   ```bash
   cd C:\Users\ADMIN\LABEXAM-ANTINERO\backend
   ```

3. Start your backend:
   ```bash
   npm start
   ```

4. **Look for this message:**
   ```
   MongoDB connected successfully ✅
   Server running on port 5000
   ```

If you see "MongoDB connected successfully", everything is working! 🎉

If you see an error, MongoDB service might not be running.

