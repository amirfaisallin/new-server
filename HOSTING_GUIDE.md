# 🚀 Free Hosting Guide - License Management System

## 📋 Overview

আপনার License Management System দুইটি part এ বিভক্ত:
1. **Backend Server** (Python FastAPI) - API server
2. **Admin Panel** (HTML/CSS/JS) - Frontend

## 🎯 Best Free Hosting Options

### Option 1: Railway.app (Recommended) ⭐
- **Backend**: Railway.app (Free tier: $5 credit/month)
- **Frontend**: Netlify (Free)
- **Database**: SQLite (included) বা Railway PostgreSQL

### Option 2: Render.com
- **Backend**: Render.com (Free tier available)
- **Frontend**: Netlify/Vercel (Free)
- **Database**: Render PostgreSQL (Free tier)

### Option 3: PythonAnywhere
- **Backend**: PythonAnywhere (Free tier)
- **Frontend**: GitHub Pages (Free)
- **Database**: SQLite (included)

---

## 🚀 Method 1: Railway.app (Recommended)

### Step 1: Backend Server Setup (Railway)

#### 1.1 Prepare Files

আপনার project folder structure:
```
srver/
├── main.py
├── admin_panel.html
├── requirements.txt
├── Procfile (create this)
├── .env (optional)
└── README.md
```

#### 1.2 Create Procfile

`Procfile` file তৈরি করুন (no extension):

```
web: uvicorn main:app --host 0.0.0.0 --port $PORT
```

#### 1.3 Update main.py

`main.py` file এর শেষে এই line টা update করুন:

```python
if __name__ == "__main__":
    import uvicorn
    port = int(os.environ.get("PORT", 8000))
    uvicorn.run(app, host="0.0.0.0", port=port)
```

#### 1.4 Railway Deployment

1. **Railway.app এ account তৈরি করুন:**
   - https://railway.app
   - GitHub account দিয়ে sign up করুন

2. **New Project তৈরি করুন:**
   - "New Project" click করুন
   - "Deploy from GitHub repo" select করুন
   - আপনার repository select করুন

3. **Environment Variables (Optional):**
   - Settings → Variables
   - `PORT` automatically set হবে

4. **Deploy:**
   - Railway automatically detect করবে Python project
   - Dependencies install হবে
   - Server start হবে

5. **Get Your URL:**
   - Settings → Domains
   - আপনার URL পাবেন: `https://your-project.railway.app`

---

### Step 2: Admin Panel Setup (Netlify)

#### 2.1 Prepare Admin Panel

Admin panel file update করুন API URL দিয়ে:

`admin_panel.html` file এ JavaScript section এ:

```javascript
// Change this line:
const API_BASE = window.location.origin;

// To your Railway URL:
const API_BASE = "https://your-project.railway.app";
```

#### 2.2 Netlify Deployment

1. **Netlify account তৈরি করুন:**
   - https://netlify.com
   - Sign up করুন

2. **Deploy:**
   - "Add new site" → "Deploy manually"
   - `admin_panel.html` file drag & drop করুন
   - Site deploy হবে

3. **Get Your URL:**
   - আপনার URL: `https://random-name-123.netlify.app`

#### 2.3 Alternative: GitHub Pages

1. GitHub repository তৈরি করুন
2. `admin_panel.html` upload করুন
3. Settings → Pages → Source: main branch
4. URL: `https://your-username.github.io/repo-name/admin_panel.html`

---

## 🚀 Method 2: Render.com

### Step 1: Backend Setup (Render)

1. **Render.com এ account:**
   - https://render.com
   - Sign up করুন

2. **New Web Service:**
   - "New" → "Web Service"
   - GitHub repo connect করুন
   - Settings:
     - **Build Command**: `pip install -r requirements.txt`
     - **Start Command**: `uvicorn main:app --host 0.0.0.0 --port $PORT`
     - **Environment**: Python 3

3. **Deploy:**
   - Render automatically deploy করবে
   - URL: `https://your-app.onrender.com`

### Step 2: Frontend (Same as Method 1)

Netlify বা Vercel use করুন admin panel এর জন্য।

---

## 🚀 Method 3: PythonAnywhere

### Step 1: Backend Setup

1. **PythonAnywhere account:**
   - https://www.pythonanywhere.com
   - Free account তৈরি করুন

2. **Files Upload:**
   - Files tab → Upload files
   - `main.py`, `requirements.txt`, `admin_panel.html` upload করুন

3. **Web App Setup:**
   - Web tab → "Add a new web app"
   - Flask select করুন (FastAPI manually setup করতে হবে)
   - WSGI file edit করুন

4. **WSGI Configuration:**
   ```python
   import sys
   path = '/home/yourusername/srver'
   if path not in sys.path:
       sys.path.append(path)
   
   from main import app
   application = app
   ```

