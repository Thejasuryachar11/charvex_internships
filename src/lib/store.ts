// Browser-only mock data store backed by localStorage.
// All values keyed under "charvex.*". Replace with real backend later.
import type { User, QuizAttempt, Enrollment } from "./types";

const K = {
  users: "charvex.users",
  attempts: "charvex.attempts",
  enrollments: "charvex.enrollments",
  session: "charvex.session", // currently logged-in user id
};

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function write<T>(key: string, value: T) {
  if (typeof window === "undefined") return;
  localStorage.setItem(key, JSON.stringify(value));
  // notify same-tab listeners
  window.dispatchEvent(new CustomEvent("charvex:change", { detail: key }));
}

// --- Password hashing (SHA-256 + per-user salt via Web Crypto) ---
// Passwords are NEVER stored in plaintext. We persist `<saltHex>:<hashHex>`.
// This is a minimum bar for a localStorage prototype — for production-grade
// credential storage, migrate auth to a real backend (Lovable Cloud / Supabase Auth).
function toHex(buf: ArrayBuffer): string {
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}
async function hashPassword(password: string, saltHex: string): Promise<string> {
  const enc = new TextEncoder().encode(`${saltHex}:${password}`);
  const digest = await crypto.subtle.digest("SHA-256", enc);
  return toHex(digest);
}
async function makePasswordRecord(password: string): Promise<string> {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const saltHex = toHex(salt.buffer);
  const hash = await hashPassword(password, saltHex);
  return `${saltHex}:${hash}`;
}
async function verifyPassword(password: string, record: string): Promise<boolean> {
  const [saltHex, expected] = record.split(":");
  if (!saltHex || !expected) return false;
  const actual = await hashPassword(password, saltHex);
  // length-equal compare; not a high-value timing target for a local prototype
  if (actual.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < actual.length; i++) diff |= actual.charCodeAt(i) ^ expected.charCodeAt(i);
  return diff === 0;
}

export const store = {
  // Users + session
  getUsers: () => read<User[]>(K.users, []),
  getUser: (id: string) => read<User[]>(K.users, []).find((u) => u.id === id) ?? null,
  getCurrentUser: (): User | null => {
    const id = read<string | null>(K.session, null);
    return id ? store.getUser(id) : null;
  },
  register: async (data: Omit<User, "id" | "createdAt">): Promise<User> => {
    const users = store.getUsers();
    if (users.some((u) => u.email.toLowerCase() === data.email.toLowerCase())) {
      throw new Error("Email already registered. Please login instead.");
    }
    const passwordRecord = await makePasswordRecord(data.password);
    const user: User = {
      ...data,
      password: passwordRecord, // store hash, never plaintext
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    write(K.users, [...users, user]);
    write(K.session, user.id);
    return user;
  },
  login: async (email: string, password: string): Promise<User> => {
    const u = store.getUsers().find((x) => x.email.toLowerCase() === email.toLowerCase());
    if (!u || !(await verifyPassword(password, u.password))) {
      throw new Error("Invalid email or password.");
    }
    write(K.session, u.id);
    return u;
  },
  logout: () => write<string | null>(K.session, null),

  // Quiz
  getAttempts: (userId?: string) => {
    const all = read<QuizAttempt[]>(K.attempts, []);
    return userId ? all.filter((a) => a.userId === userId) : all;
  },
  bestAttempt: (userId: string) =>
    store.getAttempts(userId).sort((a, b) => b.score - a.score)[0] ?? null,
  saveAttempt: (a: Omit<QuizAttempt, "id" | "date" | "certificateId">): QuizAttempt => {
    const all = read<QuizAttempt[]>(K.attempts, []);
    const att: QuizAttempt = {
      ...a,
      id: crypto.randomUUID(),
      date: new Date().toISOString(),
      certificateId: `CG-AQT-${Date.now().toString().slice(-8)}`,
    };
    write(K.attempts, [...all, att]);
    return att;
  },

  // Enrollments
  getEnrollments: (userId?: string) => {
    const all = read<Enrollment[]>(K.enrollments, []);
    return userId ? all.filter((e) => e.userId === userId) : all;
  },
  getEnrollment: (id: string) => read<Enrollment[]>(K.enrollments, []).find((e) => e.id === id) ?? null,
  saveEnrollment: (e: Enrollment) => {
    const all = read<Enrollment[]>(K.enrollments, []);
    const next = all.some((x) => x.id === e.id)
      ? all.map((x) => (x.id === e.id ? e : x))
      : [...all, e];
    write(K.enrollments, next);
  },
};

export function calcEndDate(startISO: string, months: number): string {
  const d = new Date(startISO);
  d.setMonth(d.getMonth() + months);
  return d.toISOString();
}

export function progressPct(start: string, end: string): number {
  const s = new Date(start).getTime();
  const e = new Date(end).getTime();
  const n = Date.now();
  if (n <= s) return 0;
  if (n >= e) return 100;
  return Math.round(((n - s) / (e - s)) * 100);
}
