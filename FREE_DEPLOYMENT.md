# Free Deployment Options (No Domain Required)

## Option 1: Vercel (Recommended for Next.js/Vite)

**Why it's great:**
- Completely free tier
- Automatic deployments from GitHub
- Free SSL/HTTPS with vercel.app subdomain
- Perfect for full-stack apps

**Steps:**

1. **Push code to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/youtube-channel-reporter.git
   git branch -M main
   git push -u origin main
   ```

2. **Deploy on Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click **New Project**
   - Import your GitHub repository
   - Vercel will auto-detect your Vite config
   - Add environment variables (GOOGLE_OAUTH_CLIENT_ID, etc.)
   - Click **Deploy**

3. **Your app will be live at:**
   ```
   https://youtube-channel-reporter.vercel.app
   ```

4. **Update OAuth in Google Cloud Console:**
   - Authorized JavaScript Origins:
     ```
     https://youtube-channel-reporter.vercel.app
     ```
   - Authorized Redirect URI:
     ```
     https://youtube-channel-reporter.vercel.app/api/oauth/callback
     ```

5. **Update GitHub OAuth App:**
   - Homepage URL: `https://youtube-channel-reporter.vercel.app`
   - Callback URL: `https://youtube-channel-reporter.vercel.app/api/oauth/callback`

---

## Option 2: Railway.app

**Why it's great:**
- Free $5/month credit
- Good for full-stack apps
- Custom domains free
- Easy deployment

**Steps:**

1. **Push to GitHub** (same as Vercel)

2. **Deploy on Railway:**
   - Go to [railway.app](https://railway.app)
   - Login with GitHub
   - Click **Create Project**
   - Select **Deploy from GitHub repo**
   - Connect your YouTube Channel Reporter repo
   - Select the repo
   - Railway auto-detects Node.js backend

3. **Set environment variables:**
   - Go to project settings
   - Add all your `.env.local` variables
   - (GOOGLE_OAUTH_CLIENT_ID, GITHUB_OAUTH_CLIENT_ID, etc.)

4. **Your app will be live at:**
   ```
   https://yourproject.railway.app
   ```

---

## Option 3: Netlify (Frontend) + Heroku/Railway (Backend)

**Frontend on Netlify:**
1. Go to [netlify.com](https://netlify.com)
2. Deploy your client folder
3. Get URL like: `https://your-app.netlify.app`

**Backend on Railway/Heroku:**
1. Deploy server separately
2. Connect frontend to backend API

---

## Option 4: Free.codecompass.dev (No-Code Deployment)

- Free tier available
- Supports Node.js
- Good for testing

---

## Option 5: Render.com

**Why it's great:**
- Free tier (with limitations)
- Good for small projects
- Custom domains available

**Steps:**
1. Go to [render.com](https://render.com)
2. Create new Web Service
3. Connect GitHub
4. Select your repo
5. Deploy

---

## Quick Comparison

| Platform | Free Tier | Custom Domain | Best For | Setup Time |
|----------|-----------|---------------|----------|-----------|
| **Vercel** | ✅ Yes | ✅ (paid) | Full-stack, optimal | 5 min |
| **Railway** | ✅ $5/month credit | ✅ Yes | Full-stack | 5 min |
| **Netlify** | ✅ Yes | ✅ (paid) | Frontend only | 3 min |
| **Render** | ⚠️ Limited | ✅ Yes | Small apps | 5 min |
| **Heroku** | ⚠️ Ended free tier | ❌ | Was great, not now | N/A |

---

## My Recommendation: Vercel

**Best for your YouTube Channel Reporter:**

1. **Easiest setup** - Just connect GitHub
2. **Auto-scaling** - Handles traffic automatically
3. **Best performance** - Global CDN
4. **Free SSL** - HTTPS included
5. **Environment variables** - Easy management

---

## Step-by-Step for Vercel

### 1. Prepare Your Code

Make sure everything is committed:
```bash
git status
git add .
git commit -m "Ready for deployment"
```

### 2. Push to GitHub

```bash
git remote add origin https://github.com/yourusername/youtube-channel-reporter.git
git branch -M main
git push -u origin main
```

### 3. Deploy on Vercel

1. Visit [vercel.com/new](https://vercel.com/new)
2. Click "Import Git Repository"
3. Connect your GitHub account
4. Select `youtube-channel-reporter` repo
5. Click Import
6. Vercel asks for environment variables
7. Add these:
   ```
   GOOGLE_OAUTH_CLIENT_ID=your-google-id
   GOOGLE_OAUTH_CLIENT_SECRET=your-google-secret
   GITHUB_OAUTH_CLIENT_ID=your-github-id
   GITHUB_OAUTH_CLIENT_SECRET=your-github-secret
   YOUTUBE_API_KEY=your-youtube-api-key
   JWT_SECRET=your-secure-random-string
   OAUTH_REDIRECT_URI=https://youtube-channel-reporter.vercel.app/api/oauth/callback
   ```
8. Click **Deploy**

### 4. Wait for Build

Vercel will:
- Clone your repo
- Install dependencies
- Build frontend
- Deploy automatically

Your app will be live in ~3-5 minutes!

### 5. Update OAuth Settings

**Google Cloud Console:**
1. Go back to your Google OAuth credentials
2. Edit the OAuth 2.0 Client ID
3. Add Authorized JavaScript Origins:
   ```
   https://your-vercel-app.vercel.app
   ```
4. Add Authorized Redirect URIs:
   ```
   https://your-vercel-app.vercel.app/api/oauth/callback
   ```

**GitHub OAuth App:**
1. Go to GitHub Settings → Developer Settings → OAuth Apps
2. Edit your OAuth app
3. Update Homepage URL:
   ```
   https://your-vercel-app.vercel.app
   ```
4. Update Authorization callback URL:
   ```
   https://your-vercel-app.vercel.app/api/oauth/callback
   ```

### 6. Test

1. Visit `https://your-vercel-app.vercel.app`
2. Click "Continue with Google"
3. You should be able to login!
4. Try searching for YouTube channels
5. Test PDF download

---

## Free Tier Limits

### Vercel Free
- 100 GB bandwidth/month
- Unlimited deployments
- No credit card required
- Perfect for small projects

### Railway Free
- $5/month credit
- Enough for small apps
- More generous than Vercel for compute

---

## Getting a Free Subdomain Later

Even without paying, you can:

1. **Use Vercel's subdomain:** `yourapp.vercel.app` (free forever)
2. **Get free domain:**
   - `.tk`, `.ml`, `.ga` from Freenom.com (free for 12 months)
   - Then point to Vercel using CNAME records

---

## Need Help?

- [Vercel Docs](https://vercel.com/docs)
- [Railway Docs](https://docs.railway.app)
- [Netlify Docs](https://docs.netlify.com)
- [How to deploy Node.js to Vercel](https://vercel.com/docs/frameworks/nodejs)

---

## Summary

✅ **You CAN deploy for free without buying a domain**
✅ **Vercel.app subdomain is free and unlimited**
✅ **Your app will have HTTPS (secure)**
✅ **OAuth will work perfectly**
✅ **You get a professional-looking URL**

**Next steps:**
1. Push code to GitHub
2. Deploy to Vercel (5 minutes)
3. Update OAuth settings
4. You're live!

No credit card needed. Completely free. Try it now! 🚀
