"use client";

import { motion } from "framer-motion";

type Section = "hero" | "about" | "expertise" | "projects" | "experience" | "certifications" | "contact";

interface NavbarProps {
  activeSection: Section;
  setActiveSection: (section: Section) => void;
}

export default function Navbar({ activeSection, setActiveSection }: NavbarProps) {
  const navItems: { label: string; id: Section }[] = [
    { label: "About", id: "about" },
    { label: "Expertise", id: "expertise" },
    { label: "Projects", id: "projects" },
    { label: "Experience", id: "experience" },
    { label: "Certifications", id: "certifications" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <nav className="fixed top-0 w-full border-b border-slate-800 bg-slate-950/80 backdrop-blur-lg z-50">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <motion.button
          onClick={() => setActiveSection("hero")}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="font-bold text-xl cursor-pointer"
        >
          R<span className="text-cyan-400">.</span>Charan
        </motion.button>

        <div className="hidden md:flex gap-8 text-slate-300">
          {navItems.map((item) => (
            <motion.button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="relative cursor-pointer transition"
            >
              {item.label}
              {activeSection === item.id && (
                <motion.div
                  layoutId="activeNav"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-cyan-400"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </motion.button>
          ))}
        </div>
      </div>
    </nav>
  );
}