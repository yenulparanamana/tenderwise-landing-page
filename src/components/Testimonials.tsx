import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

const TESTIMONIALS = [
  {
    quote: "We used to lose two weeks just figuring out whether a tender was worth pursuing. TenderWise told us in four minutes that we were ineligible on one clause — and exactly what to fix. We won the next one.",
    name: "Nimal Perera",
    role: "Managing Director",
    company: "Serendib Engineering (Pvt) Ltd · Colombo",
    initials: "NP",
    color: "#1f4061",
    win: "Won LKR 84M substation upgrade bid",
  },
  {
    quote: "The amendment alert saved us. Corrigendum 2 doubled the bid security and moved the deadline — TenderWise emailed us the impact summary before we even opened the PDF. That is not a tool, that is a bid manager.",
    name: "Fathima Rizna",
    role: "Operations & Compliance Manager",
    company: "Ceylon Bay Exports (Pvt) Ltd · Galle",
    initials: "FR",
    color: "#3d2f5a",
    win: "Renewed LKR 120M garment supply contract",
  },
  {
    quote: "As a five-person firm with no tender department, we were guessing. The Evidence Passport alone paid for a year of subscription — every certificate is now tracked, verified and submission-ready.",
    name: "Dilan Abeysekera",
    role: "Founder & CEO",
    company: "Uva Highlands Fresh Foods · Badulla",
    initials: "DA",
    color: "#0f3a3a",
    win: "First-ever government supply contract won",
  },
  {
    quote: "The explainable verdicts won over our board. Every requirement is tied to clause and evidence, so our directors approve submissions with confidence instead of blind trust.",
    name: "Sandya Kumarasinghe",
    role: "Finance Director",
    company: "Kandurata Textiles (Pvt) Ltd · Kandy",
    initials: "SK",
    color: "#4a2c2c",
    win: "Shortlisted for BOI logistics tender",
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % TESTIMONIALS.length), 6500);
    return () => window.clearInterval(id);
  }, [paused]);

  const t = TESTIMONIALS[index];

  return (
    <section className="border-y border-stone-soft bg-mist py-20 sm:py-24" aria-label="Customer stories" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="flex items-center justify-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--tw-accent-text)]">
            <span className="h-px w-8 bg-[var(--tw-accent-primary)]" /> Customer stories <span className="h-px w-8 bg-[var(--tw-accent-primary)]" />
          </p>
          <h2 className="mt-4 text-balance font-display text-4xl font-medium leading-[1.1] tracking-tight text-theme-title sm:text-5xl">
            Sri Lankan SMEs, <span className="not-italic text-[var(--tw-accent-text)]">winning with evidence</span>
          </h2>
        </div>

        <div className="mx-auto mt-12 grid max-w-6xl gap-8 lg:grid-cols-12 lg:items-center">
          {/* Big quote panel */}
          <div className="relative overflow-hidden rounded-3xl border border-stone-soft bg-theme-surface p-8 shadow-card sm:p-10 lg:col-span-8">
            <span
              className="absolute inset-x-0 top-0 h-1"
              style={{ background: "linear-gradient(to right, var(--tw-accent-dark), var(--tw-accent-primary), var(--tw-accent-light))" }}
              aria-hidden="true"
            />
            <Quote className="absolute -left-3 -top-1 h-28 w-28 opacity-15" style={{ color: "var(--tw-accent-primary)" }} strokeWidth={1} aria-hidden="true" />
            <AnimatePresence mode="wait">
              <motion.figure
                key={index}
                initial={{ opacity: 0, x: 34 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <div className="flex gap-1" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5"
                      style={{ fill: "var(--tw-accent-primary)", color: "var(--tw-accent-primary)" }}
                      strokeWidth={0}
                    />
                  ))}
                </div>
                <blockquote className="mt-5 min-h-[132px] text-balance font-display text-[19px] font-medium leading-[1.45] text-theme-title sm:text-[23px]">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-stone-soft pt-6">
                  <div className="flex items-center gap-4">
                    <span className="grid h-14 w-14 place-items-center rounded-full text-[15px] font-bold text-white" style={{ background: t.color }}>{t.initials}</span>
                    <div>
                      <p className="text-[15px] font-bold text-theme-title">{t.name}</p>
                      <p className="text-[11px] font-medium text-theme-muted">{t.role} · {t.company}</p>
                    </div>
                  </div>
                  <span className="rounded-full border border-[var(--tw-accent-soft-border)] bg-[var(--tw-accent-soft)] px-3.5 py-1.5 text-[9.5px] font-bold uppercase tracking-[0.12em] text-[var(--tw-accent-text)]">
                    {t.win}
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
            <div className="mt-6 flex items-center justify-between">
              <div className="flex gap-2" role="tablist" aria-label="Testimonial selector">
                {TESTIMONIALS.map((item, i) => (
                  <button
                    key={i}
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Show ${item.name}'s story`}
                    onClick={() => setIndex(i)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === index ? "w-8 bg-[var(--tw-accent-primary)]" : "w-3 bg-theme-title/15 hover:bg-theme-title/30"
                    }`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
                  aria-label="Previous testimonial"
                  className="grid h-10 w-10 place-items-center rounded-full border border-stone-soft bg-theme-surface text-theme-muted transition-colors hover:border-[var(--tw-accent-primary)] hover:text-[var(--tw-accent-text)]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  onClick={() => setIndex((i) => (i + 1) % TESTIMONIALS.length)}
                  aria-label="Next testimonial"
                  className="grid h-10 w-10 place-items-center rounded-full border border-stone-soft bg-theme-surface text-theme-muted transition-colors hover:border-[var(--tw-accent-primary)] hover:text-[var(--tw-accent-text)]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Side proof stack */}
          <div className="flex flex-col gap-4 lg:col-span-4">
            {[
              { n: "2,400+", d: "SMEs across all 9 provinces now prepare bids on TenderWise" },
              { n: "18,500+", d: "tender packs analysed — from ICT and construction to supply & services" },
              { n: "LKR 38B+", d: "in evaluated bid value assessed through the platform since 2023" },
              { n: "71%", d: "average cut in bid-preparation time reported by Growth customers" },
            ].map((s) => (
              <div key={s.n} className="flex items-baseline gap-4 rounded-2xl border border-stone-soft bg-theme-surface p-5 shadow-card transition-transform duration-300 hover:translate-x-1.5">
                <span className="font-display text-[30px] font-semibold leading-none text-[var(--tw-accent-text)] tabular">{s.n}</span>
                <span className="text-[11px] font-medium leading-snug text-theme-body">{s.d}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
