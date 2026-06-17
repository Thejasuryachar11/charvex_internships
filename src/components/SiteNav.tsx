import { Link, useNavigate, useRouter } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { store } from "@/lib/store";
import type { User } from "@/lib/types";
import logo from "@/assets/charvex-logo.png.asset.json";

export function SiteNav() {
  const [user, setUser] = useState<User | null>(null);
  const navigate = useNavigate();
  const router = useRouter();

  useEffect(() => {
    const sync = () => setUser(store.getCurrentUser());
    sync();
    window.addEventListener("charvex:change", sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener("charvex:change", sync);
      window.removeEventListener("storage", sync);
    };
  }, []);

  function onLogout() {
    store.logout();
    router.invalidate();
    navigate({ to: "/" });
  }

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="size-8 rounded-sm bg-obsidian flex items-center justify-center text-white font-bold font-display">C</div>
          <span className="font-display text-xl font-bold tracking-tight text-obsidian">
            CHARVEX <span className="text-brand-accent">GLOBAL</span>
          </span>
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-sm font-medium text-brand-muted hover:text-obsidian transition-colors" activeOptions={{ exact: true }} activeProps={{ className: "text-obsidian" }}>Home</Link>
          <Link to="/quiz" className="text-sm font-medium text-brand-muted hover:text-obsidian transition-colors" activeProps={{ className: "text-obsidian" }}>Assessment</Link>
          <Link to="/programs" className="text-sm font-medium text-brand-muted hover:text-obsidian transition-colors" activeProps={{ className: "text-obsidian" }}>Programs</Link>
          {user && (
            <Link to="/dashboard" className="text-sm font-medium text-brand-muted hover:text-obsidian transition-colors" activeProps={{ className: "text-obsidian" }}>Dashboard</Link>
          )}
          <Link to="/admin" className="text-sm font-medium text-brand-muted hover:text-obsidian transition-colors" activeProps={{ className: "text-obsidian" }}>Admin</Link>
        </div>
        <div className="flex items-center gap-3">
          {user ? (
            <>
              <span className="hidden sm:inline text-xs text-brand-muted">Hi, {user.fullName.split(" ")[0]}</span>
              <button onClick={onLogout} className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-obsidian hover:bg-slate-50 transition-all">Sign out</button>
            </>
          ) : (
            <Link to="/auth" className="rounded-full bg-obsidian px-5 py-2 text-sm font-semibold text-white hover:bg-slate-800 transition-all shadow-lg shadow-obsidian/10">Student Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
}
