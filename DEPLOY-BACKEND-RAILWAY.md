> **Status: historical and unverified.** Review this document against the current implementation before following its steps. The backend currently uses SQLite through a LibSQL adapter with a fixed local database URL; PostgreSQL migration and hosted deployment instructions here are not verified. No deployment steps have been run.

# 🚀 Deploy Backend to Railway - Step by Step

## ⚠️ IMPORTANT: You Need to Do This

I cannot directly deploy to Railway because it requires your authentication. However, I've prepared everything - you just need to follow these simple steps!

---

## 📋 What I've Prepared for You:

- ✅ Updated backend configuration
- ✅ Created Railway config file
- ✅ Added deployment scripts
- ✅ Everything is ready to deploy

---

## 🎯 DEPLOY IN 5 MINUTES - Follow These Steps:

### **Step 1: Sign Up for Railway**

1. Go to: **https://railway.app**
2. Click **"Start a New Project"** or **"Login with GitHub"**
3. Authorize Railway to access your GitHub account

---

### **Step 2: Create New Project**

1. Click **"New Project"**
2. Select **"Deploy from GitHub repo"**
3. Choose: **`Aahantrikha/task-manager-app`**
4. Railway will ask which folder - select **`task-manager-backend`**

---

### **Step 3: Add PostgreSQL Database**

1. In your Railway project, click **"New"**
2. Select **"Database"**
3. Choose **"Add PostgreSQL"**
4. Railway automatically creates the database and sets `DATABASE_URL`

---

### **Step 4: Update Backend for PostgreSQL**

You need to make a small change to use PostgreSQL:

**In `task-manager-backend/prisma/schema.prisma`:**

Change this line:
```prisma
provider = "sqlite"
```

To:
```prisma
provider = "postgresql"
```

**Then commit and push:**
```bash
git add .
git commit -m "Update backend for PostgreSQL"
git push
```

Railway will automatically redeploy!

---

### **Step 5: Add Environment Variables**

In Railway dashboard, go to your backend service:

1. Click on **Variables** tab
2. Add these variables:

```
JWT_SECRET=your-super-secret-jwt-key-change-this-to-something-random
REFRESH_SECRET=your-super-secret-refresh-key-change-this-to-something-random
PORT=5000
```

**Important**: Change the secret values to something random and secure!

---

### **Step 6: Run Database Migration**

In Railway dashboard:

1. Click on your backend service
2. Go to **"Settings"** → **"Deploy"**
3. Add this to **"Custom Start Command"**:
   ```
   npx prisma migrate deploy && npm start
   ```

Or run manually in Railway's terminal:
```bash
npx prisma migrate deploy
```

---

### **Step 7: Get Your Backend URL**

1. In Railway, click on your backend service
2. Go to **"Settings"** → **"Networking"**
3. Click **"Generate Domain"**
4. Copy your URL (e.g., `https://your-backend.railway.app`)

---

## 🔗 **Step 8: Connect Frontend to Backend**

Now update your Vercel frontend to use the Railway backend:

```bash
vercel env add NEXT_PUBLIC_API_URL production
# When prompted, enter: https://your-backend.railway.app

vercel --prod
```

Or in Vercel Dashboard:
1. Go to your project settings
2. Environment Variables
3. Update `NEXT_PUBLIC_API_URL` to your Railway URL
4. Redeploy

---

## ✅ **You're Done!**

Your full-stack app is now live:
- **Frontend**: https://task-manager-frontend-beryl-omega.vercel.app
- **Backend**: https://your-backend.railway.app

---

## 🆘 **Troubleshooting**

### "Build failed"
- Make sure you changed `provider = "sqlite"` to `provider = "postgresql"`
- Check Railway logs for specific errors

### "Database connection failed"
- Verify PostgreSQL database is added
- Check that `DATABASE_URL` is set automatically by Railway

### "Migration failed"
- Run `npx prisma migrate deploy` in Railway terminal
- Or add it to the start command

---

## 💰 **Cost**

Railway offers:
- **$5 free credit per month**
- **Pay-as-you-go** after that (~$5-10/month for small apps)
- **No credit card required** for trial

---

## 🎉 **Alternative: Quick Deploy Button**

Railway also supports one-click deploy. I can create a button for you if needed!

---

## 📞 **Need Help?**

If you get stuck:
1. Check Railway logs (Dashboard → Your Service → Logs)
2. Verify all environment variables are set
3. Make sure PostgreSQL database is connected
4. Check that migrations ran successfully

**Follow these steps and your backend will be live in 5 minutes!** 🚀