import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { INTERNSHIPS, FILTERS } from "@/lib/internships";
import programsBanner from "@/assets/programs-banner.jpg";

export const Route = createFileRoute("/programs/")({
  head: () => ({
    meta: [
      { title: "Internship Programs — Charvex Global LLP" },
      { name: "description", content: "Explore 19+ internship programs across Development, Data, AI/ML, Cloud, Cyber Security, Design, Marketing, Management and Mentorship." },
      { property: "og:title", content: "Internship Programs — Charvex Global LLP" },
      { property: "og:description", content: "Industry-recognized internships with weekly mentorship and certification." },
    ],
  }),
  component: ProgramsPage,
});

function ProgramsPage() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const list = useMemo(
    () => (filter === "All" ? INTERNSHIPS : INTERNSHIPS.filter((i) => i.category === filter)),
    [filter]
  );

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-obsidian">
      <SiteNav />

      <header className="bg-white pt-20 pb-12 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">Our Programs</span>
            <h1 className="mt-2 font-display text-4xl lg:text-5xl font-extrabold">All Internship Programs</h1>
            <p className="mt-3 text-brand-muted max-w-2xl">
              Explore our full catalog of industry-recognized internships. Each program includes weekly mentorship, real projects, and verified certification.
            </p>
          </div>
          <img
            src={programsBanner}
            alt="Mentor guiding interns in a modern office"
            width={1600}
            height={900}
            loading="lazy"
            className="w-full aspect-[16/10] object-cover rounded-2xl shadow-xl ring-1 ring-black/5"
          />
        </div>
      </header>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6">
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
            <span className="ml-auto text-xs text-brand-muted">{list.length} programs</span>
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
                <p className="mt-2 text-xs text-brand-muted line-clamp-2">{i.tagline}</p>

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

      <SiteFooter />
    </div>
  );
}
