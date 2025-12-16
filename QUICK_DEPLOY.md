# ⚡ Quick Deployment Guide

## 🎯 Recommended: Railway + Netlify (5 Minutes)

### 📦 Backend (Railway.app)

**Step 1: GitHub Setup**
```bash
git init
git add .
git commit -m "Initial commit"
# Create repo on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/srver.git
git push -u origin main
```

**Step 2: Railway Deployment**
1. Go to: https://railway.app
2. Login with GitHub
3. New Project → Deploy from GitHub
4. Select your repo
5. Wait 2-3 minutes
6. Settings → Generate Domain
7. Copy URL: `https://your-app.railway.app`

### 🌐 Frontend (Netlify)

**Step 1: Update API URL**
- Open `admin_panel.html`
- Find: `const API_BASE = window.location.origin;`
- Replace with: `const API_BASE = "https://your-app.railway.app";`

**Step 2: Deploy**
1. Go to: https://netlify.com
2. Sign up (free)
3. Add new site → Deploy manually
4. Drag `admin_panel.html`
5. Get URL: `https://your-app.netlify.app`

## ✅ Done!

- **Backend**: `https://your-app.railway.app`
- **Admin Panel**: `https://your-app.netlify.app`

## 📁 Files Structure

### Backend (Railway):
```
srver/
├── main.py           ← Server code
├── requirements.txt  ← Dependencies
├── Procfile         ← Process file
└── .gitignore       ← Git ignore
```

### Frontend (Netlify):
```
admin_panel.html     ← Single file (drag & drop)
```

## 🔧 Important URLs

After deployment, update these files:

1. **admin_panel.html** (line ~492):
   ```javascript
   const API_BASE = "https://your-railway-url.railway.app";
   ```

2. **main_script.js** (line ~6):
   ```javascript
   const API_BASE_URL = "https://your-railway-url.railway.app";
   ```

## 🆓 Free Tier Limits

- **Railway**: $5 credit/month (free)
- **Netlify**: 100GB bandwidth/month (free)
- Both are sufficient for small to medium projects

## 🚨 Common Issues

**Problem**: API not working
- **Solution**: Check CORS in `main.py`, verify Railway URL

**Problem**: Admin panel can't connect
- **Solution**: Update API_BASE URL in admin_panel.html

**Problem**: Database not saving
- **Solution**: SQLite file persists on Railway, check logs

## 📞 Need Help?

Check detailed guides:
- `HOSTING_GUIDE.md` - Complete hosting options
- `DEPLOY_RAILWAY.md` - Railway step-by-step
- `DEPLOY_NETLIFY.md` - Netlify step-by-step

