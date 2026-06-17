import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions — Charvex Global LLP" },
      { name: "description", content: "Terms and conditions governing the use of Charvex Global LLP internship and learning programs." },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <div className="min-h-screen bg-canvas">
      <SiteNav />
      <main className="mx-auto max-w-3xl px-6 py-20">
        <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-brand-accent mb-4">Legal</p>
        <h1 className="font-display text-4xl md:text-5xl font-extrabold text-obsidian">Terms & Conditions</h1>
        <p className="mt-3 text-sm text-brand-muted">Last updated: {new Date().toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}</p>

        <div className="prose prose-slate max-w-none mt-10 text-[15px] leading-relaxed space-y-6">
          <section>
            <h2 className="font-display text-xl font-bold text-obsidian">1. Acceptance of Terms</h2>
            <p>By accessing or using the services of Charvex Global LLP ("Charvex", "we", "us") via charvexglobal.com or this platform, you agree to be bound by these Terms & Conditions.</p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-obsidian">2. Programs & Enrollment</h2>
            <p>All internship programs, durations and pricing listed on the platform are subject to availability. Enrollment is confirmed only after successful payment and verification of eligibility through our aptitude assessment.</p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-obsidian">3. Fees & Refunds</h2>
            <p>Program fees are payable in advance. Refund requests must be raised within 7 days of enrollment by writing to <a href="mailto:support@charvexglobal.com" className="text-brand-accent">support@charvexglobal.com</a>. Refunds are processed at the sole discretion of Charvex Global LLP.</p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-obsidian">4. Code of Conduct</h2>
            <p>Participants must maintain professional conduct during mentorship sessions, project work and live interactions. Charvex reserves the right to terminate access for violations without refund.</p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-obsidian">5. Intellectual Property</h2>
            <p>All learning materials, project briefs, certificates and platform content are the property of Charvex Global LLP and may not be redistributed without written consent.</p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-obsidian">6. Certification</h2>
            <p>Certificates are issued only on successful completion of program deliverables. Charvex reserves the right to withhold certificates for incomplete work or breach of conduct.</p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-obsidian">7. Limitation of Liability</h2>
            <p>Charvex Global LLP is not liable for any indirect, incidental or consequential damages arising from your use of the platform or participation in any program.</p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-obsidian">8. Governing Law</h2>
            <p>These terms are governed by the laws of India. Any disputes shall be subject to the exclusive jurisdiction of the courts in India.</p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-obsidian">9. Contact</h2>
            <p>For any questions about these terms, email <a href="mailto:support@charvexglobal.com" className="text-brand-accent">support@charvexglobal.com</a> or visit <a href="https://charvexglobal.com" target="_blank" rel="noopener noreferrer" className="text-brand-accent">charvexglobal.com</a>.</p>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
