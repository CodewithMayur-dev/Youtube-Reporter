# OAuth Setup Guide for Google and GitHub

## Overview
This application now supports authentication via Google OAuth 2.0 and GitHub OAuth 2.0. Follow the instructions below to set up credentials for each provider.

---

## Google OAuth Setup

### 1. Create a Google Cloud Project
1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project (e.g., "YouTube Channel Reporter")
3. Enable the following APIs:
   - Google Identity Services API
   - YouTube Data API v3

### 2. Create OAuth 2.0 Credentials
1. Go to **Credentials** in the left sidebar
2. Click **Create Credentials** → **OAuth client ID**
3. Choose **Web application**
4. Configure **Authorized JavaScript origins** (required for browser requests):
   - `http://localhost:3000` (development)
   - `http://localhost:3001` (if using different port)
   - `https://yourdomain.com` (production)
5. Configure **Authorized redirect URIs**:
   - `http://localhost:3000/api/oauth/callback` (development)
   - `https://yourdomain.com/api/oauth/callback` (production)
6. Click **Create**
7. Copy the **Client ID** and **Client Secret**

### 3. Add to .env.local
```env
GOOGLE_OAUTH_CLIENT_ID=<your-client-id>
GOOGLE_OAUTH_CLIENT_SECRET=<your-client-secret>
```

---

## Understanding Authorized JavaScript Origins

**What are Authorized JavaScript Origins?**
These are the domain origins from which your browser-based code (JavaScript) can make requests to Google's OAuth servers. Without proper configuration, your frontend will get CORS errors when trying to authenticate.

### Why Do You Need Both?

1. **Authorized JavaScript Origins** - For browser requests from your frontend
   - Used when your React app calls the Google OAuth login endpoint
   - Prevents CORS errors on the client side
   - Must include the protocol (http/https) and port

2. **Authorized Redirect URIs** - For server-side callbacks
   - Used after successful authentication to redirect back to your app
   - Where Google sends the authorization code

### Development Configuration

For local development, add:

**Authorized JavaScript Origins:**
```
http://localhost:3000
http://localhost:3001
http://127.0.0.1:3000
http://127.0.0.1:3001
```

**Authorized Redirect URIs:**
```
http://localhost:3000/api/oauth/callback
http://localhost:3001/api/oauth/callback
http://127.0.0.1:3000/api/oauth/callback
http://127.0.0.1:3001/api/oauth/callback
```

### Production Configuration

For production deployment, add:

**Authorized JavaScript Origins:**
```
https://yourdomain.com
https://www.yourdomain.com
```

**Authorized Redirect URIs:**
```
https://yourdomain.com/api/oauth/callback
https://www.yourdomain.com/api/oauth/callback
```

### Common Issues & Solutions

| Issue | Cause | Solution |
|-------|-------|----------|
| CORS error on OAuth login | Domain not in Authorized JavaScript Origins | Add your current domain to the list |
| Redirect mismatch error | URL doesn't exactly match | Ensure protocol, domain, and path match exactly |
| Port number issues | Using different port than configured | Add all possible ports (3000, 3001, etc.) |
| Localhost not working | Not added to authorized origins | Always add `http://localhost:3000` for dev |

### Add to .env.local
```env
GOOGLE_OAUTH_CLIENT_ID=<your-client-id>
GOOGLE_OAUTH_CLIENT_SECRET=<your-client-secret>
```

---

## GitHub OAuth Setup

### 1. Create a GitHub OAuth App
1. Go to GitHub Settings → [Developer settings](https://github.com/settings/developers)
2. Click **OAuth Apps** → **New OAuth App**
3. Fill in the form:
   - **Application name**: YouTube Channel Reporter
   - **Homepage URL**: `http://localhost:3000` (development) or your domain
   - **Authorization callback URL**: `http://localhost:3000/api/oauth/callback`
4. Click **Register application**
5. Copy **Client ID** and generate **Client Secret**

### 2. Add to .env.local
```env
GITHUB_OAUTH_CLIENT_ID=<your-client-id>
GITHUB_OAUTH_CLIENT_SECRET=<your-client-secret>
```

---

## Environment Variables

Add the following to your `.env.local` file:

```env
# Google OAuth
GOOGLE_OAUTH_CLIENT_ID=your-google-client-id
GOOGLE_OAUTH_CLIENT_SECRET=your-google-client-secret

# GitHub OAuth
GITHUB_OAUTH_CLIENT_ID=your-github-client-id
GITHUB_OAUTH_CLIENT_SECRET=your-github-client-secret

# OAuth Redirect URI (should match what you configured in OAuth apps)
OAUTH_REDIRECT_URI=http://localhost:3000/api/oauth/callback
```

---

## Testing

1. Start the development server:
   ```bash
   pnpm run dev
   ```

2. Visit `http://localhost:3000`

3. You should see two login buttons:
   - **Continue with Google**
   - **Continue with GitHub**

4. Click either button to test authentication

---

## Production Deployment

### Update Environment Variables
For production, update `.env.production` or your hosting platform's environment variables:

```env
GOOGLE_OAUTH_CLIENT_ID=your-production-google-client-id
GOOGLE_OAUTH_CLIENT_SECRET=your-production-google-client-secret
GITHUB_OAUTH_CLIENT_ID=your-production-github-client-id
GITHUB_OAUTH_CLIENT_SECRET=your-production-github-client-secret
OAUTH_REDIRECT_URI=https://yourdomain.com/api/oauth/callback
```

### Update OAuth App Configurations
1. Add your production domain to the authorized redirect URIs in both Google Cloud Console and GitHub OAuth App settings
2. Update the `Homepage URL` if needed

---

## Troubleshooting

### "OAuth is not configured" error
- Ensure `GOOGLE_OAUTH_CLIENT_ID` and `GOOGLE_OAUTH_CLIENT_SECRET` (or GitHub equivalents) are set in `.env.local`
- Restart the dev server after updating `.env.local`

### Redirect URI mismatch error
- Ensure the `OAUTH_REDIRECT_URI` in `.env.local` matches exactly what you configured in Google/GitHub OAuth apps
- Check for trailing slashes, protocols (http vs https), and port numbers

### State parameter mismatch
- Clear browser cookies for `localhost`
- Try in an incognito/private window
- Ensure the session cookie is not being blocked by browser settings

---

## Development Features

### Dev Login (for testing without OAuth)
In development mode, you can still use the simple dev login by clicking "Sign In / Sign Up" (falls back to dev login).

This allows quick testing of the application without needing to go through the full OAuth flow.

---

## Security Notes

- **Never commit `.env.local` to version control** - it contains secrets
- Use strong, unique secrets in production
- Rotate secrets periodically
- Use environment variables from your hosting platform (not .env files) in production
- Enable HTTPS in production (required for secure cookies)

---

## Need Help?

- [Google OAuth Documentation](https://developers.google.com/identity/protocols/oauth2)
- [GitHub OAuth Documentation](https://docs.github.com/en/developers/apps/building-oauth-apps)
- [Arctic Library Documentation](https://github.com/pilcrow/arctic)
