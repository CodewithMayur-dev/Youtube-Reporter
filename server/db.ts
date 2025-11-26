import type { InsertChannelSearch, User, InsertUser } from "../drizzle/schema";

type Quota = { allowed: boolean; remaining: number };

const searches = new Map<number, InsertChannelSearch[]>();
const searchCounts = new Map<number, number>();
const pdfStore = new Map<number, string[]>();
const users = new Map<number, User>();
const usersByOpenId = new Map<string, User>();

let nextUserId = 1;

export async function getUserByOpenId(openId: string) {
  return usersByOpenId.get(openId) ?? null;
}

export async function upsertUser(data: Partial<InsertUser> & { openId: string }) {
  // Validate openId
  if (!data.openId || data.openId.trim() === "") {
    throw new Error("openId cannot be empty");
  }

  let user = usersByOpenId.get(data.openId);

  if (user) {
    // Update existing user
    user = {
      ...user,
      name: data.name !== undefined ? data.name : user.name,
      email: data.email !== undefined ? data.email : user.email,
      loginMethod: data.loginMethod !== undefined ? data.loginMethod : user.loginMethod,
      lastSignedIn: data.lastSignedIn !== undefined ? data.lastSignedIn : user.lastSignedIn,
      updatedAt: new Date(),
    };
    users.set(user.id, user);
    usersByOpenId.set(data.openId, user);
  } else {
    // Create new user
    user = {
      id: nextUserId++,
      openId: data.openId,
      name: data.name ?? null,
      email: data.email ?? null,
      loginMethod: data.loginMethod ?? null,
      role: "user",
      createdAt: new Date(),
      updatedAt: new Date(),
      lastSignedIn: data.lastSignedIn ?? new Date(),
    };
    users.set(user.id, user);
    usersByOpenId.set(data.openId, user);
  }

  return user;
}

export async function saveChannelSearch(userId: number, data: InsertChannelSearch) {
  const arr = searches.get(userId) ?? [];
  arr.unshift(data);
  searches.set(userId, arr);
  return data as any;
}

export async function getUserChannelSearches(userId: number) {
  return searches.get(userId) ?? [];
}

export async function checkSearchQuota(userId: number): Promise<Quota> {
  const count = searchCounts.get(userId) ?? 0;
  const limit = 1000;
  return { allowed: count < limit, remaining: Math.max(0, limit - count) };
}

export async function incrementSearchCount(userId: number) {
  const count = searchCounts.get(userId) ?? 0;
  searchCounts.set(userId, count + 1);
  return count + 1;
}

export async function savePdfGeneration(userId: number, base64Pdf: string) {
  const arr = pdfStore.get(userId) ?? [];
  arr.push(base64Pdf);
  pdfStore.set(userId, arr);
  return { success: true };
}

export async function clearTestState() {
  searches.clear();
  searchCounts.clear();
  pdfStore.clear();
  users.clear();
  usersByOpenId.clear();
  nextUserId = 1;
}
