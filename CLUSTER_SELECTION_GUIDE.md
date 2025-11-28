# MongoDB Atlas - Cluster Selection Guide

## Which Cluster to Choose?

When you first sign up to MongoDB Atlas, you'll see cluster options. Here's what to choose:

### ✅ RECOMMENDED: M0 Sandbox (FREE)

**What to select:**
- **Cluster Tier:** M0 Sandbox (FREE)
- **Cloud Provider:** AWS (or any - doesn't matter for free tier)
- **Region:** Choose the region closest to you
  - Examples: 
    - `N. Virginia (us-east-1)` - if you're in USA
    - `Europe (eu-west-1)` - if you're in Europe
    - `Asia Pacific (ap-southeast-1)` - if you're in Asia
- **Cluster Name:** Leave default (e.g., "Cluster0") or name it "SportsPWA"

### Step-by-Step Visual Guide:

1. **After signing up, you'll see:**
   ```
   Deploy a cloud database
   ┌─────────────────────────────────┐
   │ Choose a cluster type            │
   │                                  │
   │ ○ M0 Sandbox (FREE)  ← SELECT THIS
   │ ○ M10 (Dedicated)    (Paid)
   │ ○ M20 (Dedicated)   (Paid)
   │                                  │
   └─────────────────────────────────┘
   ```

2. **Click "M0 Sandbox"** (it's the FREE option)

3. **Select Cloud Provider:**
   - Choose **AWS** (or any provider - all work the same for free tier)

4. **Select Region:**
   - Choose the region closest to your location
   - For example:
     - USA → `N. Virginia (us-east-1)`
     - Europe → `Ireland (eu-west-1)`
     - Asia → `Singapore (ap-southeast-1)`
   - **Don't worry too much** - any region works fine for development

5. **Cluster Name:**
   - Leave as default: `Cluster0`
   - Or rename to: `SportsPWA` (optional)

6. **Click "Create" button**

### That's it! 

The cluster will take 1-3 minutes to create. You'll see a progress indicator.

---

## What if I see different options?

### If you see "Shared" vs "Dedicated":
- Choose **"Shared"** (this is the free tier)
- M0 Sandbox is under "Shared"

### If you see "Serverless":
- You can use Serverless too (also free)
- But M0 Sandbox is more common and easier

### If you see pricing:
- Look for the **FREE** option
- It's usually labeled as "M0" or "Free Tier" or "Sandbox"

---

## After Cluster is Created:

1. You'll see your cluster in the dashboard
2. Click **"Connect"** button on your cluster
3. Follow the connection setup steps

---

## Summary:

**Just choose:**
- ✅ **M0 Sandbox** (FREE)
- ✅ Any cloud provider (AWS recommended)
- ✅ Region closest to you
- ✅ Default cluster name is fine

**Don't choose:**
- ❌ Any paid options (M10, M20, etc.)
- ❌ Don't worry about advanced settings

The free M0 Sandbox is perfect for development and testing!

