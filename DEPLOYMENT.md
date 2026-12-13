> **Status: historical and unverified.** Review this document against the current implementation before following its steps. The backend currently uses SQLite through a LibSQL adapter with a fixed local database URL; PostgreSQL migration and hosted deployment instructions here are not verified. No deployment steps have been run.

# 🚀 Deployment Guide - Task Manager Application

## Overview

This guide covers deploying your Task Manager application. Since the app has a backend (Node.js + SQLite) and frontend (Next.js), we need to deploy them separately.

## 📋 Deployment Architecture

### **Recommended Setup:**
- **Frontend**: Vercel (Next.js)
- **Backend**: Railway, Render, or Heroku
- **Database**: Upgrade from SQLite to PostgreSQL (required for production)

---

## 🎯 OPTION 1: Quick Deploy (Frontend Only to Vercel)

### Prerequisites
- GitHub account
- Vercel account (free tier available)
- Backend running somewhere accessible

### Steps:

#### 1. Push to GitHub
```bash
cd task-manager-frontend
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/task-manager-frontend.git
git push -u origin main
```

#### 2. Deploy to Vercel

**Option A: Using Vercel CLI**
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy from frontend directory
cd task-manager-frontend
vercel

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? Your account
# - Link to existing project? No
# - Project name? task-manager-frontend
# - Directory? ./
# - Override settings? No
```

**Option B: Using Vercel Dashboard**
1. Go to https://vercel.com/new
2. Import your GitHub repository
3. Select `task-manager-frontend` folder
4. Add environment variable:
   - Key: `NEXT_PUBLIC_API_URL`
   - Value: Your backend URL (e.g., `https://your-backend.railway.app`)
5. Click "Deploy"

#### 3. Configure Environment Variables
In Vercel Dashboard → Settings → Environment Variables:
```
NEXT_PUBLIC_API_URL=https://your-backend-url.com
```

---

## 🎯 OPTION 2: Full Stack Deploy (Backend + Frontend)

### Part A: Deploy Backend to Railway

#### 1. Prepare Backend for Production

**Update database to PostgreSQL:**

```bash
cd task-manager-backend
npm install pg @prisma/adapter-pg
```

**Update `prisma/schema.prisma`:**
```prisma
datasource db {
  provider = "postgresql"
}
```

**Update `src/index.ts`:**
```typescript
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
});

const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });
```

#### 2. Deploy to Railway

1. **Sign up at https://railway.app**

2. **Create New Project**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Connect your GitHub account
   - Select `task-manager-backend` repository

3. **Add PostgreSQL Database**
   - Click "New" → "Database" → "Add PostgreSQL"
   - Railway automatically sets `DATABASE_URL`

4. **Configure Environment Variables**
   ```
   DATABASE_URL=(automatically set by Railway)
   JWT_SECRET=your-super-secret-jwt-key-change-this
   REFRESH_SECRET=your-super-secret-refresh-key-change-this
   PORT=5000
   ```

5. **Add Start Script**
   Update `package.json`:
   ```json
   "scripts": {
     "start": "node dist/index.js",
     "build": "tsc && npx prisma generate && npx prisma migrate deploy"
   }
   ```

6. **Deploy**
   - Railway will automatically deploy
   - Run migrations: `npx prisma migrate deploy`
   - Your backend URL: `https://your-app.railway.app`

### Part B: Deploy Frontend to Vercel

Follow the steps from Option 1, but use your Railway backend URL for `NEXT_PUBLIC_API_URL`.

---

## 🎯 OPTION 3: Alternative Backend Hosting

### Deploy Backend to Render

1. **Sign up at https://render.com**

2. **Create Web Service**
   - New → Web Service
   - Connect GitHub repository
   - Select `task-manager-backend`

3. **Configure Service**
   ```
   Name: task-manager-backend
   Environment: Node
   Build Command: npm install && npm run build
   Start Command: npm start
   ```

4. **Add PostgreSQL Database**
   - New → PostgreSQL
   - Connect to your web service
   - Copy the Internal Database URL

5. **Environment Variables**
   ```
   DATABASE_URL=your-postgres-url
   JWT_SECRET=your-secret-key
   REFRESH_SECRET=your-refresh-key
   PORT=5000
   ```

---

## 📝 Pre-Deployment Checklist

### Backend
- [ ] Update database from SQLite to PostgreSQL
- [ ] Add production environment variables
- [ ] Update CORS settings for production domain
- [ ] Test API endpoints
- [ ] Run database migrations

### Frontend
- [ ] Update API URL to production backend
- [ ] Test build locally: `npm run build`
- [ ] Configure environment variables in Vercel
- [ ] Test authentication flow
- [ ] Verify all features work

---

## 🔧 Quick Deploy Commands

### Frontend to Vercel (CLI)
```bash
cd task-manager-frontend
npm install -g vercel
vercel --prod
```

### Backend to Railway (CLI)
```bash
cd task-manager-backend
npm install -g @railway/cli
railway login
railway init
railway up
```

---

## 🌐 Post-Deployment

### Update Frontend API URL
1. Go to Vercel Dashboard
2. Settings → Environment Variables
3. Add: `NEXT_PUBLIC_API_URL=https://your-backend-url.com`
4. Redeploy

### Update Backend CORS
In `src/index.ts`:
```typescript
app.use(cors({
  origin: [
    'http://localhost:3000',
    'https://your-frontend.vercel.app'
  ],
  credentials: true
}));
```

---

## 🔒 Security Checklist

- [ ] Change JWT_SECRET and REFRESH_SECRET to strong random values
- [ ] Enable HTTPS only
- [ ] Configure proper CORS origins
- [ ] Set secure cookie flags
- [ ] Add rate limiting
- [ ] Enable environment variable encryption

---

## 📊 Monitoring & Maintenance

### Vercel
- View deployment logs in dashboard
- Monitor performance metrics
- Set up custom domain (optional)

### Railway/Render
- Monitor database usage
- Check API response times
- Set up alerts for downtime
- Regular database backups

---

## 🆘 Troubleshooting

### Frontend not connecting to backend
- Check `NEXT_PUBLIC_API_URL` is set correctly
- Verify backend CORS allows frontend domain
- Check browser console for errors

### Database connection issues
- Verify `DATABASE_URL` is correct
- Check database is running
- Ensure migrations are applied

### Build failures
- Check Node.js version compatibility
- Verify all dependencies are installed
- Review build logs for specific errors

---

## 💰 Cost Estimates

### Free Tier Options
- **Vercel**: Free for personal projects
- **Railway**: $5 credit/month (free tier)
- **Render**: Free tier available (with limitations)

### Recommended for Production
- **Vercel Pro**: $20/month
- **Railway**: Pay as you go (~$10-20/month)
- **Render**: Starter plan $7/month

---

## 🎉 Success!

Once deployed, your app will be accessible at:
- **Frontend**: `https://your-app.vercel.app`
- **Backend**: `https://your-backend.railway.app`

Share your deployed app and start managing tasks in production! 🚀