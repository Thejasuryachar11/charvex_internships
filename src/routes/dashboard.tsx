import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { store, progressPct } from "@/lib/store";
import { downloadOfferLetter, downloadCompletionCertificate, downloadFeeReceipt, downloadAssessmentCertificate } from "@/lib/pdf";
import type { Enrollment, User } from "@/lib/types";

export const Route = createFileRoute("/dashboard")({
  head: () => ({ meta: [{ title: "Student Dashboard — Charvex Global" }] }),
  component: Dashboard,
});

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [enrollments, setEnrollments] = useState<Enrollment[]>([]);

  useEffect(() => {
    const u = store.getCurrentUser();
    if (!u) { navigate({ to: "/auth" }); return; }
    setUser(u);
    setEnrollments(store.getEnrollments(u.id).sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
  }, [navigate]);

  if (!user) return null;

  const active = enrollments.find((e) => e.paid && !e.completed) ?? enrollments.find((e) => e.paid) ?? enrollments[0];
  const bestAttempt = store.bestAttempt(user.id);

  return (
    <div className="min-h-screen bg-slate-50">
      <SiteNav />
      <div className="mx-auto max-w-7xl px-6 py-12">
        <header className="flex items-end justify-between mb-12 flex-wrap gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">Command Center</span>
            <h1 className="mt-2 font-display text-4xl font-bold">Welcome, {user.fullName}</h1>
            <p className="text-brand-muted text-sm mt-1">{active ? `Program ID: ${active.internshipId}` : "No active program yet."}</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-sm font-bold text-obsidian">{user.email}</p>
              <p className="text-xs text-brand-muted">{user.mobile || "—"}</p>
            </div>
            <div className="size-10 rounded-full bg-obsidian text-white flex items-center justify-center font-display font-bold">
              {user.fullName[0]?.toUpperCase()}
            </div>
          </div>
        </header>

        {!active ? <EmptyState bestAttempt={!!bestAttempt?.passed} /> : (
          <ActiveEnrollment user={user} enrollment={active} bestAttempt={bestAttempt} />
        )}

        {enrollments.length > 1 && (
          <section className="mt-16">
            <h2 className="font-display text-2xl font-bold mb-6">Past & Other Enrollments</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {enrollments.filter((e) => e.id !== active?.id).map((e) => (
                <div key={e.id} className="bg-white rounded-2xl border border-slate-200 p-5">
                  <div className="text-xs font-bold uppercase tracking-wider text-brand-muted">{e.internshipId}</div>
                  <div className="mt-1 font-display font-bold">{e.domain}</div>
                  <div className="mt-2 text-xs text-brand-muted">{e.durationMonths} mo • {e.mode}</div>
                  <div className="mt-3 text-xs font-bold">
                    {e.paid ? (e.completed ? <span className="text-emerald-600">Completed</span> : <span className="text-brand-accent">Active</span>) : <span className="text-red-600">Unpaid</span>}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
      <SiteFooter />
    </div>
  );
}

function EmptyState({ bestAttempt }: { bestAttempt: boolean }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
      <h2 className="font-display text-2xl font-bold">You haven't enrolled yet</h2>
      <p className="mt-2 text-brand-muted">
        {bestAttempt ? "You've passed the assessment — configure your program now." : "Start by qualifying our 30-question aptitude assessment."}
      </p>
      <div className="mt-6 flex gap-3 justify-center">
        {!bestAttempt && (
          <Link to="/quiz" className="rounded-lg bg-obsidian text-white px-6 py-3 font-bold">Take the Assessment</Link>
        )}
        <Link to="/enroll" className="rounded-lg bg-brand-accent text-white px-6 py-3 font-bold">Configure Program</Link>
      </div>
    </div>
  );
}

function ActiveEnrollment({ user, enrollment, bestAttempt }: {
  user: User;
  enrollment: Enrollment;
  bestAttempt: ReturnType<typeof store.bestAttempt>;
}) {
  const pct = progressPct(enrollment.startDate, enrollment.endDate);
  const isComplete = pct >= 100;

  // Build mentorship schedule: 1 session per week from start to end
  const sessions = useMemo(() => buildSessions(enrollment), [enrollment]);

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
      {/* Left: Status / Documents */}
      <div className="md:col-span-1 space-y-4">
        <div className="rounded-xl border border-slate-100 bg-slate-50 p-5">
          <p className="text-[10px] font-bold uppercase text-brand-muted mb-4">Status</p>
          <div className="space-y-3">
            <StatusDot ok label="Assessment Passed" />
            <StatusDot ok={enrollment.paid} label="Payment Completed" />
            <StatusDot ok label="Offer Letter Issued" />
            <StatusDot ok={isComplete} label="Internship Completion" />
          </div>
        </div>

        <div className="rounded-xl border border-sky-100 bg-sky-50 p-5">
          <p className="text-xs font-bold text-brand-accent mb-3">Documents</p>
          <div className="space-y-2">
            <DocButton onClick={() => downloadOfferLetter({
              name: user.fullName,
              internshipId: enrollment.internshipId,
              domain: enrollment.domain,
              durationMonths: enrollment.durationMonths,
              mode: enrollment.mode,
              startDate: enrollment.startDate,
              endDate: enrollment.endDate,
            })}>Offer Letter</DocButton>

            {enrollment.paid && enrollment.paymentId && (
              <DocButton onClick={() => downloadFeeReceipt({
                name: user.fullName,
                internshipId: enrollment.internshipId,
                amount: enrollment.fee,
                paymentId: enrollment.paymentId!,
                date: enrollment.createdAt,
              })}>Fee Receipt</DocButton>
            )}

            {bestAttempt?.passed && (
              <DocButton onClick={() => downloadAssessmentCertificate({
                name: user.fullName,
                score: bestAttempt.score,
                total: bestAttempt.total,
                date: bestAttempt.date,
                certificateId: bestAttempt.certificateId,
              })}>Assessment Certificate</DocButton>
            )}

            <DocButton
              disabled={!isComplete}
              onClick={() => downloadCompletionCertificate({
                name: user.fullName,
                domain: enrollment.domain,
                durationMonths: enrollment.durationMonths,
                internshipId: enrollment.internshipId,
              })}
            >
              Completion Certificate {isComplete ? "" : "(locked)"}
            </DocButton>
          </div>
        </div>
      </div>

      {/* Main: Internship details + progress */}
      <div className="md:col-span-2 rounded-2xl border border-slate-200 p-8 bg-white">
        <div className="flex justify-between items-start">
          <div>
            <h4 className="font-display text-lg font-bold">{enrollment.domain}</h4>
            <p className="text-xs text-brand-muted mt-1">{enrollment.durationMonths}-month {enrollment.mode} program</p>
          </div>
          <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded ${
            isComplete ? "bg-emerald-50 text-emerald-700" : "bg-sky-50 text-brand-accent"
          }`}>
            {isComplete ? "Completed" : "In Progress"}
          </span>
        </div>

        <div className="mt-8">
          <div className="flex justify-between text-xs font-bold mb-2">
            <span>Program Progress</span>
            <span>{pct}%</span>
          </div>
          <div className="h-2 w-full rounded-full bg-slate-100">
            <div className="h-full rounded-full bg-brand-accent shadow-[0_0_15px_rgba(2,132,199,0.3)] transition-all" style={{ width: `${pct}%` }} />
          </div>
          <div className="mt-6 grid grid-cols-3 text-center text-xs">
            <Phase t="Orientation" done />
            <Phase t="Technical Phase" done={pct > 30} active={pct > 0 && pct < 100} />
            <Phase t="Certification" done={isComplete} />
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4">
          <DataBox k="Start Date" v={new Date(enrollment.startDate).toLocaleDateString()} />
          <DataBox k="End Date" v={new Date(enrollment.endDate).toLocaleDateString()} />
          <DataBox k="Branch" v={enrollment.branch} />
          <DataBox k="Education" v={enrollment.education} />
          <DataBox k="College" v={enrollment.college} />
          <DataBox k="USN" v={enrollment.usn} />
        </div>

        <div className="mt-8 rounded-xl border border-slate-200 p-5 flex items-center justify-between flex-wrap gap-3">
          <div>
            <p className="text-sm font-bold">Continue your journey</p>
            <p className="text-xs text-brand-muted mt-1">Extend or add another internship after completion.</p>
          </div>
          <Link to="/enroll" className="rounded-lg bg-obsidian text-white px-5 py-2.5 text-sm font-bold hover:bg-slate-800">
            + Continue Internship
          </Link>
        </div>
      </div>

      {/* Mentorship schedule */}
      <div className="md:col-span-1 rounded-2xl bg-obsidian p-6 text-white">
        <p className="text-[10px] font-bold uppercase tracking-widest text-white/50 mb-4">Mentorship Schedule</p>
        <div className="space-y-5 max-h-[500px] overflow-auto pr-1">
          {sessions.map((s, i) => {
            const past = new Date(s.date).getTime() < Date.now();
            return (
              <div key={i} className={`flex gap-4 ${past ? "opacity-50" : ""}`}>
                <div className="text-center shrink-0">
                  <p className="text-xs font-bold uppercase">{new Date(s.date).toLocaleString("en-US", { month: "short" })}</p>
                  <p className="text-xl font-bold">{new Date(s.date).getDate()}</p>
                </div>
                <div className="border-l border-white/20 pl-4">
                  <p className="text-xs font-bold">{s.title}</p>
                  <p className="text-[10px] text-white/60">{s.time}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function buildSessions(e: Enrollment): Array<{ date: string; title: string; time: string }> {
  const titles = [
    "Orientation & Onboarding",
    "Technical Foundations",
    "1-on-1 Mentorship",
    "Industry Expert Session",
    "Project Kickoff",
    "Code Review & Feedback",
    "Resume Building",
    "Mock Interview",
    "System Design Workshop",
    "Career Strategy Session",
    "Capstone Review",
    "Final Presentation",
  ];
  const start = new Date(e.startDate).getTime();
  const end = new Date(e.endDate).getTime();
  const weeks = Math.max(1, Math.round((end - start) / (7 * 24 * 60 * 60 * 1000)));
  return Array.from({ length: weeks }, (_, i) => ({
    date: new Date(start + (i + 1) * 7 * 24 * 60 * 60 * 1000).toISOString(),
    title: `Week ${i + 1}: ${titles[i % titles.length]}`,
    time: i % 2 === 0 ? "10:00 AM IST · Zoom" : "04:00 PM IST · Zoom",
  }));
}

function StatusDot({ ok, label }: { ok: boolean; label: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className={`size-2 rounded-full ${ok ? "bg-emerald-500" : "bg-slate-300"}`} />
      <span className={`text-xs font-semibold ${ok ? "" : "text-brand-muted"}`}>{label}</span>
    </div>
  );
}

function DocButton({ children, onClick, disabled }: { children: React.ReactNode; onClick: () => void; disabled?: boolean }) {
  return (
    <button onClick={onClick} disabled={disabled}
      className="w-full text-left text-[11px] font-bold uppercase tracking-wider text-obsidian underline disabled:no-underline disabled:opacity-40">
      ↓ {children}
    </button>
  );
}

function Phase({ t, done, active }: { t: string; done?: boolean; active?: boolean }) {
  return (
    <div>
      <p className="text-xs font-bold">{t}</p>
      <p className={`text-[10px] ${done ? "text-emerald-500" : active ? "text-brand-accent italic" : "text-slate-300"}`}>
        {done ? "Completed" : active ? "In Progress" : "Locked"}
      </p>
    </div>
  );
}

function DataBox({ k, v }: { k: string; v: string }) {
  return (
    <div className="rounded-lg bg-slate-50 p-3 border border-slate-100">
      <p className="text-[10px] font-bold uppercase tracking-wider text-brand-muted">{k}</p>
      <p className="mt-1 text-sm font-semibold truncate" title={v}>{v || "—"}</p>
    </div>
  );
}
