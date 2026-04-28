/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "motion/react";
import Navbar from "@/src/components/layout/Navbar";
import Footer from "@/src/components/layout/Footer";
import Hero from "@/src/components/sections/Hero";
import About from "@/src/components/sections/About";
import Experience from "@/src/components/sections/Experience";
import TechStack from "@/src/components/sections/TechStack";
import Projects from "@/src/components/sections/Projects";
import Contact from "@/src/components/sections/Contact";
import Testimonials from "@/src/components/sections/Testimonials";
import GithubStats from "@/src/components/sections/GithubStats";
import Achievements from "@/src/components/sections/Achievements";
import LoadingScreen from "@/src/components/layout/LoadingScreen";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-screen bg-black text-white selection:bg-accent selection:text-white">
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen key="loader" />}
      </AnimatePresence>

      {/* Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-accent z-[100] origin-left"
        style={{ scaleX }}
      />

      {/* Global Background Mesh */}
      <div className="fixed inset-0 bg-mesh pointer-events-none -z-1" />

      <Navbar />

      <main>
        <Hero />
        <About />
        <Achievements />
        <Experience />
        <TechStack />
        <Projects />
        <GithubStats />
        <Testimonials />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}


