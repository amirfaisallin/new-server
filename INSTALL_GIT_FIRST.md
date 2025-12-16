# ⚠️ Git Installation Required

## Git Install করতে হবে আগে

আপনার system এ Git installed নেই। Code push করার জন্য Git install করতে হবে।

---

## 🚀 Quick Installation

### Step 1: Download Git
- **Link:** https://git-scm.com/download/win
- Download করুন Windows installer

### Step 2: Install Git
1. Downloaded file run করুন
2. **Next** click করুন (default settings)
3. Installation complete হলে **Finish** click করুন

### Step 3: Restart Terminal
- PowerShell/Terminal close করুন
- নতুন terminal open করুন

### Step 4: Verify Installation
```powershell
git --version
```
এটা `git version 2.x.x` দেখাবে যদি properly installed হয়।

---

## ✅ Git Install করার পর

`GIT_COMMANDS.txt` file এ commands আছে। সেগুলো copy করে terminal এ run করুন।

অথবা `push_to_github.bat` file double-click করুন।

---

## 🔄 Alternative: GitHub Desktop

যদি Git install করতে না চান, GitHub Desktop ব্যবহার করুন:

1. **Download:** https://desktop.github.com
2. **Install** করুন
3. **Login** করুন GitHub account দিয়ে
4. **File** → **Add Local Repository**
5. আপনার project folder select করুন
6. **Commit & Push** করুন

---

## 📝 Commands (Git Install করার পর)

```powershell
cd "C:\Users\siak8\Desktop\𝙳𝙴𝚅𝙴𝙻𝙾𝙿𝙴𝚁 𝙽𝙸𝙻𝙾𝚈\srver"
git init
git add .
git commit -m "License Management System"
git remote add origin https://github.com/siamzsa/45wy45saver.git
git branch -M main
git push -u origin main
```

---

**Git install করুন, তারপর commands run করুন! 🚀**

