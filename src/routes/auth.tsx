import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { store } from "@/lib/store";
import { loginUser, registerUser } from "@/lib/user.service";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [{ title: "Login or Register — Charvex Global" }] }),
  component: AuthPage,
});

function AuthPage() {
  const [mode, setMode] = useState<"login" | "register">("register");
  const [form, setForm] = useState({ fullName: "", email: "", mobile: "", password: "" });
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      if (mode === "register") {
        if (!form.fullName.trim() || !form.email.trim() || !form.password) {
          setError("Please fill all required fields.");
          return;
        }
        await registerUser(form);
      } else {
        await loginUser(form.email, form.password);
      }
      navigate({ to: "/quiz" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <SiteNav />
      <div className="mx-auto max-w-md px-6 py-20">
        <div className="bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
          <h1 className="font-display text-2xl font-bold">{mode === "register" ? "Create your account" : "Welcome back"}</h1>
          <p className="mt-2 text-sm text-brand-muted">
            {mode === "register"
              ? "Register to take the aptitude assessment and unlock internship enrollment."
              : "Login to continue your internship journey."}
          </p>

          <div className="mt-6 flex gap-2 p-1 bg-slate-100 rounded-lg">
            {(["register", "login"] as const).map((m) => (
              <button
                key={m}
                onClick={() => { setMode(m); setError(null); }}
                className={`flex-1 py-2 text-xs font-bold uppercase tracking-wider rounded-md transition-colors ${
                  mode === m ? "bg-white text-obsidian shadow-sm" : "text-brand-muted"
                }`}
              >
                {m}
              </button>
            ))}
          </div>

          <form onSubmit={submit} className="mt-6 space-y-4">
            {mode === "register" && (
              <>
                <Field label="Full Name" value={form.fullName} onChange={(v) => setForm({ ...form, fullName: v })} />
                <Field label="Mobile Number" value={form.mobile} onChange={(v) => setForm({ ...form, mobile: v })} type="tel" />
              </>
            )}
            <Field label="Email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} type="email" />
            <Field label="Password" value={form.password} onChange={(v) => setForm({ ...form, password: v })} type="password" />

            {error && <div className="rounded-lg bg-red-50 border border-red-100 text-red-700 text-sm p-3">{error}</div>}

            <button type="submit" className="w-full rounded-lg bg-obsidian text-white py-3 font-bold hover:bg-slate-800 transition-colors">
              {mode === "register" ? "Register & Continue" : "Login"}
            </button>
          </form>

          <p className="mt-6 text-xs text-brand-muted text-center">
            By continuing you agree to the Charvex <Link to="/" className="underline">Terms</Link>.
          </p>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}

function Field({ label, value, onChange, type = "text" }: { label: string; value: string; onChange: (v: string) => void; type?: string }) {
  return (
    <div className="space-y-1">
      <label className="text-xs font-semibold uppercase text-brand-muted">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm focus:border-brand-accent focus:outline-none focus:ring-2 focus:ring-sky-100"
        required
      />
    </div>
  );
}
