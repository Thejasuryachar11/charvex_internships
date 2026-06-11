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

export const store = {
  // Users + session
  getUsers: () => read<User[]>(K.users, []),
  getUser: (id: string) => read<User[]>(K.users, []).find((u) => u.id === id) ?? null,
  getCurrentUser: (): User | null => {
    const id = read<string | null>(K.session, null);
    return id ? store.getUser(id) : null;
  },
  register: (data: Omit<User, "id" | "createdAt">): User => {
    const users = store.getUsers();
    if (users.some((u) => u.email.toLowerCase() === data.email.toLowerCase())) {
      throw new Error("Email already registered. Please login instead.");
    }
    const user: User = { ...data, id: crypto.randomUUID(), createdAt: new Date().toISOString() };
    write(K.users, [...users, user]);
    write(K.session, user.id);
    return user;
  },
  login: (email: string, password: string): User => {
    const u = store.getUsers().find((x) => x.email.toLowerCase() === email.toLowerCase() && x.password === password);
    if (!u) throw new Error("Invalid email or password.");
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
