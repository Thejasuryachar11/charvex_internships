import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { store } from "@/lib/store";
import { QUESTIONS, PASS_MARK, shuffle, type Question } from "@/lib/quiz-data";
import { downloadAssessmentCertificate } from "@/lib/pdf";
import type { User, QuizAttempt } from "@/lib/types";

export const Route = createFileRoute("/quiz")({
  head: () => ({ meta: [{ title: "Aptitude Assessment — Charvex Global" }] }),
  component: QuizPage,
});

function QuizPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [started, setStarted] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [idx, setIdx] = useState(0);
  const [result, setResult] = useState<QuizAttempt | null>(null);

  useEffect(() => {
    const u = store.getCurrentUser();
    if (!u) {
      navigate({ to: "/auth" });
      return;
    }
    setUser(u);
    const best = store.bestAttempt(u.id);
    if (best?.passed) setResult(best);
  }, [navigate]);

  function start() {
    setQuestions(shuffle(QUESTIONS));
    setAnswers({});
    setIdx(0);
    setResult(null);
    setStarted(true);
  }

  function submit() {
    if (!user) return;
    const score = questions.reduce((s, q, i) => (answers[i] === q.answer ? s + 1 : s), 0);
    const att = store.saveAttempt({
      userId: user.id,
      score,
      total: questions.length,
      passed: score >= PASS_MARK,
    });
    setResult(att);
    setStarted(false);
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-slate-50">
      <SiteNav />
      <div className="mx-auto max-w-3xl px-6 py-16">
        {!started && !result && <Intro onStart={start} />}
        {started && questions.length > 0 && (
          <QuizRunner
            questions={questions}
            answers={answers}
            idx={idx}
            setIdx={setIdx}
            setAnswers={setAnswers}
            onSubmit={submit}
          />
        )}
        {result && <Result user={user} attempt={result} onRetry={start} />}
      </div>
      <SiteFooter />
    </div>
  );
}

function Intro({ onStart }: { onStart: () => void }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
      <span className="text-xs font-bold uppercase tracking-widest text-brand-accent">Step 02 of 04</span>
      <h1 className="mt-3 font-display text-3xl font-bold">Aptitude Qualification Assessment</h1>
      <p className="mt-3 text-brand-muted max-w-lg mx-auto">
        Answer 30 MCQs across aptitude, reasoning, and basic technical concepts. You need at least <strong>{PASS_MARK}/30</strong> to qualify for internship enrollment.
      </p>
      <div className="mt-8 grid grid-cols-3 gap-4 max-w-md mx-auto">
        <Box t="30" s="Questions" />
        <Box t="25" s="Passing Mark" />
        <Box t="—" s="No timer in v1" />
      </div>
      <button onClick={onStart} className="mt-10 rounded-lg bg-obsidian px-8 py-4 font-bold text-white hover:bg-slate-800 transition-colors">
        Start Assessment
      </button>
    </div>
  );
}

function Box({ t, s }: { t: string; s: string }) {
  return (
    <div className="rounded-xl bg-slate-50 p-4 border border-slate-100">
      <div className="font-display text-2xl font-extrabold">{t}</div>
      <div className="text-[10px] uppercase tracking-widest text-brand-muted font-bold mt-1">{s}</div>
    </div>
  );
}

function QuizRunner({
  questions, answers, idx, setIdx, setAnswers, onSubmit,
}: {
  questions: Question[];
  answers: Record<number, number>;
  idx: number;
  setIdx: (n: number) => void;
  setAnswers: (a: Record<number, number>) => void;
  onSubmit: () => void;
}) {
  const q = questions[idx];
  const answered = Object.keys(answers).length;
  const isLast = idx === questions.length - 1;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <div className="text-xs font-bold uppercase tracking-widest text-brand-muted">Question {idx + 1} / {questions.length}</div>
          <div className="text-xs text-brand-muted mt-1">{answered} answered</div>
        </div>
        <div className="h-2 w-48 bg-slate-100 rounded-full overflow-hidden">
          <div className="h-full bg-brand-accent transition-all" style={{ width: `${((idx + 1) / questions.length) * 100}%` }} />
        </div>
      </div>

      <h2 className="font-display text-xl font-bold leading-snug">{q.q}</h2>

      <div className="mt-6 space-y-3">
        {q.options.map((opt, i) => {
          const selected = answers[idx] === i;
          return (
            <button
              key={i}
              onClick={() => setAnswers({ ...answers, [idx]: i })}
              className={`w-full text-left rounded-xl border-2 p-4 transition-all ${
                selected ? "border-brand-accent bg-sky-50" : "border-slate-100 hover:border-slate-300 bg-white"
              }`}
            >
              <span className={`inline-block mr-3 size-6 rounded-full text-center text-xs font-bold leading-6 ${selected ? "bg-brand-accent text-white" : "bg-slate-100 text-brand-muted"}`}>
                {String.fromCharCode(65 + i)}
              </span>
              <span className="text-sm font-medium">{opt}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-8 flex justify-between">
        <button onClick={() => setIdx(Math.max(0, idx - 1))} disabled={idx === 0} className="px-5 py-2.5 rounded-lg border border-slate-200 text-sm font-bold text-obsidian disabled:opacity-40">
          Previous
        </button>
        {isLast ? (
          <button onClick={onSubmit} disabled={answered < questions.length} className="px-8 py-2.5 rounded-lg bg-obsidian text-white text-sm font-bold disabled:opacity-40">
            Submit Assessment
          </button>
        ) : (
          <button onClick={() => setIdx(idx + 1)} className="px-8 py-2.5 rounded-lg bg-brand-accent text-white text-sm font-bold">
            Next
          </button>
        )}
      </div>
    </div>
  );
}

function Result({ user, attempt, onRetry }: { user: User; attempt: QuizAttempt; onRetry: () => void }) {
  const pct = Math.round((attempt.score / attempt.total) * 100);
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
      <div className={`inline-flex size-20 rounded-full items-center justify-center text-3xl font-extrabold mb-4 ${attempt.passed ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"}`}>
        {attempt.passed ? "✓" : "!"}
      </div>
      <h1 className="font-display text-3xl font-bold">
        {attempt.passed ? "Congratulations — you qualified!" : "Sorry, you did not qualify."}
      </h1>
      <p className="mt-3 text-brand-muted">
        You scored <strong>{attempt.score} / {attempt.total}</strong> ({pct}%). Passing mark is {PASS_MARK}/30.
      </p>

      {attempt.passed ? (
        <>
          <p className="mt-4 text-sm text-brand-muted">Your Assessment Certificate is ready. Proceed to choose your internship program.</p>
          <div className="mt-8 flex flex-wrap gap-3 justify-center">
            <button
              onClick={() => downloadAssessmentCertificate({
                name: user.fullName,
                score: attempt.score,
                total: attempt.total,
                date: attempt.date,
                certificateId: attempt.certificateId,
              })}
              className="rounded-lg border border-slate-200 px-6 py-3 font-bold text-obsidian hover:bg-slate-50"
            >
              Download Certificate (PDF)
            </button>
            <Link to="/enroll" className="rounded-lg bg-brand-accent px-6 py-3 font-bold text-white hover:bg-sky-700">
              Configure My Internship →
            </Link>
          </div>
          <div className="mt-6 text-xs text-brand-muted">Certificate ID: {attempt.certificateId}</div>
        </>
      ) : (
        <button onClick={onRetry} className="mt-8 rounded-lg bg-obsidian px-8 py-3 font-bold text-white hover:bg-slate-800">
          Retry Assessment
        </button>
      )}
    </div>
  );
}
