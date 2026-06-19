import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { getInternship, INTERNSHIPS } from "@/lib/internships";
import mentorshipImg from "@/assets/program-mentorship.jpg";
import projectsImg from "@/assets/program-projects.jpg";
import certificateImg from "@/assets/program-certificate.jpg";
import successImg from "@/assets/program-success.jpg";

export const Route = createFileRoute("/programs/$slug")({
  head: ({ params }) => {
    const p = getInternship(params.slug);
    const title = p ? `${p.title} Internship Program — Charvex Global` : "Program — Charvex Global";
    const description = p?.tagline ?? "Industry-recognized internship with mentorship and certification.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
      ],
    };
  },
  loader: ({ params }) => {
    const p = getInternship(params.slug);
    if (!p) throw notFound();
    return { program: p };
  },
  notFoundComponent: () => (
    <div className="min-h-screen bg-slate-50">
      <SiteNav />
      <div className="mx-auto max-w-3xl px-6 py-32 text-center">
        <h1 className="font-display text-4xl font-bold">Program not found</h1>
        <p className="mt-3 text-brand-muted">The internship you're looking for doesn't exist.</p>
        <Link to="/programs" className="mt-8 inline-block rounded-lg bg-obsidian px-6 py-3 text-white font-semibold">View all programs</Link>
      </div>
      <SiteFooter />
    </div>
  ),
  errorComponent: () => (
    <div className="min-h-screen bg-slate-50">
      <SiteNav />
      <div className="mx-auto max-w-3xl px-6 py-32 text-center">
        <h1 className="font-display text-4xl font-bold">Something went wrong</h1>
      </div>
      <SiteFooter />
    </div>
  ),
  component: ProgramDetail,
});

const PLANS = [
  {
    name: "BASIC",
    duration: "2 Months Program",
    price: "₹800",
    highlight: false,
    features: [
      "6 – 8 Real Time Projects with industry partners",
      "Offer Letter with verified sign, stamp & company seal",
      "Internship Certificate with verified sign & stamp",
      "4 Step Framework Bootcamp",
      "Mon–Fri daily 1 Hr Live Project Doubt Session",
      "College and background verification",
      "LMS Access",
    ],
  },
  {
    name: "STANDARD",
    duration: "3 Months Program",
    price: "₹1,800",
    highlight: true,
    features: [
      "6 – 8 Real Time Projects with industry partners",
      "1 Major Project with Voyage",
      "Offer Letter, Certificate & seal",
      "4 Step Framework Bootcamp",
      "Mon–Fri daily 1 Hr Live Project Doubt Session",
      "Self Paced learning complimentary",
      "Placement Assistance from Day 1",
      "Letter of Recommendation",
      "LMS Access",
    ],
  },
  {
    name: "PREMIUM",
    duration: "6 Months Program",
    price: "₹2,500",
    highlight: false,
    features: [
      "6 – 8 Real Time Projects + 3 Major Projects",
      "Offer Letter, Certificate & Experience Certificate",
      "4 Step Framework Bootcamp",
      "Daily Live Project Doubt Session",
      "Placement Assistance from Day 1",
      "Letter of Recommendation",
      "Unlimited Mock Interviews",
      "Monthly Progress Evaluation",
      "1-on-1 Industry Expert Support",
      "Stipend up to ₹15,000",
      "Job Referrals & Placement Community",
    ],
  },
];

const STEPS = [
  { t: "Register for CAT", d: "Sign up for the Charvex Common Aptitude Test (CAT) — it's free." },
  { t: "Attempt the CAT", d: "30 MCQs, score 25+ to qualify and earn your assessment certificate." },
  { t: "Sign up for the Program", d: "Pick your duration, mode, and complete enrollment." },
  { t: "Start Learning & Building", d: "Begin real-world projects with weekly 1-on-1 mentorship." },
];

const ROADMAP = [
  { t: "Registration", d: "Register for the free Charvex Common Aptitude Test." },
  { t: "Attempt CAT", d: "Clear the aptitude assessment to qualify." },
  { t: "Offer Letter", d: "Receive your official internship offer letter." },
  { t: "Projects", d: "Start building real-world industry projects." },
  { t: "Placement", d: "Top performers get job-portal access, LOR, and resume forwarding to partner companies." },
];

