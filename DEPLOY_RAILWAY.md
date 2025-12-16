# 🚀 Railway.app Deployment Guide (Step by Step)

## Quick Start - 5 Minutes

### Step 1: Prepare Your Code

1. **Create Procfile** (already created ✅)
2. **Update main.py** (already updated ✅)
3. **Check requirements.txt** (already exists ✅)

### Step 2: Create GitHub Repository

```bash
# In your project folder
git init
git add .
git commit -m "Initial commit - License Management System"

# Create repository on GitHub first, then:
git remote add origin https://github.com/YOUR_USERNAME/srver.git
git branch -M main
git push -u origin main
```

### Step 3: Deploy on Railway

1. **Go to Railway.app:**
   - Visit: https://railway.app
   - Click "Login with GitHub"
   - Authorize Railway

2. **Create New Project:**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your `srver` repository
   - Click "Deploy Now"

3. **Wait for Deployment:**
   - Railway automatically:
     - Detects Python project
     - Installs dependencies
     - Starts server
   - Wait 2-3 minutes

4. **Get Your URL:**
   - Click on your project
   - Go to "Settings" tab
   - Scroll to "Domains"
   - Click "Generate Domain"
   - Copy your URL: `https://your-app.railway.app`

### Step 4: Update Admin Panel

1. **Open `admin_panel.html`**
2. **Find this line (around line 492):**
   ```javascript
   const API_BASE = window.location.origin;
   ```
3. **Replace with:**
   ```javascript
   const API_BASE = "https://your-app.railway.app";
   ```
   (Replace `your-app.railway.app` with your actual Railway URL)

### Step 5: Deploy Admin Panel to Netlify

1. **Go to Netlify:**
   - Visit: https://netlify.com
   - Sign up (free)

2. **Deploy:**
   - Click "Add new site"
   - Select "Deploy manually"
   - Drag and drop `admin_panel.html` file
   - Wait for deployment

3. **Get Your URL:**
   - Your admin panel URL: `https://random-name-123.netlify.app`

### Step 6: Test Everything

1. **Open Admin Panel:**
   - Visit your Netlify URL
   - Should load without errors

2. **Test License Creation:**
   - Create a test license
   - Check if it saves

3. **Check API:**
   - Visit: `https://your-app.railway.app/api/stats`
   - Should return JSON data

## ✅ Done!

Your system is now live:
- **Backend API**: `https://your-app.railway.app`
- **Admin Panel**: `https://your-app.netlify.app`

## 🔧 Troubleshooting

### If deployment fails:
1. Check Railway logs (View Logs button)
2. Verify `Procfile` has correct format
3. Check `requirements.txt` has all packages

### If API doesn't work:
1. Check CORS settings in `main.py`
2. Verify Railway URL is correct
3. Check browser console for errors

### If database issues:
1. SQLite file is created automatically
2. Check file permissions
3. Restart deployment if needed

## 📝 Notes

- Railway free tier: $5 credit/month
- Auto-sleeps after inactivity (wakes on request)
- Database persists between deployments
- Custom domain available (paid)

