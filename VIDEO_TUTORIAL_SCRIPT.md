# 🎥 Video Tutorial Script - Hosting Guide

## 📹 Video Title: "How to Host Python FastAPI Server & Admin Panel for FREE | Railway + Netlify"

---

## 🎬 Video Structure (15-20 minutes)

### Part 1: Introduction (1 minute)
**Script:**
"আজ আমি আপনাদের দেখাব কিভাবে আপনি আপনার Python FastAPI server এবং Admin Panel কে সম্পূর্ণ ফ্রিতে host করতে পারবেন। আমরা Railway.app ব্যবহার করব backend এর জন্য এবং Netlify ব্যবহার করব frontend এর জন্য। চলুন শুরু করি!"

---

### Part 2: Prerequisites (1 minute)
**Script:**
"আমাদের যা যা লাগবে:
1. GitHub account (free)
2. Railway.app account (free)
3. Netlify account (free)
4. আপনার project code

সবগুলোই সম্পূর্ণ ফ্রি। চলুন একে একে setup করি।"

---

### Part 3: GitHub Setup (3 minutes)

#### Step 1: Create Repository
**Script:**
"প্রথমে GitHub এ যান এবং নতুন repository তৈরি করুন। Repository name দিন 'license-server' বা আপনার পছন্দ মতো।"

**Actions to Show:**
1. GitHub.com → Sign in
2. New repository button click
3. Repository name: `license-server`
4. Public select করুন
5. Create repository

#### Step 2: Upload Files
**Script:**
"এখন আপনার project files upload করুন। আমরা Git commands ব্যবহার করব।"

**Commands to Show:**
```bash
# Terminal এ এই commands run করুন
cd C:\Users\siak8\Desktop\𝙳𝙴𝚅𝙴𝙻𝙾𝙿𝙴𝚁 𝙽𝙸𝙻𝙾𝚈\srver

git init
git add .
git commit -m "Initial commit - License Management System"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/license-server.git
git push -u origin main
```

**Script:**
"আপনার GitHub username দিয়ে URL replace করুন। সব files upload হয়ে যাবে।"

---

### Part 4: Railway Backend Setup (5 minutes)

#### Step 1: Create Railway Account
**Script:**
"এখন Railway.app এ যান। এটি backend hosting এর জন্য best option।"

**Actions to Show:**
1. Railway.app → Visit
2. "Login with GitHub" click
3. Authorize Railway
4. Dashboard open হবে

#### Step 2: Deploy Project
**Script:**
"এখন নতুন project তৈরি করি।"

**Actions to Show:**
1. "New Project" button click
2. "Deploy from GitHub repo" select
3. আপনার repository select করুন
4. "Deploy Now" click

**Script:**
"Railway automatically detect করবে এটি একটি Python project। Dependencies install হবে এবং server start হবে। 2-3 মিনিট wait করুন।"

#### Step 3: Get Your URL
**Script:**
"Deployment complete হলে, Settings tab এ যান এবং Domains section এ 'Generate Domain' click করুন।"

**Actions to Show:**
1. Project → Settings tab
2. Domains section scroll down
3. "Generate Domain" button click
4. URL copy করুন: `https://your-app.railway.app`

**Script:**
"এই URL টা save করে রাখুন, আমাদের frontend এ লাগবে।"

---

### Part 5: Update Admin Panel (2 minutes)

#### Step 1: Update API URL
**Script:**
"এখন admin_panel.html file open করুন এবং API URL update করুন।"

**File to Edit:** `admin_panel.html`

**Find this line (around line 485):**
```javascript
const API_BASE = window.location.hostname === 'localhost' 
    ? 'http://localhost:8000'
    : window.location.origin;
```

**Replace with:**
```javascript
const API_BASE = "https://your-app.railway.app";
```

**Script:**
"আপনার Railway URL দিয়ে replace করুন। Save করুন।"

#### Step 2: Update Login Page
**Script:**
"login.html file এও same URL update করুন যদি থাকে।"

---

### Part 6: Netlify Frontend Setup (4 minutes)

#### Step 1: Create Netlify Account
**Script:**
"এখন Netlify.com এ যান frontend hosting এর জন্য।"

**Actions to Show:**
1. Netlify.com → Visit
2. Sign up (free)
3. Email বা GitHub দিয়ে sign up

