"use client";

import { motion } from "framer-motion";

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-7xl mx-auto px-6 py-24"
    >
      <motion.h2 variants={itemVariants} className="text-4xl font-bold mb-10">
        About Me
      </motion.h2>

      <motion.div
        variants={itemVariants}
        whileHover={{ borderColor: "rgb(34, 211, 238)" }}
        className="rounded-3xl border border-slate-800 bg-slate-900/50 p-8 transition-colors"
      >
        <div className="text-lg text-slate-300 leading-8 space-y-4">
          <p>
            <strong className="text-cyan-400">What I do:</strong> As a Full Stack MES Developer, I design and deliver 
            end-to-end manufacturing execution systems aligned to ISA-95 / ISA-88 standards. 
            I specialize in connecting shop-floor operations with enterprise systems through 
            robust API integrations, data pipelines, and real-time production visibility solutions.
          </p>

          <p>
            <strong className="text-cyan-400">Tech Stack:</strong> TrakSYS, C#.NET, ASP.NET, .NET Core, MS SQL Server, 
            REST Web APIs, Azure DevOps, and advanced data optimization techniques.
          </p>

          <p>
            <strong className="text-cyan-400">Key Focus Areas:</strong>
          </p>
          <ul className="ml-6 space-y-2 text-slate-400">
            <li>→ Develop MES functionalities and shop-floor integrations aligned to ISA standards</li>
            <li>→ Optimize SQL performance and backend pipelines achieving 20–30% faster data processing</li>
            <li>→ Automate high-volume data workflows eliminating 40–50% of manual effort</li>
            <li>→ Integrate ERP/PLM systems with production-layer MES using REST Web APIs</li>
            <li>→ Deploy and manage solutions through Azure DevOps in live production environments</li>
          </ul>
        </div>
      </motion.div>
    </motion.section>
  );
}