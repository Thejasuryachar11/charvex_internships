// PDF generation for certificates, offer letters, and fee receipts.
// Runs in the browser only (jsPDF uses canvas/blob). Call from event handlers.
import { jsPDF } from "jspdf";

const NAVY = "#0A0F1C";
const ACCENT = "#0284C7";
const MUTED = "#64748B";

function setHeader(doc: jsPDF, title: string) {
  doc.setFillColor(NAVY);
  doc.rect(0, 0, 297, 16, "F");
  doc.setTextColor("#FFFFFF");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text("CHARVEX GLOBAL LLP", 14, 10);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text(title.toUpperCase(), 297 - 14, 10, { align: "right" });
}

function setBorder(doc: jsPDF) {
  doc.setDrawColor(ACCENT);
  doc.setLineWidth(0.6);
  doc.rect(8, 22, 281, 184);
}

export function downloadAssessmentCertificate(opts: {
  name: string;
  score: number;
  total: number;
  date: string;
  certificateId: string;
}) {
  const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
  setHeader(doc, "Assessment Qualification Certificate");
  setBorder(doc);

  doc.setTextColor(NAVY);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(28);
  doc.text("Certificate of Qualification", 148.5, 50, { align: "center" });

  doc.setFont("helvetica", "normal");
  doc.setTextColor(MUTED);
  doc.setFontSize(12);
  doc.text("This is to certify that", 148.5, 70, { align: "center" });

  doc.setTextColor(NAVY);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(26);
  doc.text(opts.name, 148.5, 88, { align: "center" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);
  doc.setTextColor(MUTED);
  const line = `has successfully qualified the Charvex Global Aptitude Assessment with a score of ${opts.score} / ${opts.total},`;
  doc.text(line, 148.5, 105, { align: "center" });
  doc.text("meeting the eligibility criteria for our internship and mentorship programs.", 148.5, 113, { align: "center" });

  doc.setFontSize(10);
  doc.setTextColor(NAVY);
  doc.text(`Certificate ID: ${opts.certificateId}`, 24, 180);
  doc.text(`Issued: ${new Date(opts.date).toLocaleDateString()}`, 297 - 24, 180, { align: "right" });

  doc.setDrawColor(NAVY);
  doc.line(24, 168, 90, 168);
  doc.line(207, 168, 273, 168);
  doc.setFontSize(9);
  doc.setTextColor(MUTED);
  doc.text("Director, Charvex Global LLP", 57, 174, { align: "center" });
  doc.text("Authorized Signatory", 240, 174, { align: "center" });

  doc.save(`Charvex-Assessment-${opts.certificateId}.pdf`);
}

export function downloadOfferLetter(opts: {
  name: string;
  internshipId: string;
  domain: string;
  durationMonths: number;
  mode: string;
  startDate: string;
  endDate: string;
}) {
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  // header
  doc.setFillColor(NAVY);
  doc.rect(0, 0, 210, 22, "F");
  doc.setTextColor("#FFFFFF");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.text("CHARVEX GLOBAL LLP", 14, 13);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text("Internship Offer Letter", 210 - 14, 13, { align: "right" });

  doc.setTextColor(NAVY);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text(`Ref: ${opts.internshipId}`, 14, 34);
  doc.text(`Date: ${new Date().toLocaleDateString()}`, 210 - 14, 34, { align: "right" });

  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.text("Internship Offer", 14, 50);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.text(`Dear ${opts.name},`, 14, 64);

  const body = doc.splitTextToSize(
    `We are pleased to offer you an internship position at Charvex Global LLP in the domain of ${opts.domain}. Following your successful qualification of our aptitude assessment and program enrolment, you have been selected for our ${opts.durationMonths}-month structured internship and mentorship program.`,
    180
  );
  doc.text(body, 14, 74);

  // table
  const tableY = 110;
  const rows: [string, string][] = [
    ["Internship ID", opts.internshipId],
    ["Domain", opts.domain],
    ["Duration", `${opts.durationMonths} Months`],
    ["Mode", opts.mode],
    ["Start Date", new Date(opts.startDate).toLocaleDateString()],
    ["End Date", new Date(opts.endDate).toLocaleDateString()],
  ];
  doc.setDrawColor("#E2E8F0");
  doc.setLineWidth(0.2);
  rows.forEach((r, i) => {
    const y = tableY + i * 9;
    doc.setFillColor(i % 2 === 0 ? "#F8FAFC" : "#FFFFFF");
    doc.rect(14, y - 6, 182, 9, "F");
    doc.setTextColor(MUTED);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text(r[0], 18, y);
    doc.setTextColor(NAVY);
    doc.setFont("helvetica", "normal");
    doc.text(r[1], 90, y);
  });

  const after = tableY + rows.length * 9 + 10;
  doc.setTextColor(NAVY);
  const closing = doc.splitTextToSize(
    "You will receive weekly mentorship sessions, orientation classes, and structured tasks via your student dashboard. Upon successful completion, an Internship Completion Certificate will be issued automatically.",
    180
  );
  doc.text(closing, 14, after);

  doc.text("We look forward to your contributions.", 14, after + 22);
  doc.setFont("helvetica", "bold");
  doc.text("Charvex Global LLP", 14, after + 38);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(MUTED);
  doc.setFontSize(9);
  doc.text("Authorized Signatory", 14, after + 44);

  doc.save(`Charvex-OfferLetter-${opts.internshipId}.pdf`);
}

export function downloadCompletionCertificate(opts: {
  name: string;
  domain: string;
  durationMonths: number;
  internshipId: string;
}) {
  const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
  setHeader(doc, "Internship Completion Certificate");
  setBorder(doc);

  doc.setTextColor(NAVY);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(28);
  doc.text("Certificate of Completion", 148.5, 50, { align: "center" });

  doc.setFont("helvetica", "normal");
  doc.setTextColor(MUTED);
  doc.setFontSize(12);
  doc.text("This is to proudly certify that", 148.5, 70, { align: "center" });

  doc.setTextColor(NAVY);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(26);
  doc.text(opts.name, 148.5, 88, { align: "center" });

  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);
  doc.setTextColor(MUTED);
  doc.text(
    `has successfully completed a ${opts.durationMonths}-month Internship in ${opts.domain}`,
    148.5,
    105,
    { align: "center" }
  );
  doc.text("at Charvex Global LLP with dedication and excellence.", 148.5, 113, { align: "center" });

  doc.setFontSize(10);
  doc.setTextColor(NAVY);
  doc.text(`Certificate ID: ${opts.internshipId}`, 24, 180);
  doc.text(`Issued: ${new Date().toLocaleDateString()}`, 297 - 24, 180, { align: "right" });

  doc.setDrawColor(NAVY);
  doc.line(24, 168, 90, 168);
  doc.line(207, 168, 273, 168);
  doc.setFontSize(9);
  doc.setTextColor(MUTED);
  doc.text("Director, Charvex Global LLP", 57, 174, { align: "center" });
  doc.text("Authorized Signatory", 240, 174, { align: "center" });

  doc.save(`Charvex-Completion-${opts.internshipId}.pdf`);
}