#### Step 2: Deploy Admin Panel
**Script:**
"এখন admin panel deploy করি।"

**Method 1: Drag & Drop (Easiest)**
**Actions to Show:**
1. "Add new site" → "Deploy manually"
2. `admin_panel.html` file drag & drop
3. Wait 10 seconds
4. Site deployed!

**Method 2: GitHub (Recommended)**
**Actions to Show:**
1. Create new folder: `admin-panel`
2. Copy `admin_panel.html` to folder
3. Rename to `index.html` (optional)
4. GitHub এ upload করুন
5. Netlify → "Add new site" → "Import from GitHub"
6. Repository select করুন
7. Deploy

**Script:**
"Deployment complete! আপনার admin panel URL: `https://random-name-123.netlify.app`"

---

### Part 7: Test Everything (2 minutes)

#### Step 1: Test Login
**Script:**
"এখন test করি সব কিছু কাজ করছে কিনা।"

**Actions to Show:**
1. Netlify URL open করুন
2. Login page দেখাবে
3. Password: `x90` দিন
4. Login করুন
5. Admin panel open হবে

#### Step 2: Test API
**Script:**
"এখন API test করি।"

**Actions to Show:**
1. Browser এ: `https://your-app.railway.app/api/stats`
2. JSON data দেখাবে
3. Admin panel এ license create করুন
4. Table এ দেখাবে

**Script:**
"Perfect! সব কিছু কাজ করছে।"

---

### Part 8: Update main_script.js (1 minute)

**Script:**
"আপনার client script এও API URL update করতে হবে।"

**File:** `main_script.js`

**Find:**
```javascript
const API_BASE_URL = "http://localhost:8000";
```

**Replace with:**
```javascript
const API_BASE_URL = "https://your-app.railway.app";
```

---

### Part 9: Summary (1 minute)

**Script:**
"তো আমরা যা করেছি:
1. ✅ GitHub এ code upload করেছি
2. ✅ Railway এ backend deploy করেছি
3. ✅ Netlify এ frontend deploy করেছি
4. ✅ API URLs update করেছি
5. ✅ সব কিছু test করেছি

এখন আপনার system সম্পূর্ণ live! যেকোনো জায়গা থেকে access করতে পারবেন।

**Important URLs:**
- Backend: `https://your-app.railway.app`
- Admin Panel: `https://your-app.netlify.app`
- Login Password: `x90`

আপনাদের জন্য best of luck! যদি কোনো সমস্যা হয় comment করুন।"

---

## 📝 Key Points to Emphasize

1. **All Free**: Railway ($5 credit/month free), Netlify (100GB free)
2. **Easy Setup**: Just drag & drop or connect GitHub
3. **Auto Deploy**: GitHub push করলে automatically deploy হবে
4. **Professional**: Production-ready hosting

---

## 🎯 Video Tags

```
#Python #FastAPI #WebDevelopment #FreeHosting #Railway #Netlify #Tutorial #Bangla #Programming
```

---

## 📚 Reference Links to Mention

1. **Railway Documentation**: https://docs.railway.app
2. **Netlify Documentation**: https://docs.netlify.com
3. **GitHub**: https://github.com

---

## ⚠️ Common Issues to Address

1. **CORS Error**: Backend এ CORS settings check করুন
2. **API Not Working**: Railway URL verify করুন
3. **Login Not Working**: localStorage check করুন browser console এ
4. **Database Issues**: SQLite file persist হবে Railway এ

---

## 🎬 Video Editing Tips

1. Screen recording software: OBS Studio (free)
2. Add text overlays for important steps
3. Zoom in on important parts
4. Add background music (optional)
5. Add transitions between sections

---

## 📊 Video Statistics Target

- **Length**: 15-20 minutes
- **Views Target**: 1000+ in first month
- **Engagement**: Ask viewers to like, subscribe, comment

---

## ✅ Checklist for Video

- [ ] GitHub setup shown
- [ ] Railway deployment shown
- [ ] Netlify deployment shown
- [ ] API URL update shown
- [ ] Testing shown
- [ ] Common issues addressed
- [ ] Links in description
- [ ] Clear audio
- [ ] Good video quality

---

**Good luck with your video! 🎥🚀**

