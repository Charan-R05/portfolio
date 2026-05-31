"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./sections/About";
import Expertise from "./sections/Expertise";
import Architecture from "./sections/Architecture";
import Projects from "./sections/Projects";
import Experience from "./sections/Experience";
import Certifications from "./sections/Certifications";
import Contact from "./sections/Contact";

type Section = "hero" | "about" | "expertise" | "projects" | "experience" | "certifications" | "contact";

export default function Home() {
  const [activeSection, setActiveSection] = useState<Section>("hero");

  const sectionVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -20 },
  };

  return (
    <main className="min-h-screen bg-slate-950 text-white overflow-hidden">
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />

      <AnimatePresence mode="wait">
        {activeSection === "hero" && (
          <motion.div
            key="hero"
            variants={sectionVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.5 }}
          >
            <Hero setActiveSection={setActiveSection} />
          </motion.div>
        )}

        {activeSection === "about" && (
          <motion.div
            key="about"
            variants={sectionVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.5 }}
          >
            <About />
          </motion.div>
        )}

        {activeSection === "expertise" && (
          <motion.div
            key="expertise"
            variants={sectionVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.5 }}
          >
            <Expertise />
          </motion.div>
        )}

        {activeSection === "projects" && (
          <motion.div
            key="projects"
            variants={sectionVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.5 }}
          >
            <Projects />
          </motion.div>
        )}

        {activeSection === "experience" && (
          <motion.div
            key="experience"
            variants={sectionVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.5 }}
          >
            <Experience />
          </motion.div>
        )}

        {activeSection === "certifications" && (
          <motion.div
            key="certifications"
            variants={sectionVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.5 }}
          >
            <Certifications />
          </motion.div>
        )}

        {activeSection === "contact" && (
          <motion.div
            key="contact"
            variants={sectionVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            transition={{ duration: 0.5 }}
          >
            <Contact />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}