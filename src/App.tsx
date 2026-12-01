
import { motion, useScroll, useSpring } from "framer-motion";
import { ThemeProvider } from "./context/ThemeContext";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import LogoMarquee from "./components/LogoMarquee";
import Problem from "./components/Problem";
import Solution from "./components/Solution";
import Capabilities from "./components/Capabilities";
import Differentiators from "./components/Differentiators";
import HowItWorks from "./components/HowItWorks";
import Showcase from "./components/Showcase";
import Trust from "./components/Trust";
import Testimonials from "./components/Testimonials";
import Pricing from "./components/Pricing";
import FAQ from "./components/FAQ";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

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
        <LogoMarquee />
        <Problem />
        <Solution />
        <Capabilities />
        <Differentiators />
        <HowItWorks />
        <Showcase />
        <Trust />
        <Testimonials />
        <Pricing />
        <FAQ />
        <CTA />
      </main>

      <Footer />

    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <MainContent />
    </ThemeProvider>
  );
}
