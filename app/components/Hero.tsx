"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Stats from "./Stats";

type Section = "hero" | "about" | "expertise" | "projects" | "experience" | "certifications" | "contact";

interface HeroProps {
  setActiveSection: (section: Section) => void;
}

export default function Hero({ setActiveSection }: HeroProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className="relative overflow-hidden">
      {/* Background Glow - Animated */}
      <motion.div
        animate={{ x: [0, 20, 0], y: [0, 20, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute top-20 left-20 h-72 w-72 rounded-full bg-cyan-500/20 blur-3xl"
      />
      <motion.div
        animate={{ x: [0, -20, 0], y: [0, -20, 0] }}
        transition={{ duration: 10, repeat: Infinity, delay: 1 }}
        className="absolute right-20 top-40 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl"
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto px-6 pt-32 pb-20"
      >
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* LEFT SIDE */}
          <div>
            <motion.span
              variants={itemVariants}
              className="inline-flex rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-400"
            >
              Available for MES Consultant Opportunities
            </motion.span>

            <motion.h1
              variants={itemVariants}
              className="mt-8 text-6xl md:text-8xl font-bold tracking-tight"
            >
              R <span className="text-cyan-400">Charan</span>
            </motion.h1>

            <motion.h2
              variants={itemVariants}
              className="mt-4 text-2xl md:text-3xl text-slate-300"
            >
              Full Stack MES Developer
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className="mt-8 max-w-2xl text-lg leading-8 text-slate-400"
            >
              I build the software that runs factory floors — MES solutions that connect 
              machines, operators, and enterprise systems in real time. Full Stack MES 
              Developer at Accenture, designing end-to-end manufacturing execution systems 
              using TrakSYS, C#.NET, ASP.NET, .NET Core, MS SQL Server, and Web APIs across 
              batch and discrete manufacturing environments.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="mt-10 flex flex-wrap gap-4"
            >
              <motion.button
                onClick={() => setActiveSection("projects")}
                whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(34, 211, 238, 0.3)" }}
                whileTap={{ scale: 0.95 }}
                className="rounded-xl bg-cyan-500 px-6 py-3 font-medium text-slate-950 hover:bg-cyan-400 transition"
              >
                View Projects
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="rounded-xl border border-slate-700 px-6 py-3 hover:bg-slate-900 transition"
              >
                Download Resume
              </motion.button>
            </motion.div>
          </div>

          {/* RIGHT SIDE */}
          <motion.div variants={itemVariants} className="flex justify-center">
            <motion.div
              className="relative"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 10 }}
            >
              <motion.div
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute inset-0 rounded-3xl bg-cyan-500/20 blur-2xl"
              />

              <div className="relative rounded-3xl border border-slate-800 bg-slate-900 p-6">
                <Image
                  src="/images/photo.jpg"
                  alt="R Charan"
                  width={350}
                  height={350}
                  className="rounded-2xl object-cover"
                />

                <div className="mt-6">
                  <h3 className="text-xl font-semibold">
                    MES Consultant
                  </h3>

                  <p className="mt-2 text-slate-400">
                    Critical Manufacturing • TrakSYS
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {["Critical Manufacturing", "TrakSYS MES", "SAP Integration", ".NET Core", "MS SQL Server"].map((tech, i) => (
                    <motion.span
                      key={tech}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 + i * 0.1 }}
                      className="rounded-full bg-cyan-500/10 px-3 py-1 text-sm text-cyan-400"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        <Stats />
      </motion.div>
    </section>
  );
}