const CERTS = [
  { t: "Certificate Letter", d: "Official certification of internship completion and achievements." },
  { t: "Letter of Recommendation", d: "Personal recommendation highlighting your skills and performance." },
  { t: "Experience Certificate", d: "Detailed documentation of your internship experience." },
  { t: "Offer Letter", d: "Formal internship offer with terms and conditions." },
];

const HIGHLIGHTS_GENERIC = [
  { t: "Real-World Projects", d: "Work on industry-level projects from Day 1 — not toy exercises." },
  { t: "Industry Mentors", d: "Weekly 1-on-1 sessions with practitioners from leading companies." },
  { t: "ATS Resume & LinkedIn", d: "Build a recruiter-ready resume and optimized LinkedIn profile." },
  { t: "Placement Assistance", d: "Access our 750+ hiring partner network and dedicated job portal." },
  { t: "Mock Interviews", d: "Simulate real interviews and refine your communication." },
  { t: "Verified Certification", d: "Industry-recognized certification with verified sign & company seal." },
];

function ProgramDetail() {
  const { program } = Route.useLoaderData();
  const related = INTERNSHIPS.filter((i) => i.slug !== program.slug && i.category === program.category).slice(0, 4);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-obsidian">
      <SiteNav />

      {/* Hero */}
      <header className="relative overflow-hidden bg-white pt-16 pb-20 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-6">
          <nav className="text-xs text-brand-muted mb-6">
            <Link to="/" className="hover:text-obsidian">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/programs" className="hover:text-obsidian">Programs</Link>
            <span className="mx-2">/</span>
            <span className="text-obsidian font-semibold">{program.title}</span>
          </nav>

          <div className="lg:flex lg:items-start lg:gap-12">
            <div className="lg:w-2/3">
              <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 bg-sky-50 border border-sky-100 rounded-full">
                <span className="size-2 bg-brand-accent rounded-full animate-pulse" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-brand-accent">{program.category} • Live Program</span>
              </div>
              <h1 className="font-display text-4xl lg:text-5xl font-extrabold leading-tight text-obsidian">
                {program.title} <span className="text-brand-accent">Internship Program</span>
              </h1>
              <p className="mt-5 text-lg text-brand-muted max-w-2xl leading-relaxed">
                {program.tagline} Immerse yourself in real industry workflows, work with experts on live projects, and earn an industry-recognized certificate upon successful completion.
              </p>

              <ul className="mt-6 space-y-2 text-sm text-obsidian">
                {[
                  "Work with industry experts on real-time projects",
                  "Get an internship certificate upon successful completion",
                  "Access placement assistance through our hiring partner network",
                  "1-on-1 weekly mentorship throughout the program",
                ].map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <svg className="size-5 text-brand-accent shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-7 7a1 1 0 01-1.4 0l-4-4a1 1 0 011.4-1.4L9 11.6l6.3-6.3a1 1 0 011.4 0z" clipRule="evenodd"/></svg>
                    {b}
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/quiz" className="rounded-lg bg-brand-accent px-7 py-3.5 font-bold text-white shadow-xl shadow-sky-200 hover:bg-sky-700 transition-all">
                  Enroll Now
                </Link>
                <Link to="/enroll" className="rounded-lg border border-slate-200 px-7 py-3.5 font-bold text-obsidian hover:bg-slate-50 transition-all">
                  Download Brochure
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap gap-8 pt-6 border-t border-slate-100">
                <div>
                  <div className="font-display text-2xl font-extrabold">476</div>
                  <div className="text-[10px] uppercase tracking-widest text-brand-muted font-semibold mt-1">Reviews</div>
                </div>
                <div>
                  <div className="font-display text-2xl font-extrabold">2,936</div>
                  <div className="text-[10px] uppercase tracking-widest text-brand-muted font-semibold mt-1">Interns Enrolled</div>
                </div>
                <div>
                  <div className="font-display text-2xl font-extrabold">4.8/5</div>
                  <div className="text-[10px] uppercase tracking-widest text-brand-muted font-semibold mt-1">Avg Rating</div>
                </div>
              </div>
            </div>

            {/* Sidebar card */}
            <aside className="mt-12 lg:mt-0 lg:w-1/3">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-100">
                <div className="text-xs font-bold uppercase tracking-widest text-brand-accent">Talk to a Counsellor</div>
                <h3 className="mt-2 font-display text-xl font-bold">Get a free career consultation</h3>
                <form className="mt-5 space-y-3" onSubmit={(e) => e.preventDefault()}>
                  <input className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:outline-none focus:border-brand-accent" placeholder="Full name" />
                  <input type="email" className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:outline-none focus:border-brand-accent" placeholder="Email address" />
                  <div className="flex gap-2">
                    <span className="rounded-lg border border-slate-200 px-3 py-2.5 text-sm bg-slate-50">+91</span>
                    <input className="flex-1 rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:outline-none focus:border-brand-accent" placeholder="Phone number" />
                  </div>
                  <label className="flex items-start gap-2 text-xs text-brand-muted">
                    <input type="checkbox" className="mt-0.5" defaultChecked />
                    I agree with the terms and conditions
                  </label>
                  <button className="w-full rounded-lg bg-obsidian text-white font-bold py-3 text-sm hover:bg-slate-800 transition-colors">
                    TALK TO COUNSELLOR
                  </button>
                </form>
                <div className="mt-4 flex gap-2 text-[10px] font-bold uppercase tracking-widest text-brand-muted">
                  <span className="px-2 py-1 rounded bg-slate-100">For Individuals</span>
                  <span className="px-2 py-1 rounded bg-slate-100">For Corporate</span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </header>

      {/* TOP 1% banner */}
      <section className="bg-obsidian py-16 text-white">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <div className="text-xs font-bold uppercase tracking-widest text-brand-accent">Be in the</div>
            <div className="font-display text-6xl font-extrabold mt-1">TOP 1%</div>
            <div className="text-lg mt-1 text-slate-300">of the applicants</div>
            <p className="mt-5 text-slate-300 max-w-md">
              The 4-Step Framework to land a paid job or internship. Follow our proven framework to stand out and succeed in your career journey.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {["Attend a free Charvex CAT today", "Master the 4-step Job Hunting Framework", "Get your official offer letter", "Start working on real-world projects"].map((t) => (
              <div key={t} className="rounded-xl bg-white/5 border border-white/10 p-4 text-sm">
                {t}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5 steps to success */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">Learn | Build | Achieve</span>
            <h2 className="mt-2 font-display text-3xl font-bold">Your Steps to Success</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {[
              { t: "Work", d: "Work with the best on industry projects." },
              { t: "Get Mentored", d: "1-on-1 mentorship and instant doubt resolution." },
              { t: "Build", d: "Build real-world, portfolio-grade projects." },
              { t: "Give Mocks", d: "Practice with 10+ mock interviews and assessments." },
              { t: "Get Placed", d: "Land your dream tech role with placement support." },
            ].map((s, i) => (
              <div key={s.t} className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <div className="text-xs mono font-bold text-brand-accent mb-2">0{i + 1}</div>
                <h3 className="font-display font-bold text-lg">{s.t.toUpperCase()}</h3>
                <p className="mt-2 text-sm text-brand-muted leading-relaxed">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Learn By Doing — skills */}
      <section className="py-24 bg-slate-50 border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">Learn By Doing</span>
            <h2 className="mt-2 font-display text-3xl font-bold">Skills you'll master</h2>
            <p className="mt-2 text-brand-muted max-w-2xl">
              Transform your learning into real-world impact. Gain hands-on experience by working on practical projects and master the essential skills of {program.title}.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {program.skills.map((s: string) => (
              <span key={s} className="px-4 py-2 rounded-lg bg-white border border-slate-200 text-sm font-semibold text-obsidian">
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">{program.title} Internship Highlights</span>
            <h2 className="mt-2 font-display text-3xl font-bold">What you'll get hands-on with</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {HIGHLIGHTS_GENERIC.map((h) => (
              <div key={h.t} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <h3 className="font-display font-bold text-lg">{h.t}</h3>
                <p className="mt-2 text-sm text-brand-muted leading-relaxed">{h.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certificates */}
      <section className="py-24 bg-slate-50 border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">Program Certificates</span>
            <h2 className="mt-2 font-display text-3xl font-bold">Earn industry-recognized credentials</h2>
            <p className="mt-2 text-brand-muted max-w-2xl">
              Upon successful completion, you'll receive official certificates that validate your expertise and make your resume and LinkedIn profile stand out.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CERTS.map((c) => (
              <div key={c.t} className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="size-10 rounded-lg bg-sky-50 text-brand-accent flex items-center justify-center mb-4">
                  <svg className="size-5" viewBox="0 0 20 20" fill="currentColor"><path d="M10 1l2.6 5.3L18 7l-4 3.9.9 5.5L10 13.8 5.1 16.4 6 10.9 2 7l5.4-.7L10 1z"/></svg>
                </div>
                <h3 className="font-display font-bold">{c.t}</h3>
                <p className="mt-2 text-sm text-brand-muted leading-relaxed">{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Admission process */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">{program.title} Admission Process</span>
            <h2 className="mt-2 font-display text-3xl font-bold">How to join, in 4 simple steps</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {STEPS.map((s, i) => (
              <div key={s.t} className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
                <div className="size-9 rounded-full bg-obsidian text-white flex items-center justify-center font-bold mb-3">{i + 1}</div>
                <h3 className="font-display font-bold text-lg">{s.t}</h3>
                <p className="mt-2 text-sm text-brand-muted leading-relaxed">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="py-24 bg-slate-50 border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">Roadmap</span>
            <h2 className="mt-2 font-display text-3xl font-bold">Your internship journey, mapped</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {ROADMAP.map((s, i) => (
              <div key={s.t} className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="text-xs mono font-bold text-brand-accent mb-2">{String(i + 1).padStart(2, "0")}</div>
                <h3 className="font-display font-bold">{s.t}</h3>
                <p className="mt-2 text-xs text-brand-muted leading-relaxed">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-bold uppercase tracking-widest mb-4">
              Limited Time Offer — Save up to 80%
            </div>
            <h2 className="font-display text-3xl lg:text-4xl font-bold">Choose Your Perfect Internship Plan</h2>
            <p className="mt-3 text-brand-muted max-w-2xl mx-auto">
              Invest in your future with our industry-recognized programs. Join thousands of successful interns.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            {PLANS.map((p) => (
              <div
                key={p.name}
                className={`relative rounded-2xl border p-6 flex flex-col ${
                  p.highlight
                    ? "border-brand-accent bg-white shadow-2xl shadow-sky-100 md:scale-105"
                    : "border-slate-200 bg-white"
                }`}
              >
                {p.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-brand-accent text-white text-[10px] font-bold uppercase tracking-widest">
                    Most Popular
                  </div>
                )}
                <div className="text-xs font-bold uppercase tracking-widest text-brand-accent">{p.name}</div>
                <div className="mt-1 text-sm text-brand-muted">{p.duration}</div>
                <div className="mt-4 font-display text-4xl font-extrabold">{p.price}</div>
                <div className="text-xs text-brand-muted">One-time payment • No hidden fees</div>

                <ul className="mt-6 space-y-2.5 text-sm text-obsidian flex-1">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <svg className="size-4 text-brand-accent shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-7 7a1 1 0 01-1.4 0l-4-4a1 1 0 011.4-1.4L9 11.6l6.3-6.3a1 1 0 011.4 0z" clipRule="evenodd"/></svg>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to="/quiz"
                  className={`mt-6 inline-flex items-center justify-center rounded-lg py-3 text-sm font-bold transition-colors ${
                    p.highlight ? "bg-brand-accent text-white hover:bg-sky-700" : "bg-obsidian text-white hover:bg-slate-800"
                  }`}
                >
                  Get Started Now →
                </Link>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-xs text-brand-muted">
            🎓 Join 2,936+ successful interns who transformed their careers. All plans include certificates, placement assistance, and career support.
          </p>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="py-20 bg-slate-50 border-t border-slate-200">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-8 flex items-end justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">Explore More</span>
                <h2 className="mt-2 font-display text-2xl font-bold">Related programs in {program.category}</h2>
              </div>
              <Link to="/programs" className="text-sm font-semibold text-brand-accent hover:underline">View all →</Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map((i) => (
                <Link
                  key={i.slug}
                  to="/programs/$slug"
                  params={{ slug: i.slug }}
                  className="group rounded-2xl border border-slate-200 bg-white p-5 hover:border-brand-accent hover:shadow-xl transition-all"
                >
                  <div className="text-[10px] font-bold uppercase tracking-widest text-brand-accent">{i.category}</div>
                  <h3 className="mt-2 font-display font-bold text-base">{i.title}</h3>
                  <p className="mt-2 text-xs text-brand-muted line-clamp-2">{i.tagline}</p>
                  <span className="mt-4 inline-block text-xs font-bold text-obsidian group-hover:text-brand-accent">Explore →</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <SiteFooter />
    </div>
  );
}
