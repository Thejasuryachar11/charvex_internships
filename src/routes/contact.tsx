import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import contactBanner from "@/assets/contact-banner.jpg";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Charvex Global LLP" },
      { name: "description", content: "Get in touch with Charvex Global LLP. Reach our support, careers and partnerships team." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [submitting, setSubmitting] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") || "");
    const email = String(data.get("email") || "");
    const phone = String(data.get("phone") || "");
    const subject = String(data.get("subject") || "Website enquiry");
    const message = String(data.get("message") || "");

    setSubmitting(true);
    const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0APhone: ${phone}%0D%0A%0D%0A${encodeURIComponent(message)}`;
    window.location.href = `mailto:hr@charvexglobal.com?subject=${encodeURIComponent(subject)}&body=${body}`;
    toast.success("Opening your email client…");
    setTimeout(() => setSubmitting(false), 1500);
  }

  return (
    <div className="min-h-screen bg-canvas">
      <SiteNav />
      <main className="mx-auto max-w-5xl px-6 py-20">
        <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-brand-accent mb-4">Get in Touch</p>
        <h1 className="font-display text-4xl md:text-5xl font-extrabold text-obsidian leading-tight">Contact Charvex Global</h1>
        <p className="mt-4 text-brand-muted max-w-2xl">
          Questions about programs, enrollment, or partnerships? Send us a message and our team will reply within 1 business day.
        </p>
        <img
          src={contactBanner}
          alt="Workspace with laptop and contact form"
          width={1600}
          height={640}
          loading="lazy"
          className="mt-10 w-full aspect-[5/2] object-cover rounded-2xl shadow-xl ring-1 ring-black/5"
        />

        <div className="mt-12 grid md:grid-cols-3 gap-10">
          <aside className="md:col-span-1 space-y-6 text-sm">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-brand-muted mb-1">Support</p>
              <a href="mailto:support@charvexglobal.com" className="text-obsidian font-medium hover:text-brand-accent">support@charvexglobal.com</a>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-brand-muted mb-1">Careers</p>
              <a href="mailto:careers@charvexglobal.com" className="text-obsidian font-medium hover:text-brand-accent">careers@charvexglobal.com</a>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-brand-muted mb-1">Partnerships</p>
              <a href="mailto:partners@charvexglobal.com" className="text-obsidian font-medium hover:text-brand-accent">partners@charvexglobal.com</a>
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-brand-muted mb-1">Website</p>
              <a href="https://charvexglobal.com" target="_blank" rel="noopener noreferrer" className="text-obsidian font-medium hover:text-brand-accent">charvexglobal.com</a>
            </div>
          </aside>

          <form onSubmit={onSubmit} className="md:col-span-2 bg-white border border-slate-200 rounded-lg p-8 space-y-5">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-bold uppercase tracking-widest text-obsidian mb-2 block">Full Name</label>
                <Input name="name" required placeholder="Your name" />
              </div>
              <div>
                <label className="text-[10px] font-bold uppercase tracking-widest text-obsidian mb-2 block">Email</label>
                <Input name="email" type="email" required placeholder="you@example.com" />
              </div>
            </div>
            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest text-obsidian mb-2 block">Phone Number</label>
              <Input name="phone" type="tel" placeholder="+91 98765 43210" />
            </div>
            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest text-obsidian mb-2 block">Subject</label>
              <Input name="subject" required placeholder="How can we help?" />
            </div>
            <div>
              <label className="text-[10px] font-bold uppercase tracking-widest text-obsidian mb-2 block">Message</label>
              <Textarea name="message" required rows={6} placeholder="Tell us a bit more…" />
            </div>
            <Button type="submit" disabled={submitting} className="w-full sm:w-auto">
              {submitting ? "Sending…" : "Send Message"}
            </Button>
            <p className="text-xs text-brand-muted">
              By submitting this form you agree to our <a href="/terms" className="underline">Terms</a> and <a href="/privacy" className="underline">Privacy Policy</a>. Your message will be sent to hr@charvexglobal.com.
            </p>
          </form>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
