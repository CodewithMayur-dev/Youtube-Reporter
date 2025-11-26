export { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";

export const APP_TITLE = import.meta.env.VITE_APP_TITLE || "App";

export const APP_LOGO = "https://placehold.co/128x128/E1E7EF/1F2937?text=App";

// OAuth Login URLs
export const getLoginUrl = (provider?: "google" | "github") => {
  // In development, use the dev login endpoint
  if (import.meta.env.DEV) {
    return "/api/dev-login?name=Demo%20User&email=demo@example.com";
  }

  // In production, use OAuth provider
  if (provider === "google") {
    return "/api/oauth/google";
  } else if (provider === "github") {
    return "/api/oauth/github";
  }

  // Default: return dev-login for now (fallback)
  return "/api/dev-login?name=Demo%20User&email=demo@example.com";
};

export const getGoogleLoginUrl = () => getLoginUrl("google");
export const getGitHubLoginUrl = () => getLoginUrl("github");
export const getDevLoginUrl = () => "/api/dev-login?name=Demo%20User&email=demo@example.com";
