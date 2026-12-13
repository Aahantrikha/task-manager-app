> **Status: historical and unverified.** Review this document against the current implementation before following its steps. The backend currently uses SQLite through a LibSQL adapter with a fixed local database URL; PostgreSQL migration and hosted deployment instructions here are not verified. No deployment steps have been run.

# 🚀 Push to GitHub and Deploy to Vercel - Step by Step

## 📋 Prerequisites
- GitHub account (create at https://github.com if you don't have one)
- Vercel account (sign up at https://vercel.com with your GitHub account)

---

## STEP 1: Initialize Git Repository

Open your terminal in the project root folder and run:

```bash
git init
git add .
git commit -m "Initial commit - Task Manager Application"
```

---

## STEP 2: Create GitHub Repository

### Option A: Using GitHub Website (Easier)

1. Go to https://github.com/new
2. Repository name: `task-manager-app` (or any name you prefer)
3. Description: `Full-stack Task Manager with Next.js and Node.js`
4. Keep it **Public** or **Private** (your choice)
5. **DO NOT** check "Initialize with README" (we already have files)
6. Click **"Create repository"**

### Option B: Using GitHub CLI (if installed)

```bash
gh repo create task-manager-app --public --source=. --remote=origin
```

---

## STEP 3: Push Code to GitHub

After creating the repository, GitHub will show you commands. Run these:

```bash
git remote add origin https://github.com/YOUR_USERNAME/task-manager-app.git
git branch -M main
git push -u origin main
```

**Replace `YOUR_USERNAME` with your actual GitHub username!**

---

## STEP 4: Deploy Frontend to Vercel

### Method 1: Using Vercel Dashboard (Recommended - Easiest)

1. **Go to Vercel**: https://vercel.com/new

2. **Import Git Repository**:
   - Click "Import Git Repository"
   - Select your `task-manager-app` repository
   - Click "Import"

3. **Configure Project**:
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: Click "Edit" → Select `task-manager-frontend`
   - **Build Command**: `npm run build` (default)
   - **Output Directory**: `.next` (default)
   - **Install Command**: `npm install` (default)

4. **Add Environment Variable**:
   - Click "Environment Variables"
   - Add variable:
     - **Name**: `NEXT_PUBLIC_API_URL`
     - **Value**: `http://localhost:5000` (temporary - update later with backend URL)
   - Click "Add"

5. **Deploy**:
   - Click "Deploy"
   - Wait 2-3 minutes for build to complete
   - You'll get a URL like: `https://task-manager-app-xxxxx.vercel.app`

### Method 2: Using Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Navigate to frontend
cd task-manager-frontend

# Login to Vercel
vercel login

# Deploy
vercel

# Follow prompts:
# - Set up and deploy? → Y
# - Which scope? → [Your account]
# - Link to existing project? → N
# - Project name? → task-manager-frontend
# - Directory? → ./ (press Enter)
# - Override settings? → N

# Deploy to production
vercel --prod
```

---

## STEP 5: Your Frontend is Live! 🎉

Your frontend is now deployed at: `https://your-app.vercel.app`

**Note**: The app won't fully work yet because the backend is still running locally.

---

## STEP 6: Deploy Backend (Optional - For Full Functionality)

### Quick Backend Deploy to Railway:

1. **Sign up**: https://railway.app (use GitHub to sign in)

2. **Create New Project**:
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose your `task-manager-app` repository
   - Select `task-manager-backend` folder

3. **Add PostgreSQL Database**:
   - Click "New" → "Database" → "Add PostgreSQL"
   - Railway automatically sets `DATABASE_URL`

4. **Add Environment Variables**:
   - Go to Variables tab
   - Add:
     ```
     JWT_SECRET=your-super-secret-jwt-key-12345
     REFRESH_SECRET=your-super-secret-refresh-key-67890
     PORT=5000
     ```

5. **Update Backend Code** (Important!):
   You need to update the backend to use PostgreSQL instead of SQLite.
   See `DEPLOYMENT.md` for detailed instructions.

6. **Deploy**:
   - Railway will automatically deploy
   - You'll get a URL like: `https://your-backend.railway.app`

---

## STEP 7: Connect Frontend to Backend

1. **Go to Vercel Dashboard**: https://vercel.com/dashboard

2. **Select your project** → Settings → Environment Variables

3. **Update `NEXT_PUBLIC_API_URL`**:
   - Delete the old value
   - Add new value: `https://your-backend.railway.app`
   - Save

4. **Redeploy**:
   - Go to Deployments tab
   - Click "..." on latest deployment
   - Click "Redeploy"

---

## ✅ DONE! Your App is Fully Deployed!

### Your Live URLs:
- **Frontend**: `https://your-app.vercel.app`
- **Backend**: `https://your-backend.railway.app` (if deployed)

### Test Your App:
1. Open your Vercel URL
2. Register a new account
3. Login
4. Create and manage tasks
5. Share with friends! 🎉

---

## 🔧 Useful Commands

### Update Your Deployment:
```bash
# Make changes to your code
git add .
git commit -m "Your update message"
git push

# Vercel automatically redeploys on push!
```

### View Deployment Logs:
- Vercel: Dashboard → Your Project → Deployments → Click deployment → View Logs
- Railway: Dashboard → Your Project → Deployments → View Logs

### Rollback if Needed:
- Vercel: Deployments → Previous deployment → Promote to Production
- Railway: Deployments → Previous deployment → Redeploy

---

## 🆘 Troubleshooting

### "Git push failed"
```bash
git pull origin main --rebase
git push origin main
```

### "Vercel build failed"
- Check build logs in Vercel dashboard
- Ensure `task-manager-frontend` is selected as root directory
- Verify all dependencies are in package.json

### "Can't connect to backend"
- Check `NEXT_PUBLIC_API_URL` is set correctly in Vercel
- Verify backend is deployed and running
- Check browser console for errors

### "Need to update code"
```bash
git add .
git commit -m "Update description"
git push
# Vercel auto-deploys!
```

---

## 📞 Quick Links

- **Your GitHub Repo**: https://github.com/YOUR_USERNAME/task-manager-app
- **Vercel Dashboard**: https://vercel.com/dashboard
- **Railway Dashboard**: https://railway.app/dashboard
- **Vercel Docs**: https://vercel.com/docs
- **Railway Docs**: https://docs.railway.app

---

## 🎉 Congratulations!

You've successfully:
- ✅ Pushed your code to GitHub
- ✅ Deployed frontend to Vercel
- ✅ Made your app accessible worldwide
- ✅ Set up automatic deployments

**Your Task Manager app is now live on the internet!** 🚀

Share your Vercel URL with anyone and they can use your app!

---

## 💡 Pro Tips

1. **Custom Domain**: Add your own domain in Vercel Settings → Domains
2. **Analytics**: Enable Vercel Analytics for visitor insights
3. **Preview Deployments**: Every branch gets its own preview URL
4. **Environment Variables**: Keep secrets in Vercel/Railway, never in code
5. **Monitoring**: Check deployment logs regularly

**Happy deploying!** 🎊