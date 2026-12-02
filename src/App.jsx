import React, { useState, useEffect } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";
import styles from "./App.module.css";
import { Navbar } from "./components/navbar/Navbar";
import { Hero } from "./components/Hero/Hero";
import { About } from "./components/About/About";
import { TechStack } from "./components/Techstack/Techstack";
import { Timeline } from "./components/Timeline/Timeline";
import { Projects } from "./components/Projects/Projects";
import { Research } from "./components/Research/Research";
import { Certification } from "./components/Certification/Certification";
import { Achievements } from "./components/Achievements/Achievements";
import { Contact } from "./components/Contact/Contact";
import { BackgroundMesh } from "./components/Background/BackgroundMesh";
import { CursorGlow } from "./components/Effects/CursorGlow";

function App() {
  const [loading, setLoading] = useState(true);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1500);

    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 600);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence mode="wait">
      {loading ? (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className={styles.loaderContainer}
        >
          <div className={styles.loaderContent}>
            <h1 className={styles.loaderLogo}>ADITI SHARMA</h1>
            <p className={styles.loaderSubtitle}>Software Engineer & AI Researcher</p>
            <div className={styles.spinnerWrapper}>
              <motion.div
                className={styles.spinner}
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
              />
            </div>
          </div>
        </motion.div>
      ) : (
        <motion.div
          key="content"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className={styles.App}
        >
          {/* Global Visual Effects */}
          <BackgroundMesh />
          <CursorGlow />

          {/* Top Progress bar */}
          <motion.div className={styles.progressBar} style={{ scaleX }} />

          {/* Structural Layout */}
          <Navbar />
          <main>
            <Hero />
            <About />
            <TechStack />
            <Timeline />
            <Projects />
            <Research />
            <Certification />
            <Achievements />
            <Contact />
          </main>

          {/* Floating Action Elements */}
          <AnimatePresence>
            {showBackToTop && (
              <motion.button
                key="backToTop"
                className={styles.backToTop}
                onClick={scrollToTop}
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 20 }}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.3 }}
                aria-label="Scroll back to top"
              >
                <ArrowUp size={20} />
              </motion.button>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default App;