5. **Reload:**
   - Web tab → Reload
   - URL: `https://yourusername.pythonanywhere.com`

---

## 📁 Folder Structure for Hosting

### Backend (Railway/Render):
```
srver/
├── main.py              ← Main server file
├── requirements.txt     ← Dependencies
├── Procfile            ← Process file (Railway)
├── .gitignore          ← Git ignore
└── README.md           ← Documentation
```

### Frontend (Netlify/Vercel):
```
admin_panel/
└── admin_panel.html    ← Single HTML file
```

**OR** separate folder:
```
public/
└── index.html          ← Rename admin_panel.html to index.html
```

---

## 🔧 Configuration Updates

### 1. Update main.py for Production

```python
# Add at the top
import os

# Update CORS (allow your frontend domain)
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "https://your-netlify-app.netlify.app",
        "http://localhost:8000"  # For local development
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Update database path (for persistent storage)
SQLALCHEMY_DATABASE_URL = os.environ.get(
    "DATABASE_URL", 
    "sqlite:///./license_manager.db"
)
```

### 2. Update admin_panel.html

```javascript
// Production API URL
const API_BASE = "https://your-railway-app.railway.app";

// Or use environment detection
const API_BASE = window.location.hostname === 'localhost' 
    ? 'http://localhost:8000'
    : 'https://your-railway-app.railway.app';
```

### 3. Update main_script.js

```javascript
// Update API URL
const API_BASE_URL = "https://your-railway-app.railway.app";
```

---

## 📝 Step-by-Step: Railway + Netlify

### Backend (Railway):

1. **GitHub Repository তৈরি করুন:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/srver.git
   git push -u origin main
   ```

2. **Railway Setup:**
   - Railway.app → New Project
   - GitHub repo select করুন
   - Auto-deploy হবে

3. **Get URL:**
   - Settings → Generate Domain
   - Copy URL: `https://your-app.railway.app`

### Frontend (Netlify):

1. **Create folder:**
   ```bash
   mkdir admin-panel
   cd admin-panel
   cp ../admin_panel.html index.html
   ```

2. **Update API URL in index.html:**
   ```javascript
   const API_BASE = "https://your-app.railway.app";
   ```

3. **Deploy to Netlify:**
   - Netlify → Add site → Deploy manually
   - `index.html` drag & drop
   - Get URL: `https://your-app.netlify.app`

---

## 🔒 Security Considerations

1. **CORS Configuration:**
   - শুধু আপনার frontend domain allow করুন
   - Production এ `allow_origins=["*"]` avoid করুন

2. **Environment Variables:**
   - Sensitive data `.env` file এ রাখুন
   - `.env` file `.gitignore` এ add করুন

3. **Database:**
   - SQLite file-based, persistent storage ensure করুন
   - Railway/Render এ file system persistent থাকে

---

## 🆓 Free Tier Limits

### Railway:
- $5 credit/month (free)
- 500 hours compute time
- Auto-sleep after inactivity

### Render:
- Free tier available
- Auto-sleep after 15 min inactivity
- Slow cold start

### Netlify:
- 100GB bandwidth/month
- Unlimited sites
- Custom domain support

### PythonAnywhere:
- 1 web app (free)
- Limited CPU time
- Always-on option (paid)

---

## 🎯 Recommended Setup

**Best for Production:**
- **Backend**: Railway.app (reliable, fast)
- **Frontend**: Netlify (easy, fast CDN)
- **Database**: SQLite (included) বা Railway PostgreSQL

**Quick Setup:**
1. Backend → Railway (5 minutes)
2. Frontend → Netlify (2 minutes)
3. Update API URLs
4. Done! ✅

---

## 📞 Troubleshooting

### Backend Issues:
- Check logs in Railway/Render dashboard
- Verify `requirements.txt` has all dependencies
- Check `Procfile` format (no spaces)

### Frontend Issues:
- Check browser console for errors
- Verify API URL is correct
- Check CORS settings in backend

### Database Issues:
- SQLite file path check করুন
- File permissions verify করুন
- Database file backup রাখুন

---

## ✅ Quick Checklist

- [ ] Backend code prepared
- [ ] `Procfile` created (Railway)
- [ ] `requirements.txt` updated
- [ ] CORS configured
- [ ] Frontend API URL updated
- [ ] GitHub repository created
- [ ] Railway/Render account created
- [ ] Netlify account created
- [ ] Both deployed
- [ ] URLs tested

---

## 🎉 You're Done!

এখন আপনার system live আছে:
- **Backend**: `https://your-app.railway.app`
- **Frontend**: `https://your-app.netlify.app`

যেকোনো জায়গা থেকে access করতে পারবেন! 🚀

