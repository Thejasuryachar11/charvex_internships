import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { FEES } from "@/lib/types";
import heroImg from "@/assets/hero.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Charvex Global LLP — Internship + Career Guidance + Mentorship" },
      { name: "description", content: "Bridge the gap between education and industry. Take our aptitude assessment, choose your domain, and start a structured internship with mentorship." },
      { property: "og:title", content: "Charvex Global LLP Internship Portal" },
      { property: "og:description", content: "Premium internships with weekly mentorship, certified by Charvex Global LLP." },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-obsidian">
      <SiteNav />

      {/* Hero */}
      <header className="relative overflow-hidden bg-white pt-24 pb-20">
        <div className="mx-auto max-w-7xl px-6 lg:flex lg:items-center lg:gap-16">
          <div className="lg:w-1/2">
            <div className="inline-flex items-center gap-2 mb-6 px-3 py-1 bg-sky-50 border border-sky-100 rounded-full">
              <span className="size-2 bg-brand-accent rounded-full" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-brand-accent">Now Accepting Applications</span>
            </div>
            <h1 className="font-display text-5xl font-extrabold leading-[1.05] text-obsidian lg:text-6xl">
              Bridge the Gap Between <span className="text-brand-accent">Education</span> & Industry.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-brand-muted max-w-xl">
              Charvex Global LLP combines a certified aptitude assessment, structured internship in your domain, weekly 1-on-1 mentorship, and automated career documentation — built for high performers.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/quiz" className="rounded-lg bg-brand-accent px-8 py-4 font-bold text-white shadow-xl shadow-sky-200 hover:bg-sky-700 transition-all">
                Start Aptitude Test
              </Link>
              <Link to="/enroll" className="rounded-lg border border-slate-200 px-8 py-4 font-bold text-obsidian hover:bg-slate-50 transition-all">
                View Domains
              </Link>
            </div>
            <div className="mt-12 grid grid-cols-3 gap-6 max-w-md">
              <Stat n="30 Q" l="Aptitude Test" />
              <Stat n="25/30" l="Passing Mark" />
              <Stat n="3–12 mo" l="Programs" />
            </div>
          </div>
          <div className="mt-16 lg:mt-0 lg:w-1/2">
            <img
              src={heroImg}
              alt="Modern corporate office lobby"
              width={1280}
              height={960}
              className="w-full aspect-[4/3] object-cover rounded-2xl shadow-2xl ring-1 ring-black/5"
            />
          </div>
        </div>
      </header>

      {/* How it works */}
      <section className="py-24 bg-slate-50 border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">Our Process</span>
            <h2 className="mt-2 font-display text-3xl font-bold">From Application to Certified Intern</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {STEPS.map((s, i) => (
              <div key={s.t} className="rounded-2xl bg-white p-6 border border-slate-200">
                <div className="text-xs mono font-bold text-brand-accent mb-3">STEP {String(i + 1).padStart(2, "0")}</div>
                <h3 className="font-display font-bold text-lg">{s.t}</h3>
                <p className="mt-2 text-sm text-brand-muted leading-relaxed">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fees */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">Transparent Pricing</span>
              <h2 className="mt-2 font-display text-3xl font-bold">Choose Your Duration</h2>
            </div>
            <Link to="/enroll" className="text-sm font-bold text-brand-accent hover:underline">Enroll now →</Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            {([3, 4, 6, 9, 12] as const).map((m) => (
              <div key={m} className="rounded-2xl border border-slate-200 bg-white p-6 hover:border-brand-accent hover:shadow-lg transition-all">
                <div className="text-xs font-bold uppercase tracking-widest text-brand-muted">{m} Months</div>
                <div className="mt-4 font-display text-3xl font-extrabold">₹{FEES[m].toLocaleString("en-IN")}</div>
                <div className="mt-2 text-xs text-brand-muted">Internship + Mentorship + Certification</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}

function Stat({ n, l }: { n: string; l: string }) {
  return (
    <div>
      <div className="font-display text-2xl font-extrabold">{n}</div>
      <div className="text-[10px] uppercase tracking-widest text-brand-muted font-semibold mt-1">{l}</div>
    </div>
  );
}

const STEPS = [
  { t: "Register & Login", d: "Create your Charvex student account in under a minute." },
  { t: "Aptitude Assessment", d: "30 MCQs, score at least 25 to qualify and earn your certificate." },
  { t: "Configure Program", d: "Pick your education, branch, domain, duration and mode." },
  { t: "Pay & Begin", d: "Get your offer letter, mentorship schedule, and dashboard access." },
];
