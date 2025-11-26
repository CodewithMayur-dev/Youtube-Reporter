import { GitHub, Google } from "arctic";

const redirectURI = process.env.OAUTH_REDIRECT_URI || "http://localhost:3000/api/oauth/callback";

// Google OAuth Configuration
export const googleOAuth = new Google(
  process.env.GOOGLE_OAUTH_CLIENT_ID || "",
  process.env.GOOGLE_OAUTH_CLIENT_SECRET || "",
  redirectURI
);

// GitHub OAuth Configuration
export const githubOAuth = new GitHub(
  process.env.GITHUB_OAUTH_CLIENT_ID || "",
  process.env.GITHUB_OAUTH_CLIENT_SECRET || ""
);

export type OAuthProvider = "google" | "github";

export function isOAuthConfigured(provider: OAuthProvider): boolean {
  if (provider === "google") {
    return !!(process.env.GOOGLE_OAUTH_CLIENT_ID && process.env.GOOGLE_OAUTH_CLIENT_SECRET);
  } else if (provider === "github") {
    return !!(process.env.GITHUB_OAUTH_CLIENT_ID && process.env.GITHUB_OAUTH_CLIENT_SECRET);
  }
  return false;
}

export function getOAuthLoginUrl(provider: OAuthProvider): string {
  if (provider === "google") {
    const state = crypto.getRandomValues(new Uint8Array(32)).toString();
    return googleOAuth.createAuthorizationURL(state, ["openid", "profile", "email"]).toString();
  } else if (provider === "github") {
    const state = crypto.getRandomValues(new Uint8Array(32)).toString();
    return githubOAuth.createAuthorizationURL(state, ["user:email"]).toString();
  }
  throw new Error(`Unknown OAuth provider: ${provider}`);
}
