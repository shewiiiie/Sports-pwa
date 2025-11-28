# Fix "Port 5000 Already in Use" Error

## Quick Fix: Find and Kill Process Using Port 5000

### Step 1: Find What's Using Port 5000

**In PowerShell (as Administrator):**
```powershell
netstat -ano | findstr :5000
```

You'll see something like:
```
TCP    0.0.0.0:5000    0.0.0.0:0    LISTENING    12345
```

The last number (12345) is the Process ID (PID).

### Step 2: Kill the Process

**Replace 12345 with your actual PID:**
```powershell
taskkill /PID 12345 /F
```

### Step 3: Start Your Backend Again

```powershell
cd C:\Users\ADMIN\LABEXAM-ANTINERO\backend
npm start
```

---

## Alternative: Use a Different Port

If you want to keep the other process running, change your port:

1. Edit `backend/.env` file
2. Change:
   ```env
   PORT=5001
   ```
3. Restart backend:
   ```powershell
   npm start
   ```
4. Update frontend `.env` (if exists):
   ```env
   REACT_APP_API_URL=http://localhost:5001/api
   ```

---

## One-Line Solution (PowerShell)

**Find and kill process on port 5000:**
```powershell
Get-NetTCPConnection -LocalPort 5000 | Select-Object -ExpandProperty OwningProcess | ForEach-Object { Stop-Process -Id $_ -Force }
```

Then start your backend again.

