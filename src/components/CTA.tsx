import { useState } from "react";
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles, Lock } from "lucide-react";

export default function CTA() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      setError("Please enter a valid work email (e.g., name@company.lk)");
      return;
    }
    setError("");
    setDone(true);
  };

  return (
    <section id="cta" className="relative scroll-mt-24 overflow-hidden border-t border-stone-soft bg-[linear-gradient(180deg,var(--tw-hero-gradient-2)_0%,var(--tw-hero-gradient-3)_55%,var(--tw-bg-main)_100%)]">
      {/* Ambient backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-grid-light opacity-55" />
        <div className="absolute -bottom-32 left-1/2 h-[420px] w-[860px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,var(--tw-glow),transparent_65%)]" />
        <div className="absolute -left-32 top-0 h-[300px] w-[380px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(90,130,190,0.12),transparent_65%)]" />
        <div className="absolute -right-32 top-0 h-[300px] w-[380px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(90,130,190,0.12),transparent_65%)]" />
      </div>

      <div className="relative mx-auto max-w-5xl px-4 py-20 text-center sm:px-6 sm:py-24 lg:px-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-stone-soft bg-theme-surface/85 px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[var(--tw-accent-text)] shadow-sm backdrop-blur">
          <Sparkles className="h-3.5 w-3.5" /> Free · No credit card · 2 minutes
        </span>

        <h2 className="mx-auto mt-6 max-w-3xl text-balance font-display text-4xl font-medium leading-[1.08] text-theme-title sm:text-6xl">
          Your next tender is waiting.
          <br />
          <span
            className="not-italic text-transparent"
            style={{
              backgroundImage: "linear-gradient(115deg, var(--tw-accent-dark) 0%, var(--tw-accent-primary) 45%, var(--tw-accent-light) 100%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
            }}
          >
            Be ready before it is.
          </span>
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-[16px] leading-relaxed text-theme-body">
          Upload one tender pack and see your eligibility verdicts, missing evidence and personalised action plan — free, in minutes. Your documents stay yours, always.
        </p>

        {done ? (
          <div className="mx-auto mt-9 max-w-md rounded-2xl border border-theme-success/25 bg-theme-success-soft p-6 shadow-card" role="status">
            <CheckCircle2 className="mx-auto h-12 w-12 text-theme-success" strokeWidth={1.6} />
            <p className="mt-3 font-display text-xl font-semibold text-theme-title">Welcome to the bid-ready side.</p>
            <p className="mt-1.5 text-[13px] leading-relaxed text-theme-body">
              We&rsquo;ve sent your secure workspace link to <span className="font-semibold text-theme-success">{email.trim()}</span>. Upload your first tender pack and your analysis starts within minutes.
            </p>
            <button
              onClick={() => { setDone(false); setEmail(""); }}
              className="mt-4 text-[11px] font-bold uppercase tracking-[0.18em] text-[var(--tw-accent-text)] hover:opacity-80"
            >
              Analyse another tender
            </button>
          </div>
        ) : (
          <form onSubmit={submit} className="mx-auto mt-9 flex max-w-md flex-col gap-3 sm:max-w-lg sm:flex-row" noValidate>
            <label className="sr-only" htmlFor="cta-email">Work email</label>
            <input
              id="cta-email"
              type="email"
              required
              value={email}
              onChange={(e) => { setEmail(e.target.value); setError(""); }}
              placeholder="you@company.lk"
              aria-invalid={Boolean(error)}
              aria-describedby={error ? "cta-email-error" : undefined}
              className="h-14 flex-1 rounded-md border border-theme-border-strong bg-theme-surface px-5 text-[15px] font-medium text-theme-title placeholder-theme-muted shadow-sm transition-colors focus:border-[var(--tw-accent-primary)] focus:bg-theme-surface focus:outline-none"
            />
            <button
              type="submit"
              className="theme-accent-btn group inline-flex h-14 items-center justify-center gap-2 whitespace-nowrap rounded-md px-6 text-[15px] font-bold transition-all duration-300"
            >
              Get my free analysis
              <ArrowRight className="h-4.5 w-4.5 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2.4} />
            </button>
          </form>
        )}
        {error && !done && <p id="cta-email-error" role="alert" className="mt-2.5 text-[12px] font-semibold text-theme-danger">{error}</p>}

        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[11px] font-medium text-theme-muted">
          <span className="inline-flex items-center gap-1.5"><Lock className="h-3.5 w-3.5 text-[var(--tw-accent-text)]" /> Documents never used to train public AI</span>
          <span className="inline-flex items-center gap-1.5"><ShieldCheck className="h-3.5 w-3.5 text-[var(--tw-accent-text)]" /> Explainable, clause-cited verdicts</span>
          <span className="inline-flex items-center gap-1.5"><CheckCircle2 className="h-3.5 w-3.5 text-[var(--tw-accent-text)]" /> Cancel anytime · LKR invoicing</span>
        </div>
      </div>
    </section>
  );
}
