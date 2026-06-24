import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { store } from "@/lib/store";
import type { User, Enrollment } from "@/lib/types";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Restricted — Charvex Global" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: AdminGate,
});

// Admin-only credentials. Students do NOT receive these.
// All three values are required to unlock the panel.
const ADMIN_USERNAME = "charvex.admin";
const ADMIN_PASSWORD = "Cx@Adm!n#2026$Secure";
const ADMIN_MASTER_KEY = "CXG-MK-9F4Q-2026-ALPHA";

const SESSION_KEY = "charvex:admin:session";
const ATTEMPTS_KEY = "charvex:admin:attempts";
const LOCK_KEY = "charvex:admin:lockedUntil";
const MAX_ATTEMPTS = 5;
const LOCK_MINUTES = 15;

function AdminGate() {
  const [authed, setAuthed] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const token = sessionStorage.getItem(SESSION_KEY);
    if (token === "ok") setAuthed(true);
  }, []);

  if (!authed) return <AdminLogin onSuccess={() => setAuthed(true)} />;
  return <AdminPanel onLogout={() => { sessionStorage.removeItem(SESSION_KEY); setAuthed(false); }} />;
}

function AdminLogin({ onSuccess }: { onSuccess: () => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [masterKey, setMasterKey] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [lockMsg, setLockMsg] = useState<string | null>(null);

  useEffect(() => {
    const until = Number(localStorage.getItem(LOCK_KEY) || 0);
    if (until && Date.now() < until) {
      const mins = Math.ceil((until - Date.now()) / 60000);
      setLockMsg(`Too many failed attempts. Locked for ~${mins} min.`);
    }
  }, []);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const until = Number(localStorage.getItem(LOCK_KEY) || 0);
    if (until && Date.now() < until) {
      const mins = Math.ceil((until - Date.now()) / 60000);
      setLockMsg(`Access locked. Try again in ~${mins} min.`);
      return;
    }

    const ok =
      username.trim() === ADMIN_USERNAME &&
      password === ADMIN_PASSWORD &&
      masterKey === ADMIN_MASTER_KEY;

    if (ok) {
      localStorage.removeItem(ATTEMPTS_KEY);
      localStorage.removeItem(LOCK_KEY);
      sessionStorage.setItem(SESSION_KEY, "ok");
      onSuccess();
      return;
    }

    const attempts = Number(localStorage.getItem(ATTEMPTS_KEY) || 0) + 1;
    localStorage.setItem(ATTEMPTS_KEY, String(attempts));
    if (attempts >= MAX_ATTEMPTS) {
      const lockUntil = Date.now() + LOCK_MINUTES * 60 * 1000;
      localStorage.setItem(LOCK_KEY, String(lockUntil));
      setLockMsg(`Too many failed attempts. Locked for ${LOCK_MINUTES} min.`);
    } else {
      setError(`Invalid credentials. ${MAX_ATTEMPTS - attempts} attempt(s) remaining.`);
    }
    setPassword("");
    setMasterKey("");
  }

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 flex flex-col">
      <SiteNav />
      <div className="flex-1 flex items-center justify-center px-6 py-16">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md bg-slate-800/80 backdrop-blur border border-slate-700 rounded-2xl p-8 shadow-2xl"
        >
          <div className="text-center mb-6">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400">Restricted Area</span>
            <h1 className="mt-2 font-display text-2xl font-bold">Administrator Login</h1>
            <p className="text-xs text-slate-400 mt-2">
              This area is reserved for Charvex Global staff. Student accounts cannot access this panel.
            </p>
          </div>

          {lockMsg && (
            <div className="mb-4 rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-300">
              {lockMsg}
            </div>
          )}

          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Username</label>
          <input
            type="text"
            autoComplete="off"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full mb-4 rounded-lg bg-slate-900 border border-slate-700 px-3 py-2 text-sm focus:outline-none focus:border-amber-400"
            required
          />

          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Password</label>
          <input
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full mb-4 rounded-lg bg-slate-900 border border-slate-700 px-3 py-2 text-sm focus:outline-none focus:border-amber-400"
            required
          />

          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">Master Key</label>
          <input
            type="password"
            autoComplete="off"
            value={masterKey}
            onChange={(e) => setMasterKey(e.target.value)}
            placeholder="CXG-MK-XXXX-XXXX-XXXX"
            className="w-full mb-2 rounded-lg bg-slate-900 border border-slate-700 px-3 py-2 text-sm font-mono focus:outline-none focus:border-amber-400"
            required
          />
          <p className="text-[10px] text-slate-500 mb-4">
            All three credentials are required. Failed attempts are rate-limited.
          </p>

          {error && (
            <div className="mb-4 rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-xs text-red-300">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full rounded-lg bg-amber-400 text-slate-900 font-bold py-2.5 text-sm hover:bg-amber-300 transition"
          >
            Unlock Admin Panel
          </button>
        </form>
      </div>
      <SiteFooter />
    </div>
  );
}

function AdminPanel({ onLogout }: { onLogout: () => void }) {
  const [users, setUsers] = useState<User[]>([]);
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);

  useEffect(() => {
    const refresh = () => {
      setUsers(store.getUsers());
      setEnrollments(store.getEnrollments());
    };
    refresh();
    window.addEventListener("charvex:change", refresh);
    return () => window.removeEventListener("charvex:change", refresh);
  }, []);

  const revenue = enrollments.filter((e) => e.paid).reduce((s, e) => s + e.fee, 0);
  const active = enrollments.filter((e) => e.paid && !e.completed).length;
  const completed = enrollments.filter((e) => e.completed).length;

  function updateDates(e: Enrollment, field: "startDate" | "endDate", value: string) {
    store.saveEnrollment({ ...e, [field]: new Date(value).toISOString() });
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <SiteNav />
      <div className="mx-auto max-w-7xl px-6 py-12">
        <header className="mb-12 flex items-start justify-between gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">Internal</span>
            <h1 className="mt-2 font-display text-4xl font-bold">Admin Panel</h1>
            <p className="text-brand-muted text-sm mt-1">Manage students, enrollments, and program dates.</p>
          </div>
          <button
            onClick={onLogout}
            className="shrink-0 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-700 hover:bg-slate-100"
          >
            Sign out
          </button>
        </header>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          <Stat k="Total Students" v={users.length.toString()} />
          <Stat k="Active Interns" v={active.toString()} />
          <Stat k="Completed" v={completed.toString()} />
          <Stat k="Revenue" v={`₹${revenue.toLocaleString("en-IN")}`} />
        </div>

        <section className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center">
            <h2 className="font-display text-lg font-bold">Enrollments</h2>
            <span className="text-xs text-brand-muted">{enrollments.length} total</span>
          </div>
          {enrollments.length === 0 ? (
            <div className="p-10 text-center text-sm text-brand-muted">No enrollments yet.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 text-[10px] font-bold uppercase tracking-wider text-brand-muted">
                  <tr>
                    <th className="text-left p-3">Internship ID</th>
                    <th className="text-left p-3">Student</th>
                    <th className="text-left p-3">Domain</th>
                    <th className="text-left p-3">Dur</th>
                    <th className="text-left p-3">Start</th>
                    <th className="text-left p-3">End</th>
                    <th className="text-left p-3">Fee</th>
                    <th className="text-left p-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {enrollments.map((e) => {
                    const u = users.find((x) => x.id === e.userId);
                    return (
                      <tr key={e.id} className="hover:bg-slate-50">
                        <td className="p-3 font-mono text-xs">{e.internshipId}</td>
                        <td className="p-3">{u?.fullName ?? "—"}<div className="text-[10px] text-brand-muted">{u?.email}</div></td>
                        <td className="p-3">{e.domain}</td>
                        <td className="p-3">{e.durationMonths}m</td>
                        <td className="p-3">
                          <input type="date" defaultValue={e.startDate.slice(0, 10)}
                            onChange={(ev) => updateDates(e, "startDate", ev.target.value)}
                            className="text-xs border border-slate-200 rounded px-2 py-1" />
                        </td>
                        <td className="p-3">
                          <input type="date" defaultValue={e.endDate.slice(0, 10)}
                            onChange={(ev) => updateDates(e, "endDate", ev.target.value)}
                            className="text-xs border border-slate-200 rounded px-2 py-1" />
                        </td>
                        <td className="p-3 font-semibold">₹{e.fee.toLocaleString("en-IN")}</td>
                        <td className="p-3">
                          <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded ${
                            e.completed ? "bg-emerald-50 text-emerald-700" :
                            e.paid ? "bg-sky-50 text-brand-accent" : "bg-red-50 text-red-600"
                          }`}>
                            {e.completed ? "Completed" : e.paid ? "Active" : "Unpaid"}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 mt-8 p-6">
          <h2 className="font-display text-lg font-bold mb-4">Registered Students</h2>
          {users.length === 0 ? (
            <p className="text-sm text-brand-muted">No registrations yet.</p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {users.map((u) => (
                <div key={u.id} className="rounded-lg border border-slate-100 p-4">
                  <div className="font-bold">{u.fullName}</div>
                  <div className="text-xs text-brand-muted">{u.email}</div>
                  <div className="text-[10px] text-brand-muted mt-1">{u.mobile}</div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
      <SiteFooter />
    </div>
  );
}

function Stat({ k, v }: { k: string; v: string }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-5">
      <div className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">{k}</div>
      <div className="mt-2 font-display text-2xl font-extrabold">{v}</div>
    </div>
  );
}