export function downloadFeeReceipt(opts: {
  name: string;
  internshipId: string;
  amount: number;
  paymentId: string;
  date: string;
}) {
  const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
  doc.setFillColor(NAVY);
  doc.rect(0, 0, 210, 22, "F");
  doc.setTextColor("#FFFFFF");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.text("CHARVEX GLOBAL LLP", 14, 13);
  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");
  doc.text("Fee Receipt", 210 - 14, 13, { align: "right" });

  doc.setTextColor(NAVY);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text("Payment Receipt", 14, 40);

  const rows: [string, string][] = [
    ["Receipt No.", `RCPT-${opts.paymentId.slice(-8).toUpperCase()}`],
    ["Date", new Date(opts.date).toLocaleString()],
    ["Student", opts.name],
    ["Internship ID", opts.internshipId],
    ["Payment ID", opts.paymentId],
    ["Amount Paid", `INR ${opts.amount.toLocaleString("en-IN")}`],
    ["Status", "PAID"],
  ];
  rows.forEach((r, i) => {
    const y = 55 + i * 10;
    doc.setFillColor(i % 2 === 0 ? "#F8FAFC" : "#FFFFFF");
    doc.rect(14, y - 6, 182, 10, "F");
    doc.setFont("helvetica", "bold");
    doc.setTextColor(MUTED);
    doc.setFontSize(10);
    doc.text(r[0], 18, y);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(NAVY);
    doc.text(r[1], 90, y);
  });

  doc.setFontSize(9);
  doc.setTextColor(MUTED);
  doc.text("This is a computer-generated receipt and does not require a signature.", 14, 280);

  doc.save(`Charvex-Receipt-${opts.internshipId}.pdf`);
}
