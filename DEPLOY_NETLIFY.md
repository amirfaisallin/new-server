# 🌐 Netlify Deployment Guide - Admin Panel

## Quick Deploy (2 Minutes)

### Method 1: Drag & Drop (Easiest)

1. **Prepare file:**
   - Make sure `admin_panel.html` has correct API URL
   - Rename to `index.html` (optional, but recommended)

2. **Go to Netlify:**
   - Visit: https://app.netlify.com
   - Sign up / Login (free)

3. **Deploy:**
   - Click "Add new site"
   - Select "Deploy manually"
   - Drag `admin_panel.html` (or `index.html`) to the box
   - Wait 10 seconds

4. **Get URL:**
   - Your site URL: `https://random-name-123.netlify.app`
   - Click on URL to open

### Method 2: GitHub Integration

1. **Create GitHub repo:**
   ```bash
   mkdir admin-panel
   cd admin-panel
   cp ../admin_panel.html index.html
   git init
   git add .
   git commit -m "Admin panel"
   git remote add origin https://github.com/YOUR_USERNAME/admin-panel.git
   git push -u origin main
   ```

2. **Connect to Netlify:**
   - Netlify → "Add new site" → "Import an existing project"
   - Select GitHub
   - Choose your repository
   - Deploy

3. **Auto-deploy:**
   - Every time you push to GitHub, Netlify auto-deploys

### Method 3: Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod
```

## 🔧 Configuration

### Update API URL

Before deploying, update `admin_panel.html`:

```javascript
// Find this line:
const API_BASE = window.location.origin;

// Replace with your Railway URL:
const API_BASE = "https://your-app.railway.app";
```

### Custom Domain (Optional)

1. Netlify → Site settings → Domain management
2. Add custom domain
3. Follow DNS instructions

## ✅ Done!

Your admin panel is live at: `https://your-site.netlify.app`

## 📝 Notes

- Free tier: 100GB bandwidth/month
- Unlimited sites
- HTTPS automatically enabled
- Fast CDN worldwide

