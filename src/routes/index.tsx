import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";

import heroImg from "@/assets/hero.jpg";
import mentorshipImg from "@/assets/program-mentorship.jpg";
import projectsImg from "@/assets/program-projects.jpg";
import successImg from "@/assets/program-success.jpg";
import certificateImg from "@/assets/program-certificate.jpg";
import partnersImg from "@/assets/home-partners.jpg";
import placementImg from "@/assets/home-placement.jpg";
import learningImg from "@/assets/home-learning.jpg";
import communityImg from "@/assets/home-community.jpg";
import careerImg from "@/assets/home-career.jpg";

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
              <Link to="/programs" className="rounded-lg bg-brand-accent px-8 py-4 font-bold text-white shadow-xl shadow-sky-200 hover:bg-sky-700 transition-all">
                Explore Programs
              </Link>
              <Link to="/contact" className="rounded-lg border border-slate-200 px-8 py-4 font-bold text-obsidian hover:bg-slate-50 transition-all">
                Talk to a Counsellor
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-brand-muted">
              <div className="flex items-center gap-2">
                <svg className="size-4 text-brand-accent" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-7 7a1 1 0 01-1.4 0l-4-4a1 1 0 011.4-1.4L9 11.6l6.3-6.3a1 1 0 011.4 0z" clipRule="evenodd"/></svg>
                ISO-aligned Certification
              </div>
              <div className="flex items-center gap-2">
                <svg className="size-4 text-brand-accent" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-7 7a1 1 0 01-1.4 0l-4-4a1 1 0 011.4-1.4L9 11.6l6.3-6.3a1 1 0 011.4 0z" clipRule="evenodd"/></svg>
                1-on-1 Weekly Mentorship
              </div>
              <div className="flex items-center gap-2">
                <svg className="size-4 text-brand-accent" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-7 7a1 1 0 01-1.4 0l-4-4a1 1 0 011.4-1.4L9 11.6l6.3-6.3a1 1 0 011.4 0z" clipRule="evenodd"/></svg>
                Placement Guidance
              </div>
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

      {/* Stats banner */}
      <section className="bg-obsidian py-16 text-white">
        <div className="mx-auto max-w-7xl px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="font-display text-4xl font-extrabold text-brand-accent">2,936+</div>
            <div className="mt-2 text-xs uppercase tracking-widest text-slate-300">Interns Trained</div>
          </div>
          <div>
            <div className="font-display text-4xl font-extrabold text-brand-accent">750+</div>
            <div className="mt-2 text-xs uppercase tracking-widest text-slate-300">Hiring Partners</div>
          </div>
          <div>
            <div className="font-display text-4xl font-extrabold text-brand-accent">19</div>
            <div className="mt-2 text-xs uppercase tracking-widest text-slate-300">Domains Offered</div>
          </div>
          <div>
            <div className="font-display text-4xl font-extrabold text-brand-accent">4.8/5</div>
            <div className="mt-2 text-xs uppercase tracking-widest text-slate-300">Average Rating</div>
          </div>
        </div>
      </section>

      {/* Partners & Hiring Network */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">Trusted Network</span>
            <h2 className="mt-2 font-display text-3xl lg:text-4xl font-bold">Connected to 750+ hiring partners</h2>
            <p className="mt-4 text-brand-muted leading-relaxed">
              Charvex Global LLP has built a vast network of startups, MNCs, and mid-size companies actively looking for fresh talent. Our partners trust our internship pipeline because every candidate is pre-trained, mentored, and job-ready.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              {[
                "Direct referrals to product companies and tech startups",
                "Campus-to-corporate bridge programs with partner firms",
                "Exclusive hiring drives for Charvex-certified interns",
                "Alumni network access for lifelong career connections",
              ].map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <svg className="size-5 text-brand-accent shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-7 7a1 1 0 01-1.4 0l-4-4a1 1 0 011.4-1.4L9 11.6l6.3-6.3a1 1 0 011.4 0z" clipRule="evenodd"/></svg>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <img
            src={partnersImg}
            alt="Business professionals building partnerships"
            width={1280}
            height={960}
            loading="lazy"
            className="w-full aspect-[4/3] object-cover rounded-2xl shadow-xl shadow-slate-200"
          />
        </div>
      </section>

      {/* Why Charvex */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12 items-center">
          <img
            src={mentorshipImg}
            alt="Mentor guiding intern at laptop"
            width={1280}
            height={800}
            loading="lazy"
            className="w-full aspect-[4/3] object-cover rounded-2xl shadow-xl shadow-slate-200"
          />
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">Why Charvex Global</span>
            <h2 className="mt-2 font-display text-3xl lg:text-4xl font-bold">Mentorship that turns learners into hires</h2>
            <p className="mt-4 text-brand-muted leading-relaxed">
              We don't sell recorded videos. Every Charvex intern is paired with a working professional, given live industry projects, and coached week after week until they're interview-ready.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              {[
                "1-on-1 weekly mentorship from industry practitioners",
                "Real client briefs — not toy tutorials",
                "Resume, LinkedIn, and mock-interview coaching",
                "Direct introductions to our 750+ hiring partner network",
              ].map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <svg className="size-5 text-brand-accent shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-7 7a1 1 0 01-1.4 0l-4-4a1 1 0 011.4-1.4L9 11.6l6.3-6.3a1 1 0 011.4 0z" clipRule="evenodd"/></svg>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Learning Ecosystem */}
      <section className="py-24 bg-slate-50 border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12 items-center">
          <img
            src={learningImg}
            alt="Students learning in modern collaborative workspace"
            width={1280}
            height={960}
            loading="lazy"
            className="w-full aspect-[4/3] object-cover rounded-2xl shadow-xl shadow-slate-200"
          />
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">Modern Learning</span>
            <h2 className="mt-2 font-display text-3xl lg:text-4xl font-bold">A complete learning ecosystem</h2>
            <p className="mt-4 text-brand-muted leading-relaxed">
              From live doubt sessions to a full-featured LMS, Charvex provides every tool you need to learn effectively. Study at your own pace, revisit recorded sessions, and track your progress through our intuitive dashboard.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
              {[
                { t: "Live LMS Access", d: "Course materials, recordings, and resources 24/7." },
                { t: "Daily Doubt Sessions", d: "Mon–Fri live 1-hour project doubt clearing." },
                { t: "Progress Tracking", d: "Weekly evaluations and milestone checks." },
                { t: "Resource Library", d: "Templates, guides, and interview prep kits." },
              ].map((c) => (
                <div key={c.t} className="rounded-xl border border-slate-200 bg-white p-4">
                  <div className="font-display font-bold">{c.t}</div>
                  <div className="mt-1 text-xs text-brand-muted leading-relaxed">{c.d}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Programs */}
      <InternshipsSection />

      {/* Community & Collaboration */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">Peer Network</span>
            <h2 className="mt-2 font-display text-3xl lg:text-4xl font-bold">Learn together, grow together</h2>
            <p className="mt-4 text-brand-muted leading-relaxed">
              Join a vibrant community of 2,900+ learners across 19 domains. Collaborate on group projects, share resources, participate in hackathons, and build friendships that last beyond the internship.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              {[
                "Domain-specific WhatsApp and Discord communities",
                "Weekly peer review sessions and knowledge sharing",
                "Group project collaborations with cross-functional teams",
                "Alumni mentorship circles for ongoing guidance",
              ].map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <svg className="size-5 text-brand-accent shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-7 7a1 1 0 01-1.4 0l-4-4a1 1 0 011.4-1.4L9 11.6l6.3-6.3a1 1 0 011.4 0z" clipRule="evenodd"/></svg>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <img
            src={communityImg}
            alt="Interns collaborating on projects in a team setting"
            width={1280}
            height={960}
            loading="lazy"
            className="order-1 lg:order-2 w-full aspect-[4/3] object-cover rounded-2xl shadow-xl shadow-slate-200"
          />
        </div>
      </section>

      {/* Real projects */}
      <section className="py-24 bg-slate-50 border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">Learn By Building</span>
            <h2 className="mt-2 font-display text-3xl lg:text-4xl font-bold">6–8 real projects per program</h2>
            <p className="mt-4 text-brand-muted leading-relaxed">
              Every Charvex intern ships portfolio-grade work — production codebases, design systems, dashboards, marketing campaigns or research reports — reviewed by mentors and shipped under your name.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
              {[
                { t: "Industry Briefs", d: "Real problem statements from partner companies." },
                { t: "Code Reviews", d: "Weekly feedback from senior engineers." },
                { t: "Capstone Project", d: "A flagship project to anchor your portfolio." },
                { t: "Demo Day", d: "Present to recruiters from hiring partners." },
              ].map((c) => (
                <div key={c.t} className="rounded-xl border border-slate-200 bg-white p-4">
                  <div className="font-display font-bold">{c.t}</div>
                  <div className="mt-1 text-xs text-brand-muted leading-relaxed">{c.d}</div>
                </div>
              ))}
            </div>
          </div>
          <img
            src={projectsImg}
            alt="Interns collaborating on real projects at a whiteboard"
            width={1280}
            height={800}
            loading="lazy"
            className="order-1 lg:order-2 w-full aspect-[4/3] object-cover rounded-2xl shadow-xl shadow-slate-200"
          />
        </div>
      </section>

      {/* Placement Success */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-[1.1fr_1fr] gap-12 items-center">
          <img
            src={placementImg}
            alt="Intern celebrating job offer success"
            width={1280}
            height={960}
            loading="lazy"
            className="w-full aspect-[4/3] object-cover rounded-2xl shadow-xl shadow-slate-200"
          />
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">Proven Results</span>
            <h2 className="mt-2 font-display text-3xl lg:text-4xl font-bold">From intern to employed</h2>
            <p className="mt-4 text-brand-muted leading-relaxed">
              Our placement-first approach ensures that every intern is not just skilled, but also interview-ready. With unlimited mock interviews, resume coaching, and direct recruiter introductions, our success rate speaks for itself.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
              {[
                { n: "89%", l: "Interview Clearance Rate" },
                { n: "72%", l: "Placed Within 60 Days" },
                { n: "₹4.2L", l: "Average Starting Package" },
                { n: "150+", l: "Monthly Job Openings Shared" },
              ].map((s) => (
                <div key={s.l} className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-center">
                  <div className="font-display text-2xl font-extrabold text-brand-accent">{s.n}</div>
                  <div className="mt-1 text-[11px] font-semibold text-brand-muted uppercase tracking-wider">{s.l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Certificates strip */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-[1.1fr_1fr] gap-12 items-center">
          <img
            src={certificateImg}
            alt="Internship certificate with seal"
            width={1280}
            height={800}
            loading="lazy"
            className="w-full aspect-[16/10] object-cover rounded-2xl shadow-xl shadow-slate-200"
          />
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">Verified Credentials</span>
            <h2 className="mt-2 font-display text-3xl lg:text-4xl font-bold">Documents that recruiters actually trust</h2>
            <p className="mt-4 text-brand-muted leading-relaxed">
              Finish strong with an official Offer Letter, a verified Internship Certificate, an Experience Certificate, and a personalised Letter of Recommendation — every document carries Charvex's verified sign, stamp, and seal.
            </p>
            <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
              {["Offer Letter", "Internship Certificate", "Experience Certificate", "Letter of Recommendation"].map((c) => (
                <div key={c} className="flex items-center gap-2 rounded-lg bg-slate-50 border border-slate-200 px-3 py-2 text-xs font-semibold">
                  <svg className="size-4 text-brand-accent" viewBox="0 0 20 20" fill="currentColor"><path d="M10 1l2.6 5.3L18 7l-4 3.9.9 5.5L10 13.8 5.1 16.4 6 10.9 2 7l5.4-.7L10 1z"/></svg>
                  {c}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-50 border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">Intern Stories</span>
            <h2 className="mt-2 font-display text-3xl font-bold">From classroom to first paycheck</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { n: "Ananya R.", r: "Data Science Intern", q: "Charvex's mentor gave me feedback on every project. I walked into my first interview with three deployable case studies." },
              { n: "Karthik V.", r: "Full Stack Intern", q: "The 4-step framework is real. I went from zero offers to two within eight weeks of finishing." },
              { n: "Priya S.", r: "UI/UX Intern", q: "My mentor reviewed my portfolio every Friday. The placement team forwarded it directly to two design studios." },
            ].map((t) => (
              <figure key={t.n} className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="text-brand-accent text-3xl leading-none">"</div>
                <blockquote className="mt-2 text-sm text-obsidian leading-relaxed">{t.q}</blockquote>
                <figcaption className="mt-5 pt-4 border-t border-slate-100">
                  <div className="font-display font-bold text-sm">{t.n}</div>
                  <div className="text-xs text-brand-muted">{t.r}</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Career Growth Path */}
      <section className="py-24 bg-slate-50 border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">Long Term Vision</span>
            <h2 className="mt-2 font-display text-3xl lg:text-4xl font-bold">Your career is a marathon, not a sprint</h2>
            <p className="mt-4 text-brand-muted leading-relaxed">
              Charvex doesn't just get you your first job — we equip you with skills, networks, and credentials that compound over time. Our alumni continue to access mentorship, job referrals, and upskilling resources long after graduation.
            </p>
            <ul className="mt-6 space-y-3 text-sm">
              {[
                "Lifetime access to Charvex alumni job referral network",
                "Free advanced workshops for all Charvex graduates",
                "Priority access to new domain programs and bootcamps",
                "Annual career review sessions with industry mentors",
              ].map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <svg className="size-5 text-brand-accent shrink-0 mt-0.5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M16.7 5.3a1 1 0 010 1.4l-7 7a1 1 0 01-1.4 0l-4-4a1 1 0 011.4-1.4L9 11.6l6.3-6.3a1 1 0 011.4 0z" clipRule="evenodd"/></svg>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Link to="/programs" className="rounded-lg bg-brand-accent px-7 py-3.5 font-bold text-white shadow-xl shadow-sky-200 hover:bg-sky-700 transition-all">
                Start Your Journey →
              </Link>
            </div>
          </div>
          <img
            src={careerImg}
            alt="Professional climbing career growth staircase"
            width={1280}
            height={960}
            loading="lazy"
            className="w-full aspect-[4/3] object-cover rounded-2xl shadow-xl shadow-slate-200"
          />
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-6xl px-6 grid lg:grid-cols-2 gap-12 items-center rounded-3xl bg-obsidian text-white p-10 lg:p-14">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">Ready when you are</span>
            <h2 className="mt-2 font-display text-3xl lg:text-4xl font-bold">Your industry-ready career starts this week</h2>
            <p className="mt-4 text-slate-300 leading-relaxed">
              Take the free Charvex Aptitude Test, pick a domain, and start your structured internship with weekly mentorship and placement support.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/quiz" className="rounded-lg bg-brand-accent px-7 py-3.5 font-bold text-white shadow-xl shadow-sky-900 hover:bg-sky-700 transition-all">
                Take the Aptitude Test
              </Link>
              <Link to="/programs" className="rounded-lg border border-white/20 px-7 py-3.5 font-bold text-white hover:bg-white/10 transition-all">
                Browse Programs
              </Link>
            </div>
          </div>
          <img
            src={successImg}
            alt="Successful Charvex intern with laptop"
            width={1280}
            height={800}
            loading="lazy"
            className="w-full aspect-[4/3] object-cover rounded-2xl"
          />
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

type Internship = {
  title: string;
  category: "Development" | "Data" | "Design" | "Marketing" | "AI/ML" | "Cloud & DevOps" | "Cyber Security" | "Management" | "Mentorship";
  tag?: string;
  skills: string[];
  slug: string;
};



const INTERNSHIPS: Internship[] = [
  { title: "Full Stack Development", category: "Development", tag: "Most Popular", skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "MongoDB"], slug: "full-stack" },
  { title: "Frontend Development", category: "Development", skills: ["HTML", "CSS", "JavaScript", "React", "Tailwind", "TypeScript"], slug: "frontend" },
  { title: "Backend Development", category: "Development", skills: ["Node.js", "Express", "REST APIs", "MongoDB", "PostgreSQL", "Auth"], slug: "backend" },
  { title: "Python Development", category: "Development", tag: "Trending", skills: ["Python", "Flask", "FastAPI", "Django", "REST", "OOP"], slug: "python-dev" },
  { title: "Java Development", category: "Development", skills: ["Java", "OOP", "Data Structures", "Spring", "JDBC", "Maven"], slug: "java-dev" },
  { title: "Data Science", category: "Data", tag: "Trending", skills: ["Python", "Pandas", "NumPy", "Matplotlib", "Scikit-learn", "SQL"], slug: "data-science" },
  { title: "Data Analytics", category: "Data", tag: "Most Demanded", skills: ["Excel", "SQL", "Power BI", "Tableau", "Python", "Statistics"], slug: "data-analytics" },
  { title: "AI & Machine Learning", category: "AI/ML", tag: "Trending", skills: ["Python", "TensorFlow", "PyTorch", "Scikit-learn", "NLP", "Deep Learning"], slug: "ai-ml" },
  { title: "Cloud Computing", category: "Cloud & DevOps", skills: ["AWS", "Azure", "GCP", "Docker", "Linux", "Networking"], slug: "cloud" },
  { title: "DevOps", category: "Cloud & DevOps", skills: ["Docker", "Kubernetes", "CI/CD", "Jenkins", "Terraform", "AWS"], slug: "devops" },
  { title: "Cyber Security", category: "Cyber Security", tag: "Most Demanded", skills: ["Network Security", "Ethical Hacking", "Linux", "Cryptography", "OWASP", "SOC"], slug: "cyber-security" },
  { title: "UI/UX Design", category: "Design", tag: "Most Popular", skills: ["Figma", "Adobe XD", "Sketch", "Prototyping", "Research", "Wireframing"], slug: "ui-ux" },
  { title: "Digital Marketing", category: "Marketing", tag: "Most Demanded", skills: ["Google Ads", "Meta Ads", "SEO", "Analytics", "Email", "Content"], slug: "digital-marketing" },
  { title: "Human Resources (HR)", category: "Management", skills: ["Recruitment", "Onboarding", "HRMS", "Payroll", "Policy", "Engagement"], slug: "hr" },
  { title: "Finance", category: "Management", skills: ["Accounting", "Excel", "Financial Modeling", "Valuation", "Tally", "Audit"], slug: "finance" },
  { title: "Marketing Management", category: "Management", skills: ["Strategy", "Branding", "Market Research", "CRM", "Campaigns", "Analytics"], slug: "marketing-mgmt" },
  { title: "Business Development", category: "Management", skills: ["Sales", "Lead Gen", "CRM", "Negotiation", "B2B", "Strategy"], slug: "bd" },
  { title: "Entrepreneurship", category: "Management", skills: ["Ideation", "Business Model", "Fundraising", "GTM", "Operations", "Leadership"], slug: "entrepreneurship" },
  { title: "Mentorship Program", category: "Mentorship", tag: "1-on-1", skills: ["Career Guidance", "Resume", "LinkedIn", "Interview Prep", "Roadmap", "Soft Skills"], slug: "mentorship" },
];

const FILTERS = ["All", "Development", "Data", "AI/ML", "Cloud & DevOps", "Cyber Security", "Design", "Marketing", "Management", "Mentorship"] as const;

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
                to="/programs/$slug"
                params={{ slug: i.slug }}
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

