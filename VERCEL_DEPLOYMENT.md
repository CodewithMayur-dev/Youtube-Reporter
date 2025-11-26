# Vercel Deployment - Step by Step Guide

## What Happens at the Link

When you click that Vercel link, it will:
1. Take you to Vercel's import page
2. Auto-detect your GitHub repo (Youtube-Reporter)
3. Pre-fill the project settings
4. Let you configure environment variables
5. Deploy your app automatically

---

## Steps to Deploy

### Step 1: Click the Link
- The link already has your repo pre-selected
- Vercel will show you a confirmation page
- You should see your project name: "youtube-reporter"

### Step 2: Connect to GitHub (if needed)
- If you're not logged in, sign up/login with GitHub
- Authorize Vercel to access your repositories
- Click "Approve" on the GitHub authorization

### Step 3: Review Project Settings
On the import screen, you'll see:
- **Project Name:** `youtube-reporter` ✅
- **Framework Preset:** `Vite` ✅
- **Root Directory:** `.` (current folder) ✅
- **Build Command:** Should auto-detect
- **Output Directory:** `dist` ✅

**All should be correct - just proceed!**

### Step 4: Add Environment Variables (IMPORTANT!)

This is the critical step. You'll see a section: **"Environment Variables"**

Add ALL of these variables:

```
GOOGLE_OAUTH_CLIENT_ID = your-google-client-id
GOOGLE_OAUTH_CLIENT_SECRET = your-google-client-secret
GITHUB_OAUTH_CLIENT_ID = your-github-client-id
GITHUB_OAUTH_CLIENT_SECRET = your-github-client-secret
YOUTUBE_API_KEY = AIzaSyB5ZQB_DtVAHXoxuJUrh7No1lavWdN7WKU
JWT_SECRET = your-random-secret-string
OAUTH_REDIRECT_URI = https://youtube-reporter.vercel.app/api/oauth/callback
NODE_ENV = production
```

**For JWT_SECRET**, you can generate a random string:
- Go to https://www.uuidgenerator.net/
- Copy a UUID and use it as JWT_SECRET
- Or use any long random string

### Step 5: Click Deploy

Once all environment variables are added:
1. Click the **"Deploy"** button
2. Vercel will start building
3. Watch the logs for any errors
4. Wait 3-5 minutes for build to complete

---

## After Deployment

### ✅ If Successful
- You'll see "Deployment Complete" ✅
- Your app is live at: `https://youtube-reporter.vercel.app`
- Copy that URL!

### ⚠️ If There Are Errors
Check the build logs for errors. Common issues:
- **Missing environment variable** → Add it and redeploy
- **Port issues** → Usually auto-fixed by Vercel
- **Module not found** → Run `pnpm install` locally and recommit

---

## Update OAuth Settings After Deployment

**IMPORTANT:** After Vercel deployment, update your OAuth apps!

### For Google Cloud Console:

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Go to **Credentials**
3. Edit your OAuth 2.0 Client ID
4. **Add Authorized JavaScript Origins:**
   ```
   https://youtube-reporter.vercel.app
   ```
5. **Add Authorized Redirect URIs:**
   ```
   https://youtube-reporter.vercel.app/api/oauth/callback
   ```
6. Click **Save**

### For GitHub OAuth App:

1. Go to [GitHub Settings → Developer Settings → OAuth Apps](https://github.com/settings/developers)
2. Click your OAuth app
3. Update **Homepage URL:**
   ```
   https://youtube-reporter.vercel.app
   ```
4. Update **Authorization callback URL:**
   ```
   https://youtube-reporter.vercel.app/api/oauth/callback
   ```
5. Click **Update application**

---

## Test Your Live App

1. **Visit:** https://youtube-reporter.vercel.app
2. **Click:** "Continue with Google"
3. **You should see:** Google login screen
4. **After login:** Redirected to dashboard
5. **Try searching:** Search for a YouTube channel
6. **Download PDF:** Test PDF generation

---

## Troubleshooting

### "Redirect URI mismatch" error
**Fix:**
- Make sure you updated OAuth settings with the Vercel URL
- Check for exact match (no typos, no trailing slashes)
- Wait 5 minutes for changes to propagate

### App shows blank page
**Fix:**
- Check browser console (F12)
- Check Vercel deployment logs
- Redeploy with correct environment variables

### YouTube search doesn't work
**Fix:**
- Verify `YOUTUBE_API_KEY` is set in Vercel
- Check that the API key is valid
- Make sure YouTube Data API v3 is enabled in Google Cloud

### Google/GitHub login doesn't work
**Fix:**
- Did you update OAuth settings in Google/GitHub?
- Check that redirect URI matches exactly
- Clear browser cookies and try again

---

## Environment Variables Reference

| Variable | Where to Get | Required |
|----------|-------------|----------|
| `GOOGLE_OAUTH_CLIENT_ID` | Google Cloud Console | ✅ Yes |
| `GOOGLE_OAUTH_CLIENT_SECRET` | Google Cloud Console | ✅ Yes |
| `GITHUB_OAUTH_CLIENT_ID` | GitHub Settings | ✅ Yes |
| `GITHUB_OAUTH_CLIENT_SECRET` | GitHub Settings | ✅ Yes |
| `YOUTUBE_API_KEY` | Google Cloud Console | ✅ Yes |
| `JWT_SECRET` | Generate your own | ✅ Yes |
| `OAUTH_REDIRECT_URI` | Your Vercel URL | ✅ Yes |
| `NODE_ENV` | Set to `production` | ✅ Yes |

---

## Quick Checklist Before Deploying

- [ ] You have Google OAuth credentials ready
- [ ] You have GitHub OAuth credentials ready
- [ ] You have YouTube API key
- [ ] You generated a JWT_SECRET (random string)
- [ ] Your repo is pushed to GitHub
- [ ] You're ready to add environment variables in Vercel

---

## After Everything is Working

### Monitor Your App
- Vercel dashboard shows analytics
- Check deployment logs if issues occur
- Monitor free tier usage

### Make Updates
To update your app:
1. Make changes locally
2. Commit: `git add . && git commit -m "message"`
3. Push: `git push`
4. Vercel auto-deploys in ~2-3 minutes

### Enable Custom Domain (Later)
- In Vercel dashboard → Settings → Domains
- You can add a free `.vercel.app` subdomain
- Or connect your own domain

---

## You're Almost Done! 🎉

1. **Click the link** provided
2. **Add environment variables** (copy-paste from above)
3. **Click Deploy**
4. **Update OAuth settings** once deployed
5. **Test your app**

Your YouTube Channel Reporter will be live on the internet! 🚀
