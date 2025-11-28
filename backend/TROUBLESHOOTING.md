# MongoDB Connection Troubleshooting

## Error: "Operation `users.findOne()` buffering timed out after 10000ms"

This error means MongoDB is not accessible. Here are solutions:

### Solution 1: Check if MongoDB is Running

**Windows:**
```bash
# Check if MongoDB service is running
net start | findstr MongoDB

# If not running, start it:
net start MongoDB
```

**Or check MongoDB Compass/Service:**
- Open Services (services.msc)
- Look for "MongoDB" service
- Start it if it's stopped

**Mac/Linux:**
```bash
# Check if MongoDB is running
sudo systemctl status mongod

# Start MongoDB if not running
sudo systemctl start mongod
```

### Solution 2: Install MongoDB Locally

If MongoDB is not installed:

1. **Download MongoDB Community Server:**
   - Windows: https://www.mongodb.com/try/download/community
   - Mac: `brew install mongodb-community`
   - Linux: Follow official installation guide

2. **Start MongoDB:**
   - Windows: MongoDB should start as a service automatically
   - Mac/Linux: `mongod --dbpath ~/data/db` (create directory first)

### Solution 3: Use MongoDB Atlas (Cloud - Recommended)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a new cluster (free tier available)
4. Get your connection string
5. Update `.env` file:
   ```env
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/sports-pwa?retryWrites=true&w=majority
   ```

### Solution 4: Update Connection String

Check your `backend/.env` file:

```env
# Local MongoDB (default)
MONGODB_URI=mongodb://localhost:27017/sports-pwa

# Or with authentication
MONGODB_URI=mongodb://username:password@localhost:27017/sports-pwa

# MongoDB Atlas (cloud)
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/sports-pwa
```

### Solution 5: Test MongoDB Connection

Test if MongoDB is accessible:

```bash
# Using MongoDB shell
mongosh

# Or test connection
mongosh "mongodb://localhost:27017/sports-pwa"
```

### Solution 6: Check Firewall/Port

Make sure port 27017 is not blocked:
- Windows Firewall
- Antivirus software
- Network settings

### Quick Fix: Use MongoDB Atlas (Easiest)

1. Sign up at https://www.mongodb.com/cloud/atlas (free)
2. Create a cluster
3. Get connection string
4. Update `.env` with the connection string
5. Restart your backend server

### Verify Connection

After fixing, check backend console for:
```
MongoDB connected successfully
```

If you see connection errors, MongoDB is not accessible.

