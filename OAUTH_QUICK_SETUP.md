# Google OAuth Setup Checklist

## Step-by-Step Guide for Google Cloud Console

### 1. Create Project
- [ ] Go to [Google Cloud Console](https://console.cloud.google.com/)
- [ ] Click **Select a Project** → **New Project**
- [ ] Enter name: "YouTube Channel Reporter"
- [ ] Click **Create**
- [ ] Wait for project to be created

### 2. Enable APIs
- [ ] In Google Cloud Console, search for "YouTube Data API v3"
- [ ] Click on it and press **Enable**
- [ ] Search for "Google+ API"
- [ ] Click on it and press **Enable**

### 3. Create OAuth Credentials
- [ ] Go to **Credentials** (left sidebar)
- [ ] Click **Create Credentials** → **OAuth client ID**
- [ ] If prompted to create OAuth consent screen first:
  - [ ] Click **Configure Consent Screen**
  - [ ] Choose **External** user type
  - [ ] Fill in required fields:
    - App name: "YouTube Channel Reporter"
    - User support email: your-email@gmail.com
    - Developer contact: your-email@gmail.com
  - [ ] Click **Save and Continue** through all screens
  - [ ] Click **Back to Credentials**

### 4. Configure OAuth 2.0 Settings

**Add Authorized JavaScript Origins:**
- [ ] Click on credentials (the one you're creating/editing)
- [ ] Find section: "Authorized JavaScript origins"
- [ ] Click **+ Add URI**
- [ ] Add these origins:
  ```
  http://localhost:3000
  http://localhost:3001
  http://127.0.0.1:3000
  ```

**Add Authorized Redirect URIs:**
- [ ] Find section: "Authorized redirect URIs"
- [ ] Click **+ Add URI**
- [ ] Add these redirect URIs:
  ```
  http://localhost:3000/api/oauth/callback
  http://localhost:3001/api/oauth/callback
  http://127.0.0.1:3000/api/oauth/callback
  ```

### 5. Copy Credentials
- [ ] Copy **Client ID**
- [ ] Copy **Client Secret**
- [ ] Save these securely!

### 6. Update .env.local
```env
GOOGLE_OAUTH_CLIENT_ID=your-client-id-here
GOOGLE_OAUTH_CLIENT_SECRET=your-client-secret-here
```

### 7. Test
- [ ] Restart dev server: `pnpm run dev`
- [ ] Go to http://localhost:3000
- [ ] Click "Continue with Google"
- [ ] You should see Google login screen

---

## GitHub OAuth Setup Checklist

### 1. Navigate to OAuth Settings
- [ ] Go to [GitHub Settings](https://github.com/settings)
- [ ] Click **Developer settings** (bottom left)
- [ ] Click **OAuth Apps**

### 2. Create New OAuth App
- [ ] Click **New OAuth App**
- [ ] Fill in the form:
  - **Application name:** YouTube Channel Reporter
  - **Homepage URL:** http://localhost:3000
  - **Application description:** YouTube channel analysis tool
  - **Authorization callback URL:** http://localhost:3000/api/oauth/callback

### 3. Copy Credentials
- [ ] Copy **Client ID**
- [ ] Click **Generate a new client secret**
- [ ] Copy **Client Secret** (save immediately - can't see it again!)

### 4. Update .env.local
```env
GITHUB_OAUTH_CLIENT_ID=your-github-client-id
GITHUB_OAUTH_CLIENT_SECRET=your-github-client-secret
```

### 5. Test
- [ ] Restart dev server: `pnpm run dev`
- [ ] Go to http://localhost:3000
- [ ] Click "Continue with GitHub"
- [ ] You should see GitHub login screen

---

## Troubleshooting

### Getting CORS Error?
**Issue:** "Cross-Origin Request Blocked"
**Fix:** You didn't add the domain to "Authorized JavaScript origins" in Google Cloud Console

### Getting "Redirect URI mismatch"?
**Issue:** Authorization server rejected your request
**Fixes:**
- [ ] Check spelling of redirect URI (must be exactly: `http://localhost:3000/api/oauth/callback`)
- [ ] Make sure you added it to both Google Cloud Console AND GitHub
- [ ] Check for trailing slashes (shouldn't have any)
- [ ] Check for http vs https mismatch

### Login page shows but doesn't work?
**Issue:** Credentials work but authentication fails
**Fixes:**
- [ ] Verify Client ID and Client Secret are correct
- [ ] Check they're in `.env.local` (not `.env`)
- [ ] Restart dev server after updating `.env.local`
- [ ] Clear browser cache/cookies and try again

### Can't see the OAuth buttons?
**Issue:** Login buttons not appearing on home page
**Fixes:**
- [ ] Make sure you're running in development (`pnpm run dev`, not `pnpm build`)
- [ ] Check that Home.tsx has the Google and GitHub login buttons
- [ ] Clear browser cache (Ctrl+Shift+Delete)

---

## Quick Test Commands

```bash
# Start dev server
pnpm run dev

# Check if .env.local is loaded
echo $env:GOOGLE_OAUTH_CLIENT_ID

# View dev server logs
Get-Content -Tail 30 dev.log
```

---

## Production Setup

When deploying to production:

1. **Update .env variables** with production URLs:
   ```env
   GOOGLE_OAUTH_CLIENT_ID=production-google-id
   GOOGLE_OAUTH_CLIENT_SECRET=production-google-secret
   GITHUB_OAUTH_CLIENT_ID=production-github-id
   GITHUB_OAUTH_CLIENT_SECRET=production-github-secret
   OAUTH_REDIRECT_URI=https://yourdomain.com/api/oauth/callback
   ```

2. **Add production origins to Google Cloud Console:**
   - Authorized JavaScript Origins: `https://yourdomain.com`
   - Authorized Redirect URIs: `https://yourdomain.com/api/oauth/callback`

3. **Update GitHub OAuth App:**
   - Homepage URL: `https://yourdomain.com`
   - Authorization callback URL: `https://yourdomain.com/api/oauth/callback`

4. **Enable HTTPS** in production (required for secure authentication)

---

## Need Help?

- [Google OAuth Documentation](https://developers.google.com/identity/protocols/oauth2)
- [GitHub OAuth Documentation](https://docs.github.com/en/developers/apps/building-oauth-apps)
- [Google Cloud Console Help](https://cloud.google.com/docs/authentication)
