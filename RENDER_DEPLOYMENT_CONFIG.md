# 🚀 Render.com Deployment Configuration

## 📋 Render Web Service Settings

### Build Command:
```
pip install -r requirements.txt
```

### Start Command:
```
uvicorn main:app --host 0.0.0.0 --port $PORT
```

---

## 🎯 Step-by-Step Configuration

### Step 1: Build Command Field

**Current (Wrong):** `$ npm install`

**Change to:**
```
pip install -r requirements.txt
```

**Explanation:** Python dependencies install করবে requirements.txt file থেকে।

---

### Step 2: Start Command Field

**Current (Wrong):** `$ yarn start`

**Change to:**
```
uvicorn main:app --host 0.0.0.0 --port $PORT
```

**Explanation:** 
- `uvicorn` = FastAPI server
- `main:app` = main.py file এর app object
- `--host 0.0.0.0` = সব network interfaces এ listen করবে
- `--port $PORT` = Render এর environment variable use করবে

---

## ✅ Complete Configuration

### Region:
- **Singapore (Southeast Asia)** - OK (বা আপনার কাছে closest)

### Root Directory:
- **Leave Empty** (optional)

### Build Command:
```
pip install -r requirements.txt
```

### Start Command:
```
uvicorn main:app --host 0.0.0.0 --port $PORT
```

### Instance Type:
- **Free** ($0/month) - Select করুন (testing এর জন্য)
- অথবা **Starter** ($7/month) - Production এর জন্য

---

## 📝 Important Notes

1. **Build Command** এ `$` sign থাকবে না (Render automatically add করে)
2. **Start Command** এ `$PORT` variable use করুন (Render automatically set করে)
3. **Instance Type** Free select করুন প্রথমে (test করার জন্য)

---

## 🔧 Alternative Start Commands (যদি কাজ না করে)

### Option 1:
```
python -m uvicorn main:app --host 0.0.0.0 --port $PORT
```

### Option 2:
```
python main.py
```
(যদি main.py এ port configuration থাকে)

---

## ✅ After Configuration

1. **"Create Web Service"** button click করুন
2. Render automatically:
   - GitHub repository detect করবে
   - Dependencies install করবে
   - Server start করবে
3. **2-3 minutes** wait করুন
4. **URL** পাবেন: `https://your-app.onrender.com`

---

## 🆘 Troubleshooting

### Error: "uvicorn not found"
- **Solution:** Build command check করুন - `pip install -r requirements.txt` আছে কিনা

### Error: "Module not found"
- **Solution:** requirements.txt এ সব packages আছে কিনা check করুন

### Error: "Port already in use"
- **Solution:** Start command এ `--port $PORT` use করুন (not fixed port)

---

## 📋 Checklist

- [ ] Build Command: `pip install -r requirements.txt`
- [ ] Start Command: `uvicorn main:app --host 0.0.0.0 --port $PORT`
- [ ] Instance Type: Free selected
- [ ] GitHub repository connected
- [ ] Create Web Service clicked

---

**এই commands দিয়ে configure করুন এবং deploy করুন! 🚀**

