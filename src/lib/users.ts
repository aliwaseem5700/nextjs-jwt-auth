import { randomUUID } from "crypto";
import fs from "fs/promises";
import path from "path";

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: string;
}

const LOCAL_DATA_FILE = path.join(process.cwd(), ".data", "users.json");
const FALLBACK_DATA_FILE = path.join("/tmp", "nextjs-jwt-auth-users.json");

let memoryStore: UserRecord[] | null = null;
let resolvedFilePath: string | null = null;

async function ensureStoreFile(): Promise<string> {
  if (resolvedFilePath) return resolvedFilePath;

  for (const candidate of [LOCAL_DATA_FILE, FALLBACK_DATA_FILE]) {
    try {
      await fs.mkdir(path.dirname(candidate), { recursive: true });
      try {
        await fs.access(candidate);
      } catch {
        await fs.writeFile(candidate, "[]", "utf8");
      }
      resolvedFilePath = candidate;
      return candidate;
    } catch {
      // Try next writable location (e.g., /tmp on read-only serverless fs)
    }
  }

  throw new Error("No writable storage path available for users.");
}

async function readUsers(): Promise<UserRecord[]> {
  if (memoryStore !== null) {
    return memoryStore;
  }

  try {
    const filePath = await ensureStoreFile();
    const raw = await fs.readFile(filePath, "utf8");
    const parsed = JSON.parse(raw);
    memoryStore = Array.isArray(parsed) ? (parsed as UserRecord[]) : [];
    return memoryStore;
  } catch {
    memoryStore = [];
    return memoryStore;
  }
}

async function writeUsers(users: UserRecord[]): Promise<void> {
  memoryStore = users;
  try {
    const filePath = await ensureStoreFile();
    await fs.writeFile(filePath, JSON.stringify(users, null, 2), "utf8");
  } catch {
    // Keep in-memory store if disk write fails
  }
}

export async function findUserByEmail(
  email: string
): Promise<UserRecord | undefined> {
  const normalized = email.trim().toLowerCase();
  const users = await readUsers();
  return users.find((user) => user.email.toLowerCase() === normalized);
}

export async function createUser(input: {
  name: string;
  email: string;
  passwordHash: string;
}): Promise<UserRecord> {
  const users = await readUsers();
  const normalizedEmail = input.email.trim().toLowerCase();

  const existing = users.find(
    (user) => user.email.toLowerCase() === normalizedEmail
  );
  if (existing) {
    throw new Error("USER_EXISTS");
  }

  const newUser: UserRecord = {
    id: randomUUID(),
    name: input.name.trim(),
    email: normalizedEmail,
    passwordHash: input.passwordHash,
    createdAt: new Date().toISOString(),
  };

  await writeUsers([...users, newUser]);
  return newUser;
}
