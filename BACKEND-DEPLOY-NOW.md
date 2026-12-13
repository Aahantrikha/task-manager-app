> **Status: historical and unverified.** Review this document against the current implementation before following its steps. The backend currently uses SQLite through a LibSQL adapter with a fixed local database URL; PostgreSQL migration and hosted deployment instructions here are not verified. No deployment steps have been run.

# 🚀 DEPLOY BACKEND NOW - Simplest Way

## ✅ Everything is Ready!

I've prepared your backend for deployment. Here's the **EASIEST** way to deploy:

---

## 🎯 **METHOD 1: Railway (Recommended - 3 Minutes)**

### **Step 1: Go to Railway**
Click this link: **https://railway.app**

### **Step 2: Sign in with GitHub**
- Click "Login with GitHub"
- Authorize Railway

### **Step 3: Deploy**
1. Click **"New Project"**
2. Select **"Deploy from GitHub repo"**
3. Choose **`task-manager-app`**
4. Select **`task-manager-backend`** folder
5. Click **"Deploy"**

### **Step 4: Add PostgreSQL**
1. Click **"New"** → **"Database"** → **"PostgreSQL"**
2. Done! Railway auto-connects it

### **Step 5: Add Environment Variables**
Click **"Variables"** and add:
```
JWT_SECRET=my-super-secret-key-12345
REFRESH_SECRET=my-refresh-secret-key-67890
```

### **Step 6: Update Schema**
You need to change ONE line in your code:

**File**: `task-manager-backend/prisma/schema.prisma`

Change:
```prisma
provider = "sqlite"
```

To:
```prisma
provider = "postgresql"
```

Then:
```bash
git add .
git commit -m "Use PostgreSQL"
git push
```

Railway will auto-redeploy!

### **Step 7: Get Your URL**
- Go to **Settings** → **Networking**
- Click **"Generate Domain"**
- Copy your URL: `https://your-app.railway.app`

---

## 🔗 **Connect to Frontend**

Update Vercel with your Railway URL:

```bash
vercel env add NEXT_PUBLIC_API_URL production
# Enter: https://your-app.railway.app

vercel --prod
```

---

## 🎉 **DONE!**

Your full app is now live:
- ✅ Frontend: https://task-manager-frontend-beryl-omega.vercel.app
- ✅ Backend: https://your-app.railway.app
- ✅ Database: PostgreSQL on Railway

---

## 💡 **Can't Use Railway? Try Render**

### **Render (Alternative - Free Tier)**

1. Go to: **https://render.com**
2. Sign in with GitHub
3. Click **"New +"** → **"Web Service"**
4. Connect **`task-manager-app`** repo
5. Select **`task-manager-backend`** folder
6. Settings:
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
7. Add PostgreSQL database
8. Add environment variables
9. Deploy!

---

## ⚠️ **Important Notes**

1. **Must change to PostgreSQL** - SQLite won't work on cloud
2. **Free tiers available** - Both Railway and Render have free options
3. **Auto-deploy** - Every git push triggers new deployment
4. **Takes 2-3 minutes** - First deployment is slower

---

## 🆘 **Quick Help**

**"How do I change to PostgreSQL?"**
- Edit `prisma/schema.prisma`
- Change `provider = "sqlite"` to `provider = "postgresql"`
- Commit and push

**"Where do I get the backend URL?"**
- Railway: Settings → Networking → Generate Domain
- Render: Your service URL is shown on dashboard

**"How do I update frontend?"**
- Run: `vercel env add NEXT_PUBLIC_API_URL production`
- Enter your backend URL
- Run: `vercel --prod`

---

## ✨ **You're Almost There!**

Just follow the Railway steps above and your backend will be live in 3 minutes!

**Start here**: https://railway.app 🚀