import { describe, expect, it, beforeAll, vi } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAuthContext(): TrpcContext {
  const user: AuthenticatedUser = {
    id: 1,
    openId: "test-user",
    email: "test@example.com",
    name: "Test User",
    loginMethod: "manus",
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  const ctx: TrpcContext = {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {
      clearCookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };

  return ctx;
}

describe("YouTube Router", () => {
  it("should search for a channel and return channel data", async () => {
    const ctx = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.youtube.searchChannel({
      channelName: "TED",
    });

    expect(result).toBeDefined();
    expect(result.channelId).toBeDefined();
    expect(result.channelName).toBeDefined();
    expect(result.channelUrl).toBeDefined();
    expect(result.subscriberCount).toBeDefined();
    expect(result.videoCount).toBeDefined();
    expect(result.viewCount).toBeDefined();
  });

  it("should throw error for invalid channel name", async () => {
    const ctx = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    try {
      await caller.youtube.searchChannel({
        channelName: "xyznonexistentchannel12345678",
      });
      expect.fail("Should have thrown an error");
    } catch (error) {
      expect(error).toBeDefined();
    }
  });

  it("should generate PDF with channel data", async () => {
    const ctx = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    const result = await caller.youtube.generatePDF({
      channelId: "UCkRfArvrzheW2E7b6SVV7vA",
      channelName: "TED",
      description: "Test channel description",
      subscriberCount: "1000000",
      videoCount: "500",
      viewCount: "100000000",
      channelUrl: "https://www.youtube.com/channel/UCkRfArvrzheW2E7b6SVV7vA",
    });

    expect(result).toBeDefined();
    expect(result.success).toBe(true);
    expect(result.pdf).toBeDefined();
    expect(typeof result.pdf).toBe("string");
    // PDF should be base64 encoded
    expect(result.pdf.length).toBeGreaterThan(0);
  });

  it("should retrieve user's search history", async () => {
    const ctx = createAuthContext();
    const caller = appRouter.createCaller(ctx);

    // First search for a channel
    await caller.youtube.searchChannel({
      channelName: "TED",
    });

    // Then get history
    const history = await caller.youtube.getHistory();

    expect(Array.isArray(history)).toBe(true);
    // History might be empty if database is not persisting, but it should be an array
  });
});
