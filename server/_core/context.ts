import type { CreateExpressContextOptions } from "@trpc/server/adapters/express";
import type { User } from "../../drizzle/schema";
import { sdk } from "./sdk";

export type TrpcContext = {
  req: CreateExpressContextOptions["req"];
  res: CreateExpressContextOptions["res"];
  user: User | null;
};

export async function createContext(
  opts: CreateExpressContextOptions
): Promise<TrpcContext> {
  let user: User | null = null;

  try {
    user = await sdk.authenticateRequest(opts.req);
  } catch (error) {
    // Authentication is optional for public procedures.
    // Log error but continue with user = null
    const err = error instanceof Error ? error.message : String(error);
    console.debug(`[Auth] Request unauthenticated: ${err}`);
    user = null;
  }

  return {
    req: opts.req,
    res: opts.res,
    user,
  };
}
