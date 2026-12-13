> **Status: historical and unverified.** Review this document against the current implementation before following its steps. The backend currently uses SQLite through a LibSQL adapter with a fixed local database URL; PostgreSQL migration and hosted deployment instructions here are not verified. No deployment steps have been run.

# 🚀 Quick Deploy Frontend to Vercel

## Method 1: One-Click Deploy (Easiest)

### Step 1: Install Vercel CLI
```bash
npm install -g vercel
```

### Step 2: Deploy
```bash
cd task-manager-frontend
vercel
```

Follow the prompts:
- **Set up and deploy?** → Yes
- **Which scope?** → Your account
- **Link to existing project?** → No
- **Project name?** → task-manager (or your choice)
- **Directory?** → ./ (press Enter)
- **Override settings?** → No

### Step 3: Set Environment Variable
After deployment, run:
```bash
vercel env add NEXT_PUBLIC_API_URL
```
Enter your backend URL (e.g., `http://localhost:5000` for testing)

### Step 4: Deploy to Production
```bash
vercel --prod
```

---

## Method 2: Deploy via Vercel Dashboard

### Step 1: Push to GitHub
```bash
cd task-manager-frontend
git init
git add .
git commit -m "Ready for deployment"
git branch -M main
# Create a new repo on GitHub first, then:
git remote add origin https://github.com/YOUR_USERNAME/task-manager-frontend.git
git push -u origin main
```

### Step 2: Import to Vercel
1. Go to https://vercel.com/new
2. Click "Import Project"
3. Import your GitHub repository
4. Configure:
   - **Framework Preset**: Next.js
   - **Root Directory**: ./
   - **Build Command**: npm run build
   - **Output Directory**: .next

### Step 3: Add Environment Variables
In Vercel Dashboard:
- Go to Settings → Environment Variables
- Add: `NEXT_PUBLIC_API_URL` = `your-backend-url`
- Apply to: Production, Preview, Development

### Step 4: Deploy
Click "Deploy" and wait for build to complete!

---

## 🎯 Your App URLs

After deployment:
- **Production**: `https://your-app.vercel.app`
- **Preview**: Auto-generated for each commit
- **Development**: `http://localhost:3000`

---

## ⚠️ Important Notes

1. **Backend URL**: You need a deployed backend for the app to work
   - For testing: Use `http://localhost:5000`
   - For production: Deploy backend first (see DEPLOYMENT.md)

2. **Environment Variables**: Must start with `NEXT_PUBLIC_` to be accessible in browser

3. **Automatic Deployments**: Every push to main branch triggers a new deployment

---

## 🔧 Troubleshooting

### Build fails
```bash
# Test build locally first
npm run build
```

### API not connecting
- Check `NEXT_PUBLIC_API_URL` is set in Vercel
- Verify backend is running and accessible
- Check browser console for CORS errors

### Need to redeploy
```bash
vercel --prod
```

---

## ✅ Success!

Your frontend is now live on Vercel! 🎉

Next steps:
1. Deploy your backend (see DEPLOYMENT.md)
2. Update `NEXT_PUBLIC_API_URL` with production backend URL
3. Test all features in production
4. Share your app with the world!