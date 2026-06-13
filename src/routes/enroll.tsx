import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { store, calcEndDate } from "@/lib/store";
import {
  EDUCATION_BRANCHES, FEES, DOMAINS_TECHNICAL, DOMAINS_MANAGEMENT, DOMAINS_COMMON,
  type EducationCategory, type Enrollment,
} from "@/lib/types";
import type { User } from "@/lib/types";

export const Route = createFileRoute("/enroll")({
  head: () => ({ meta: [{ title: "Configure Your Program — Charvex Global" }] }),
  component: EnrollPage,
});

type Duration = 3 | 4 | 6 | 9 | 12;

function EnrollPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [eligible, setEligible] = useState(false);

  const [step, setStep] = useState(1);
  const [education, setEducation] = useState<EducationCategory | "">("");
  const [branch, setBranch] = useState("");
  const [domain, setDomain] = useState("");
  const [duration, setDuration] = useState<Duration | "">("");
  const [mode, setMode] = useState<"Online" | "Offline" | "">("");

  // student info
  const [info, setInfo] = useState({
    college: "", university: "", usn: "",
    currentYear: "", graduationYear: "",
    city: "", state: "", country: "India",
    placementGuidance: true,
  });

  useEffect(() => {
    const u = store.getCurrentUser();
    if (!u) { navigate({ to: "/auth" }); return; }
    setUser(u);
    const best = store.bestAttempt(u.id);
    setEligible(!!best?.passed);
    if (!best?.passed) navigate({ to: "/quiz" });
  }, [navigate]);

  const fee = duration ? FEES[duration] : 0;

  const domainOptions = useMemo(() => {
    const isTech = education === "Engineering" || education === "BCA" || education === "MCA" ||
      education === "Diploma" || (education === "BSc" && ["Computer Science", "Data Science"].includes(branch));
    const isMgmt = education === "MBA";
    return [
      ...(isTech ? DOMAINS_TECHNICAL : []),
      ...(isMgmt ? DOMAINS_MANAGEMENT : []),
      ...DOMAINS_COMMON,
    ];
  }, [education, branch]);

  function nextStep() { setStep(step + 1); }
  function prev() { setStep(Math.max(1, step - 1)); }

  function submit() {
    if (!user || !education || !branch || !domain || !duration || !mode) return;
    const startDate = new Date().toISOString();
    const enrollment: Enrollment = {
      id: crypto.randomUUID(),
      userId: user.id,
      internshipId: `CG-INT-${Date.now().toString().slice(-6)}`,
      education,
      branch,
      domain,
      durationMonths: duration,
      mode,
      ...info,
      fee,
      paid: false,
      startDate,
      endDate: calcEndDate(startDate, duration),
      createdAt: startDate,
      completed: false,
    };
    store.saveEnrollment(enrollment);
    navigate({ to: "/payment", search: { id: enrollment.id } });
  }

  if (!user || !eligible) return null;

  const canNext1 = !!education && !!branch;
  const canNext2 = !!domain;
  const canNext3 = !!duration && !!mode;
  const canSubmit = info.college && info.usn && info.currentYear && info.graduationYear && info.city;

  return (
    <div className="min-h-screen bg-slate-50">
      <SiteNav />
      <div className="mx-auto max-w-5xl px-6 py-16">
        <Stepper step={step} />

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8">
          <div className="bg-white rounded-2xl border border-slate-200 p-8">
            {step === 1 && (
              <Section title="Education Background" sub="Tell us about your academic track.">
                <Label>Education Category</Label>
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {(Object.keys(EDUCATION_BRANCHES) as EducationCategory[]).map((e) => (
                    <Chip key={e} active={education === e} onClick={() => { setEducation(e); setBranch(""); }}>{e}</Chip>
                  ))}
                </div>
                {education && (
                  <>
                    <Label>Branch / Specialization</Label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {EDUCATION_BRANCHES[education].map((b) => (
                        <Chip key={b} active={branch === b} onClick={() => setBranch(b)}>{b}</Chip>
                      ))}
                    </div>
                  </>
                )}
              </Section>
            )}

            {step === 2 && (
              <Section title="Domain Selection" sub="Pick the area you want to intern in.">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {domainOptions.map((d) => (
                    <Chip key={d} active={domain === d} onClick={() => setDomain(d)}>{d}</Chip>
                  ))}
                </div>
              </Section>
            )}

            {step === 3 && (
              <Section title="Choose Your Domain" sub="We provide internship + career guidance.">
                <Label>Internship Duration</Label>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mb-8">
                  {([3, 4, 6, 9, 12] as const).map((m) => (
                    <button
                      key={m}
                      onClick={() => setDuration(m)}
                      className={`rounded-xl p-4 text-center border-2 transition-all ${
                        duration === m ? "border-brand-accent bg-sky-50 ring-4 ring-sky-50" : "border-slate-200 bg-white hover:border-brand-accent/40"
                      }`}
                    >
                      <div className="font-display text-2xl font-extrabold">{m}</div>
                      <div className="text-[10px] uppercase tracking-widest text-brand-muted font-bold">Months</div>
                      <div className="mt-2 text-sm font-bold text-brand-accent">₹{FEES[m].toLocaleString("en-IN")}</div>
                    </button>
                  ))}
                </div>
                <Label>Engagement Mode</Label>
                <div className="grid grid-cols-2 gap-3 max-w-sm">
                  {(["Online", "Offline"] as const).map((m) => (
                    <Chip key={m} active={mode === m} onClick={() => setMode(m)}>{m}</Chip>
                  ))}
                </div>
              </Section>
            )}

            {step === 4 && (
              <Section title="Student Information" sub="Required for your offer letter.">
                <div className="grid md:grid-cols-2 gap-4">
                  <Input label="College Name" value={info.college} onChange={(v) => setInfo({ ...info, college: v })} />
                  <Input label="University" value={info.university} onChange={(v) => setInfo({ ...info, university: v })} />
                  <Input label="USN / Register Number" value={info.usn} onChange={(v) => setInfo({ ...info, usn: v })} />
                  <Input label="Current Year (e.g., 3rd)" value={info.currentYear} onChange={(v) => setInfo({ ...info, currentYear: v })} />
                  <Input label="Year of Passing Out" value={info.graduationYear} onChange={(v) => setInfo({ ...info, graduationYear: v })} />
                  <Input label="City" value={info.city} onChange={(v) => setInfo({ ...info, city: v })} />
                  <Input label="State" value={info.state} onChange={(v) => setInfo({ ...info, state: v })} />
                  <Input label="Country" value={info.country} onChange={(v) => setInfo({ ...info, country: v })} />
                </div>
                <div className="mt-6 rounded-xl border border-slate-200 p-4 flex items-center justify-between">
                  <div>
                    <div className="text-sm font-bold">Need Placement Guidance?</div>
                    <div className="text-xs text-brand-muted">Resume building, interview prep, and referrals.</div>
                  </div>
                  <button
                    onClick={() => setInfo({ ...info, placementGuidance: !info.placementGuidance })}
                    className={`relative h-7 w-12 rounded-full transition-colors ${info.placementGuidance ? "bg-brand-accent" : "bg-slate-300"}`}
                  >
                    <span className={`absolute top-0.5 size-6 rounded-full bg-white shadow transition-transform ${info.placementGuidance ? "translate-x-5" : "translate-x-0.5"}`} />
                  </button>
                </div>
              </Section>
            )}

            <div className="mt-10 flex justify-between">
              <button onClick={prev} disabled={step === 1} className="px-5 py-2.5 rounded-lg border border-slate-200 text-sm font-bold text-obsidian disabled:opacity-40">
                Back
              </button>
              {step < 4 ? (
                <button
                  onClick={nextStep}
                  disabled={(step === 1 && !canNext1) || (step === 2 && !canNext2) || (step === 3 && !canNext3)}
                  className="px-8 py-2.5 rounded-lg bg-brand-accent text-white text-sm font-bold disabled:opacity-40"
                >
                  Continue →
                </button>
              ) : (
                <button onClick={submit} disabled={!canSubmit} className="px-8 py-2.5 rounded-lg bg-obsidian text-white text-sm font-bold disabled:opacity-40">
                  Proceed to Payment
                </button>
              )}
            </div>
          </div>

          {/* Summary */}
          <aside className="rounded-2xl bg-obsidian p-8 text-white shadow-xl h-fit lg:sticky lg:top-24">
            <h3 className="font-display text-xl font-bold">Program Summary</h3>
            <div className="mt-6 space-y-3 text-sm">
              <Row k="Education" v={education || "—"} />
              <Row k="Branch" v={branch || "—"} />
              <Row k="Domain" v={domain || "—"} />
              <Row k="Duration" v={duration ? `${duration} Months` : "—"} />
              <Row k="Mode" v={mode || "—"} />
            </div>
            <hr className="my-6 border-white/10" />
            <div className="flex justify-between items-end">
              <span className="text-sm text-white/60">Total Payable</span>
              <span className="font-display text-3xl font-extrabold">{fee ? `₹${fee.toLocaleString("en-IN")}` : "—"}</span>
            </div>
            <p className="mt-4 text-[10px] text-white/40 uppercase tracking-widest">Inclusive of GST & certification</p>
          </aside>
        </div>
      </div>
      <SiteFooter />
    </div>
  );
}

