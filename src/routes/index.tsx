import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";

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
      <InternshipsSection />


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

type Internship = {
  title: string;
  category: "Development" | "Data" | "Design" | "Marketing" | "AI/ML";
  tag?: string;
  skills: string[];
  slug: string;
};

const INTERNSHIPS: Internship[] = [
  { title: "Full Stack Web Development", category: "Development", tag: "Most Popular", skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "MongoDB"], slug: "full-stack" },
  { title: "Data Science", category: "Data", tag: "Trending", skills: ["Python", "Pandas", "NumPy", "Matplotlib", "Scikit-learn", "SQL"], slug: "data-science" },
  { title: "Digital Marketing", category: "Marketing", tag: "Most Demanded", skills: ["Google Ads", "Facebook Ads", "SEO", "Analytics", "Email", "Content"], slug: "digital-marketing" },
  { title: "Python Development", category: "AI/ML", tag: "Trending", skills: ["Python", "TensorFlow", "PyTorch", "Scikit-learn", "Flask", "FastAPI"], slug: "python-dev" },
  { title: "UX/UI Designer", category: "Design", tag: "Most Popular", skills: ["Figma", "Adobe XD", "Sketch", "InVision", "Prototyping", "Research"], slug: "ux-ui" },
  { title: "Data Analyst", category: "Data", tag: "Most Demanded", skills: ["Excel", "SQL", "Power BI", "Tableau", "Python", "Statistics"], slug: "data-analyst" },
  { title: "Java Programming", category: "Development", skills: ["Java", "OOP", "Data Structures", "Algorithms", "Spring", "JDBC"], slug: "java" },
  { title: "Business Analyst", category: "Data", skills: ["Excel", "SQL", "Power BI", "Tableau", "Requirements", "Agile"], slug: "business-analyst" },
];

const FILTERS = ["All", "Development", "Data", "Design", "Marketing", "AI/ML"] as const;

function InternshipsSection() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const list = useMemo(
    () => (filter === "All" ? INTERNSHIPS : INTERNSHIPS.filter((i) => i.category === filter)),
    [filter]
  );

  return (
    <section className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">Our Programs</span>
          <h2 className="mt-2 font-display text-3xl font-bold">{list.length} Internships Available</h2>
          <p className="mt-2 text-brand-muted">Discover the perfect course to advance your career.</p>
        </div>

        <div className="flex flex-wrap items-center gap-2 mb-10">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-muted mr-2">Filter by:</span>
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold border transition-all ${
                filter === f
                  ? "bg-obsidian text-white border-obsidian"
                  : "bg-white text-brand-muted border-slate-200 hover:border-brand-accent hover:text-obsidian"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {list.map((i) => (
            <article
              key={i.slug}
              className="group rounded-2xl border border-slate-200 bg-white p-6 hover:border-brand-accent hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col"
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-red-50 text-red-600 text-[10px] font-bold uppercase tracking-wider">
                  <span className="size-1.5 rounded-full bg-red-500 animate-pulse" />
                  Live
                </span>
                {i.tag && (
                  <span className="px-2 py-0.5 rounded-full bg-sky-50 text-brand-accent text-[10px] font-bold uppercase tracking-wider">
                    {i.tag}
                  </span>
                )}
              </div>

              <h3 className="font-display text-lg font-bold text-obsidian leading-snug">{i.title}</h3>
              <p className="mt-2 text-xs text-brand-muted">Best {i.title} internship in India</p>

              <div className="mt-5">
                <div className="text-[10px] font-bold uppercase tracking-widest text-brand-muted mb-2">What you'll learn</div>
                <div className="flex flex-wrap gap-1.5">
                  {i.skills.slice(0, 4).map((s) => (
                    <span key={s} className="px-2 py-1 rounded-md bg-slate-100 text-obsidian text-[11px] font-semibold">
                      {s}
                    </span>
                  ))}
                  {i.skills.length > 4 && (
                    <span className="px-2 py-1 rounded-md bg-slate-50 text-brand-muted text-[11px] font-semibold">
                      +{i.skills.length - 4} more
                    </span>
                  )}
                </div>
              </div>

              <Link
                to="/enroll"
                className="mt-6 inline-flex items-center justify-center gap-1 rounded-lg bg-obsidian text-white text-xs font-bold py-2.5 group-hover:bg-brand-accent transition-colors"
              >
                Explore Internship →
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

