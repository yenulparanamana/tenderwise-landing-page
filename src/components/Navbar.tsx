
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, X } from "lucide-react";
import Logo from "./Logo";
import ThemeToggle from "./ThemeToggle";

const LINKS = [
  { label: "Platform", href: "#platform" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Showcase", href: "#showcase" },
  { label: "Team", href: "#team" },
  { label: "FAQ", href: "#faq" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#platform");

  // Detect when the user scrolls down
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };

    onScroll();

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Prevent background scrolling when mobile/tablet menu is open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close menu when switching to desktop layout
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-5 sm:pt-7">

      <div className="mx-auto flex w-full min-w-0 max-w-7xl items-center justify-between gap-4">

        {/* Logo */}
        <div className="shrink-0 lg:mr-1 xl:mr-3">
  <Logo variant="dark" />
</div>

        {/* Desktop floating pill navigation */}
        <nav
          className={`hidden shrink-0 items-center justify-center gap-1
                        rounded-full border border-white/60
                        bg-white/70 p-1.5
                        dark:border-white/10 dark:bg-navy-900/70
                        shadow-[0_8px_32px_rgba(0,0,0,0.08)]
                        backdrop-blur-2xl transition-all duration-300
                        lg:flex
            ${scrolled
              ? "bg-white/85 shadow-[0_10px_35px_rgba(0,0,0,0.12)] dark:bg-navy-900/85"
              : ""
            }`}
        >
          {LINKS.map((link) => {
            const isActive = active === link.href;

            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setActive(link.href)}
                className={`relative inline-flex items-center gap-1.5
                  whitespace-nowrap rounded-full px-3.5 py-2.5
                  text-[12.5px] font-medium transition-colors duration-300
                  ${isActive
                    ? "text-navy-900 dark:text-white"
                    : "text-slate-600 hover:text-navy-900 dark:text-white/80 dark:hover:text-white"
                  }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-nav-pill"
                    className="absolute inset-0 rounded-full bg-theme-surface shadow-sm"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30,
                    }}
                  />
                )}

                <span className="relative z-10">
                  {link.label}
                </span>
              </a>
            );
          })}
        </nav>

        {/* Desktop controls */}
        <div className="hidden shrink-0 items-center gap-3 lg:flex">

          {/* Light / Dark theme selector */}
          <ThemeToggle />

          {/* Start free assessment */}
          <a
            href="#/login"
            className="theme-accent-btn group inline-flex shrink-0
              items-center justify-center gap-1.5 whitespace-nowrap
              rounded-full px-4 py-3 text-[12px] font-bold
              transition-all duration-300"
          >
            Start free assessment

            <ArrowRight
              className="h-4 w-4 transition-transform
                group-hover:translate-x-1"
            />
          </a>
        </div>

        {/* Tablet and mobile menu button */}
        <button
          type="button"
          className="grid h-11 w-11 shrink-0 place-items-center
            rounded-full bg-white/80 text-navy-900
            dark:bg-navy-900/80 dark:text-white
            shadow-sm backdrop-blur-xl
            transition-colors hover:bg-white dark:hover:bg-navy-800 lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Tablet and mobile navigation */}
      <AnimatePresence>
        {open && (
          <>
            {/* Background overlay */}
            <motion.div
              className="fixed inset-0 z-40 bg-black/40
                backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />

            {/* Navigation panel */}
            <motion.div
              id="mobile-navigation"
              className="absolute inset-x-4 top-[76px] z-50
                max-h-[calc(100dvh-100px)] overflow-y-auto
                rounded-2xl border border-white/60
                bg-white/90 dark:border-white/10 dark:bg-navy-900/95 px-5 pb-6 pt-3
                shadow-xl backdrop-blur-2xl lg:hidden"
              initial={{ opacity: 0, y: -14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{
                duration: 0.25,
                ease: "easeOut",
              }}
            >
              {/* Navigation links */}
              <nav
                className="flex flex-col"
                aria-label="Mobile navigation"
              >
                {LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => {
                      setActive(link.href);
                      setOpen(false);
                    }}
                    className="flex items-center justify-between
                      border-b border-stone-soft py-4 text-sm
                      font-medium text-theme-title dark:text-white transition-colors
                      hover:text-[var(--tw-accent-text)]"
                  >
                    <span>{link.label}</span>
                  </a>
                ))}
              </nav>

              {/* Mobile / tablet theme selector */}
              <div className="mt-5 flex items-center justify-between">
                <span className="text-sm font-medium text-theme-title dark:text-white">
                  Appearance
                </span>

                <ThemeToggle />
              </div>

              {/* Mobile / tablet CTA */}
              <a
                href="#/login"
                onClick={() => setOpen(false)}
                className="theme-accent-btn mt-5 flex items-center
                  justify-center gap-2 rounded-full px-4 py-3.5
                  text-sm font-bold"
              >
                Start free assessment

                <ArrowRight className="h-4 w-4" />
              </a>

              <p className="mt-3 text-center text-[11px] text-theme-muted">
                No credit card required · 14-day free trial
              </p>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
