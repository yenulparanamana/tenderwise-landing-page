
import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ThemeProvider } from "./context/ThemeContext";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Problem from "./components/Problem";
import Solution from "./components/Solution";
import Capabilities from "./components/Capabilities";
import Differentiators from "./components/Differentiators";
import HowItWorks from "./components/HowItWorks";
import Showcase from "./components/Showcase";
import Trust from "./components/Trust";
import FAQ from "./components/FAQ";
import Team from "./components/Team";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import AuthPage from "./components/auth/AuthPage";
import Dashboard from "./components/auth/Dashboard";
import { getCurrentUser } from "./utils/demoAuth";

function MainContent() {
  const { scrollYProgress } = useScroll();

  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <div className="min-h-screen bg-paper font-sans text-theme-title antialiased transition-colors duration-300">

      {/* Dynamic theme reading-progress bar */}
      <motion.div
        className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2.5px] origin-left"
        style={{
          scaleX,
          background:
            "linear-gradient(to right, var(--tw-accent-dark), var(--tw-accent-primary), var(--tw-accent-light))",
        }}
        aria-hidden="true"
      />

      <Navbar />

      <main>
        <Hero />
        <Problem />
        <Solution />
        <Capabilities />
        <Differentiators />
        <HowItWorks />
        <Showcase />
        <Trust />
        <Team />
        <FAQ />
        <CTA />
      </main>

      <Footer />

    </div>
  );
}

// Simple hash-based routing: #/login, #/signup and #/dashboard.
// Any other hash (e.g. #top, #faq) shows the landing page.
function useHashRoute() {
  const [hash, setHash] = useState(() => window.location.hash);

  useEffect(() => {
    const onHashChange = () => setHash(window.location.hash);
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  return hash;
}

function Router() {
  const hash = useHashRoute();
  const user = getCurrentUser();

  let route: "landing" | "login" | "signup" | "dashboard" = "landing";
  if (hash === "#/login") route = user ? "dashboard" : "login";
  else if (hash === "#/signup") route = user ? "dashboard" : "signup";
  else if (hash === "#/dashboard") route = user ? "dashboard" : "login";

  // Start each app page at the top
  useEffect(() => {
    if (route !== "landing") window.scrollTo(0, 0);
  }, [route]);

  if (route === "dashboard" && user) return <Dashboard user={user} />;
  if (route === "login" || route === "signup") return <AuthPage mode={route} />;
  return <MainContent />;
}

export default function App() {
  return (
    <ThemeProvider>
      <Router />
    </ThemeProvider>
  );
}
