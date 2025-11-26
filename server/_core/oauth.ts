import { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";
import type { Express, Request, Response } from "express";
import * as db from "../db";
import { getSessionCookieOptions } from "./cookies";
import { sdk } from "./sdk";
import { googleOAuth, githubOAuth, isOAuthConfigured, type OAuthProvider } from "./oauth-config";

function getQueryParam(req: Request, key: string): string | undefined {
  const value = req.query[key];
  return typeof value === "string" ? value : undefined;
}

export function registerOAuthRoutes(app: Express) {
  // Development login endpoint - allows testing without OAuth configured
  if (process.env.NODE_ENV === "development") {
    app.get("/api/dev-login", async (req: Request, res: Response) => {
      try {
        const name = getQueryParam(req, "name") || "Dev User";
        const email = getQueryParam(req, "email") || "dev@example.com";
        const openId = `dev-${Date.now()}`;

        console.log("[Dev Login] Creating session for:", { openId, name, email });

        // Create or update dev user
        const user = await db.upsertUser({
          openId,
          name,
          email,
          loginMethod: "dev",
          lastSignedIn: new Date(),
        });

        console.log("[Dev Login] User created:", user);

        // Create session token
        const sessionToken = await sdk.createSessionToken(openId, {
          name,
          expiresInMs: ONE_YEAR_MS,
        });

        console.log("[Dev Login] Session token created, setting cookie");

        // Set cookie
        const cookieOptions = getSessionCookieOptions(req);
        res.cookie(COOKIE_NAME, sessionToken, { ...cookieOptions, maxAge: ONE_YEAR_MS });

        console.log("[Dev Login] Cookie set, redirecting to dashboard");

        // Redirect to dashboard
        res.redirect(302, "/dashboard");
      } catch (error) {
        console.error("[Dev Login] Failed", error);
        res.status(500).json({ error: "Dev login failed", details: String(error) });
      }
    });
  }

  // Google OAuth login initiation
  app.get("/api/oauth/google", (req: Request, res: Response) => {
    if (!isOAuthConfigured("google")) {
      return res.status(400).json({ error: "Google OAuth is not configured" });
    }
    try {
      const state = crypto.getRandomValues(new Uint8Array(32)).toString();
      const url = googleOAuth.createAuthorizationURL(state, ["openid", "profile", "email"]);
      res.cookie("oauth_state", state, { httpOnly: true, secure: req.protocol === "https", sameSite: "lax", maxAge: 10 * 60 * 1000 });
      res.redirect(url.toString());
    } catch (error) {
      console.error("[OAuth] Google login failed", error);
      res.status(500).json({ error: "Google OAuth initiation failed" });
    }
  });

  // GitHub OAuth login initiation
  app.get("/api/oauth/github", (req: Request, res: Response) => {
    if (!isOAuthConfigured("github")) {
      return res.status(400).json({ error: "GitHub OAuth is not configured" });
    }
    try {
      const state = crypto.getRandomValues(new Uint8Array(32)).toString();
      const url = githubOAuth.createAuthorizationURL(state, ["user:email"]);
      res.cookie("oauth_state", state, { httpOnly: true, secure: req.protocol === "https", sameSite: "lax", maxAge: 10 * 60 * 1000 });
      res.redirect(url.toString());
    } catch (error) {
      console.error("[OAuth] GitHub login failed", error);
      res.status(500).json({ error: "GitHub OAuth initiation failed" });
    }
  });

  // Unified OAuth callback handler
  app.get("/api/oauth/callback", async (req: Request, res: Response) => {
    const code = getQueryParam(req, "code");
    const state = getQueryParam(req, "state");
    const provider = (getQueryParam(req, "provider") || "google") as OAuthProvider;

    if (!code || !state) {
      return res.status(400).json({ error: "code and state are required" });
    }

    try {
      const storedState = req.cookies.oauth_state;
      if (!storedState || storedState !== state) {
        return res.status(400).json({ error: "Invalid state parameter" });
      }

      let userInfo: { openId: string; name?: string; email?: string; avatar?: string };

      if (provider === "google") {
        const tokens = await googleOAuth.validateAuthorizationCode(code);
        const response = await fetch("https://openidconnect.googleapis.com/v1/userinfo", {
          headers: { Authorization: `Bearer ${tokens.accessToken}` },
        });
        const data = await response.json();
        userInfo = {
          openId: data.sub,
          name: data.name,
          email: data.email,
          avatar: data.picture,
        };
      } else if (provider === "github") {
        const tokens = await githubOAuth.validateAuthorizationCode(code);
        const userResponse = await fetch("https://api.github.com/user", {
          headers: { Authorization: `Bearer ${tokens.accessToken}` },
        });
        const userData = await userResponse.json();

        const emailResponse = await fetch("https://api.github.com/user/emails", {
          headers: { Authorization: `Bearer ${tokens.accessToken}` },
        });
        const emails = await emailResponse.json();
        const primaryEmail = emails.find((e: any) => e.primary)?.email || emails[0]?.email;

        userInfo = {
          openId: `github-${userData.id}`,
          name: userData.name || userData.login,
          email: primaryEmail,
          avatar: userData.avatar_url,
        };
      } else {
        return res.status(400).json({ error: "Unknown OAuth provider" });
      }

      if (!userInfo.openId) {
        return res.status(400).json({ error: "Failed to get user ID from OAuth provider" });
      }

      // Create or update user in database
      await db.upsertUser({
        openId: userInfo.openId,
        name: userInfo.name || null,
        email: userInfo.email || null,
        loginMethod: provider,
        lastSignedIn: new Date(),
      });

      // Create session token
      const sessionToken = await sdk.createSessionToken(userInfo.openId, {
        name: userInfo.name || "User",
        expiresInMs: ONE_YEAR_MS,
      });

      // Set cookie
      const cookieOptions = getSessionCookieOptions(req);
      res.cookie(COOKIE_NAME, sessionToken, { ...cookieOptions, maxAge: ONE_YEAR_MS });

      console.log(`[OAuth] ${provider} login successful for user:`, userInfo.email || userInfo.openId);

      // Clear state cookie
      res.clearCookie("oauth_state");

      // Redirect to dashboard
      res.redirect(302, "/dashboard");
    } catch (error) {
      console.error("[OAuth] Callback failed", error);
      res.status(500).json({ error: "OAuth callback failed", details: String(error) });
    }
  });
}
