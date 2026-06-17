import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Charvex Global LLP" },
      { name: "description", content: "How Charvex Global LLP collects, uses and protects your personal data." },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <div className="min-h-screen bg-canvas">
      <SiteNav />
      <main className="mx-auto max-w-3xl px-6 py-20">
        <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-brand-accent mb-4">Legal</p>
        <h1 className="font-display text-4xl md:text-5xl font-extrabold text-obsidian">Privacy Policy</h1>
        <p className="mt-3 text-sm text-brand-muted">Last updated: {new Date().toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" })}</p>

        <div className="prose prose-slate max-w-none mt-10 text-[15px] leading-relaxed space-y-6">
          <section>
            <h2 className="font-display text-xl font-bold text-obsidian">1. Information We Collect</h2>
            <p>We collect information you provide directly — including name, email, phone number, educational background, payment details and quiz responses — when you enroll, contact support or use our platform.</p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-obsidian">2. How We Use Your Data</h2>
            <ul className="list-disc pl-6 space-y-1">
              <li>To deliver internship programs, mentorship and certifications.</li>
              <li>To process payments and send transactional communications.</li>
              <li>To improve our platform, content and student outcomes.</li>
              <li>To send relevant program updates and career opportunities.</li>
            </ul>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-obsidian">3. Data Sharing</h2>
            <p>We do not sell your personal data. We share information only with trusted service providers (payments, email, hosting) under strict confidentiality, or when required by law.</p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-obsidian">4. Data Security</h2>
            <p>We use industry-standard encryption, secure cloud infrastructure and access controls to safeguard your information.</p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-obsidian">5. Cookies</h2>
            <p>We use cookies and similar technologies to remember preferences, maintain sessions and analyze usage of our platform.</p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-obsidian">6. Your Rights</h2>
            <p>You may request access, correction or deletion of your personal data at any time by writing to <a href="mailto:support@charvexglobal.com" className="text-brand-accent">support@charvexglobal.com</a>.</p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-obsidian">7. Children's Privacy</h2>
            <p>Our services are intended for users aged 16 and above. We do not knowingly collect data from children under 16 without parental consent.</p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-obsidian">8. Updates to This Policy</h2>
            <p>We may update this policy from time to time. The latest version will always be available on this page and at <a href="https://charvexglobal.com" target="_blank" rel="noopener noreferrer" className="text-brand-accent">charvexglobal.com</a>.</p>
          </section>
          <section>
            <h2 className="font-display text-xl font-bold text-obsidian">9. Contact</h2>
            <p>Privacy concerns? Email <a href="mailto:support@charvexglobal.com" className="text-brand-accent">support@charvexglobal.com</a>.</p>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