function Stepper({ step }: { step: number }) {
  const steps = ["Education", "Domain", "Duration & Mode", "Student Info"];
  return (
    <div className="flex items-center gap-2">
      {steps.map((s, i) => {
        const n = i + 1;
        const done = step > n;
        const active = step === n;
        return (
          <div key={s} className="flex items-center flex-1">
            <div className={`size-8 rounded-full flex items-center justify-center text-xs font-bold ${
              done ? "bg-brand-accent text-white" : active ? "bg-obsidian text-white" : "bg-slate-200 text-brand-muted"
            }`}>{done ? "✓" : n}</div>
            <div className={`ml-2 text-xs font-bold uppercase tracking-wider ${active ? "text-obsidian" : "text-brand-muted"}`}>{s}</div>
            {i < steps.length - 1 && <div className="flex-1 h-px bg-slate-200 mx-3" />}
          </div>
        );
      })}
    </div>
  );
}

function Section({ title, sub, children }: { title: string; sub: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-display text-2xl font-bold">{title}</h2>
      <p className="text-sm text-brand-muted mt-1 mb-6">{sub}</p>
      {children}
    </div>
  );
}

function Label({ children }: { children: React.ReactNode }) {
  return <div className="text-xs font-bold uppercase text-brand-muted mb-3">{children}</div>;
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-xl border-2 p-3 text-sm font-semibold transition-all text-left ${
        active ? "border-brand-accent bg-sky-50 text-obsidian" : "border-slate-200 bg-white text-brand-muted hover:border-brand-accent/40 hover:text-obsidian"
      }`}
    >
      {children}
    </button>
  );
}

function Input({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="space-y-1">
      <label className="text-xs font-semibold uppercase text-brand-muted">{label}</label>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm focus:border-brand-accent focus:outline-none focus:ring-2 focus:ring-sky-100"
      />
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex justify-between gap-3">
      <span className="text-white/60 shrink-0">{k}</span>
      <span className="font-medium text-right">{v}</span>
    </div>
  );
}
