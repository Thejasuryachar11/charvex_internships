import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { store } from "@/lib/store";
import type { Enrollment } from "@/lib/types";

export const Route = createFileRoute("/payment")({
  validateSearch: (s: Record<string, unknown>) => ({ id: String(s.id ?? "") }),
  head: () => ({ meta: [{ title: "Payment — Charvex Global" }] }),
  component: PaymentPage,
});

function PaymentPage() {
  const { id } = Route.useSearch();
  const navigate = useNavigate();
  const [enrollment, setEnrollment] = useState<Enrollment | null>(null);
  const [qr, setQr] = useState<string>("");
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    const e = store.getEnrollment(id);
    if (!e) { navigate({ to: "/enroll" }); return; }
    setEnrollment(e);
    // Generate dummy Razorpay-style UPI QR
    const upi = `upi://pay?pa=charvex@razorpay&pn=Charvex%20Global%20LLP&am=${e.fee}&tn=${encodeURIComponent(e.internshipId)}&cu=INR`;
    QRCode.toDataURL(upi, { width: 280, margin: 1, color: { dark: "#0A0F1C", light: "#FFFFFF" } })
      .then(setQr).catch(() => {});
  }, [id, navigate]);

  function pay() {
    if (!enrollment) return;
    setProcessing(true);
    // Simulate Razorpay flow
    setTimeout(() => {
      const updated: Enrollment = {
        ...enrollment,
        paid: true,
        paymentId: `pay_${Math.random().toString(36).slice(2, 12).toUpperCase()}`,
      };
      store.saveEnrollment(updated);
      navigate({ to: "/dashboard" });
    }, 1500);
  }

  if (!enrollment) return null;

  return (
    <div className="min-h-screen bg-slate-50">
      <SiteNav />
      <div className="mx-auto max-w-5xl px-6 py-16">
        <div className="text-center mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">Secure Checkout</span>
          <h1 className="mt-2 font-display text-4xl font-bold">Complete Your Payment</h1>
          <p className="mt-3 text-brand-muted">Scan the QR or click the button to pay via Razorpay (sandbox).</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* QR side */}
          <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
            <div className="inline-block p-4 bg-white rounded-xl border-2 border-dashed border-slate-200">
              {qr ? (
                <img src={qr} alt="Payment QR" width={280} height={280} className="size-[280px]" />
              ) : (
                <div className="size-[280px] bg-slate-100 animate-pulse rounded" />
              )}
            </div>
            <div className="mt-6">
              <div className="text-[10px] font-bold uppercase tracking-widest text-brand-muted">Pay using any UPI app</div>
              <div className="mt-2 inline-flex gap-2">
                {["GPay", "PhonePe", "Paytm", "BHIM"].map((u) => (
                  <span key={u} className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 bg-slate-100 rounded">{u}</span>
                ))}
              </div>
            </div>
            <div className="mt-6 text-xs text-brand-muted">
              UPI ID: <span className="font-mono text-obsidian">charvex@razorpay</span>
            </div>
          </div>

          {/* Summary side */}
          <div className="rounded-2xl bg-obsidian p-8 text-white">
            <h3 className="font-display text-xl font-bold">Order Summary</h3>
            <div className="mt-6 space-y-3 text-sm">
              <Row k="Internship ID" v={enrollment.internshipId} />
              <Row k="Domain" v={enrollment.domain} />
              <Row k="Duration" v={`${enrollment.durationMonths} Months`} />
              <Row k="Mode" v={enrollment.mode} />
              <Row k="College" v={enrollment.college} />
            </div>
            <hr className="my-6 border-white/10" />
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-white/60">Program Fee</span>
                <span>₹{enrollment.fee.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-white/60">GST</span>
                <span className="text-emerald-400">Included</span>
              </div>
            </div>
            <hr className="my-6 border-white/10" />
            <div className="flex justify-between items-end">
              <span className="text-lg font-bold">Total Payable</span>
              <span className="font-display text-3xl font-extrabold">₹{enrollment.fee.toLocaleString("en-IN")}</span>
            </div>
            <button
              onClick={pay}
              disabled={processing}
              className="mt-8 w-full rounded-lg bg-brand-accent py-4 font-bold text-white hover:bg-sky-700 transition-all disabled:opacity-60"
            >
              {processing ? "Processing payment…" : "Pay with Razorpay"}
            </button>
            <p className="mt-3 text-center text-[10px] text-white/40 uppercase tracking-widest">
              Sandbox mode — no real money charged
            </p>
          </div>
        </div>

        <div className="mt-8 text-center">
          <Link to="/enroll" className="text-sm text-brand-muted hover:text-obsidian">← Back to configuration</Link>
        </div>
      </div>
      <SiteFooter />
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
