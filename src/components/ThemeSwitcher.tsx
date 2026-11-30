import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Palette, Check, Sparkles, X, Info, ArrowRight } from "lucide-react";
import { useTheme, THEME_OPTIONS } from "../context/ThemeContext";

export default function ThemeSwitcher() {
  const { theme, setTheme, currentTheme } = useTheme();
  const [openInfo, setOpenInfo] = useState(false);

  return (
    <>
      {/* Floating Bottom Dock */}
      <aside
        aria-label="Theme switcher"
        className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 max-w-[calc(100vw-20px)] sm:bottom-6"
      >
        <div className="flex items-center gap-1 overflow-x-auto rounded-full border border-stone-soft bg-white/95 p-1 shadow-[0_18px_45px_-12px_rgba(8,26,46,0.25)] backdrop-blur-xl transition-all duration-300 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-1.5 sm:p-1.5">
          {/* Label icon */}
          <div className="hidden items-center gap-2 pl-2 pr-1 text-[11px] font-bold text-slate-500 md:flex">
            <Palette className="h-3.5 w-3.5 text-[var(--tw-accent-primary)]" />
            <span>Theme Options</span>
            <span className="h-3 w-px bg-stone-soft" />
          </div>

          {/* Theme buttons */}
          <div className="flex items-center gap-1" role="radiogroup" aria-label="Select color palette">
            {THEME_OPTIONS.map((opt) => {
              const active = opt.id === theme;
              return (
                <button
                  key={opt.id}
                  role="radio"
                  aria-checked={active}
                  onClick={() => setTheme(opt.id)}
                  title={`${opt.name} — ${opt.tagline}`}
                  className={`group relative flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-300 sm:px-3.5 sm:py-2 ${
                    active
                      ? "bg-navy-900 text-white shadow-md ring-1 ring-white/10"
                      : "text-slate-600 hover:bg-stone-soft/50 hover:text-navy-900"
                  }`}
                >
                  {/* Swatch dots */}
                  <span className="relative flex h-3.5 w-3.5 items-center justify-center">
                    <span
                      className="absolute inset-0 rounded-full shadow-sm ring-1 ring-black/10"
                      style={{ backgroundColor: opt.swatches.primary }}
                    />
                    {active && <Check className="relative h-2.5 w-2.5 text-white" strokeWidth={3} />}
                  </span>

                  {/* Name label */}
                  <span className="whitespace-nowrap text-[11px] sm:text-[12px]">{opt.name}</span>

                  {/* Active indicator dot */}
                  {active && (
                    <span
                      className="hidden h-1.5 w-1.5 rounded-full sm:inline-block"
                      style={{ backgroundColor: opt.swatches.primary }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Info toggle */}
          <button
            onClick={() => setOpenInfo((v) => !v)}
            aria-expanded={openInfo}
            aria-label="Theme comparison info"
            className="grid h-8 w-8 place-items-center rounded-full text-slate-400 transition-colors hover:bg-stone-soft/60 hover:text-navy-900 sm:h-9 sm:w-9"
          >
            <Info className="h-4 w-4" />
          </button>
        </div>
      </aside>

      {/* Theme Info Modal / Drawer */}
      <AnimatePresence>
        {openInfo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpenInfo(false)}
              className="absolute inset-0 bg-navy-900/40 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-stone-soft bg-white p-6 shadow-2xl sm:p-8"
              role="dialog"
              aria-modal="true"
              aria-labelledby="theme-dialog-title"
            >
              <div className="flex items-start justify-between border-b border-stone-soft pb-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 rounded-full border border-stone-soft bg-mist px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    <Sparkles className="h-3 w-3 text-[var(--tw-accent-primary)]" />
                    Color Palette Explorer
                  </div>
                  <h3 id="theme-dialog-title" className="mt-2 font-display text-2xl font-semibold text-navy-900">
                    4 Light Theme Directions for TenderWise
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    Click any option below to transform the entire website instantly.
                  </p>
                </div>
                <button
                  onClick={() => setOpenInfo(false)}
                  className="grid h-8 w-8 place-items-center rounded-full text-slate-400 hover:bg-mist hover:text-navy-900"
                  aria-label="Close dialog"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {THEME_OPTIONS.map((opt) => {
                  const active = opt.id === theme;
                  return (
                    <div
                      key={opt.id}
                      onClick={() => setTheme(opt.id)}
                      className={`cursor-pointer rounded-2xl border p-4.5 transition-all duration-300 ${
                        active
                          ? "border-[var(--tw-accent-primary)] bg-[var(--tw-accent-soft)] shadow-md ring-2 ring-[var(--tw-accent-primary)]/20"
                          : "border-stone-soft bg-white hover:border-slate-300 hover:shadow-card"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span
                            className="h-4 w-4 rounded-full border border-black/10 shadow-sm"
                            style={{ backgroundColor: opt.swatches.primary }}
                          />
                          <span className="font-display text-base font-semibold text-navy-900">
                            {opt.name}
                          </span>
                        </div>
                        {active ? (
                          <span className="flex items-center gap-1 rounded-full bg-navy-900 px-2 py-0.5 text-[9px] font-bold uppercase text-white">
                            <Check className="h-2.5 w-2.5" /> Active
                          </span>
                        ) : (
                          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                            Select
                          </span>
                        )}
                      </div>

                      <p className="mt-2 text-[11px] font-semibold text-[var(--tw-accent-text)]">
                        {opt.tagline}
                      </p>
                      <p className="mt-1.5 text-[11.5px] leading-relaxed text-slate-600">
                        {opt.description}
                      </p>

                      <div className="mt-3 flex items-center justify-between border-t border-stone-soft/60 pt-2.5 text-[10px]">
                        <span className="text-slate-400">Best for:</span>
                        <span className="font-medium text-navy-900">{opt.sampleTag}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-stone-soft pt-4 sm:flex-row">
                <span className="text-xs text-slate-500">
                  Currently active: <strong className="text-navy-900">{currentTheme.name}</strong> ({currentTheme.category})
                </span>
                <button
                  onClick={() => setOpenInfo(false)}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-navy-900 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-navy-800"
                >
                  Done Exploring
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
