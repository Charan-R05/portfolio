"use client";

import { motion } from "framer-motion";

export default function Experience() {
  const experiences = [
    {
      company: "Accenture",
      role: "Full Stack MES Developer",
      period: "2024 - Present",
      details: [
        "Delivered end-to-end MES features across batch and discrete manufacturing lines using TrakSYS, C#.NET, and ASP.NET - improving operational efficiency by 30–40% through targeted automation of manual production workflows.",
        "Engineered ERP/PLM-to-shop-floor integrations aligned to ISA-95 / ISA-88 standards using REST Web APIs - reducing cross-system data latency and enabling real-time production visibility.",
        "Optimized SQL Server queries and backend data pipelines handling high-volume production data - achieving 20–30% improvement in processing speed and eliminating 40–50% of manual data entry effort.",
        "Built internal API validation frameworks that improved testing efficiency by 30%+, accelerating release cycles in Azure DevOps CI/CD pipelines.",
        "Supported real-time production environments under live conditions - coordinating with shop-floor teams to resolve integration failures with minimal downtime impact."
      ],
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5 } },
  };

  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-7xl mx-auto px-6 py-24"
    >
      <motion.h2 variants={itemVariants} className="text-4xl font-bold mb-12">
        Experience Timeline
      </motion.h2>

      <div className="space-y-8">
        {experiences.map((exp) => (
          <motion.div
            key={exp.company}
            variants={itemVariants}
            whileHover={{
              borderColor: "rgb(34, 211, 238)",
              boxShadow: "0 0 20px rgba(34, 211, 238, 0.1)",
            }}
            className="rounded-3xl border border-slate-800 bg-slate-900 p-8 transition cursor-pointer"
          >
            <div className="flex flex-col md:flex-row md:justify-between">
              <div>
                <motion.h3
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-2xl font-semibold"
                >
                  {exp.role}
                </motion.h3>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-cyan-400 mt-1"
                >
                  {exp.company}
                </motion.p>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-slate-400 mt-2 md:mt-0"
              >
                {exp.period}
              </motion.div>
            </div>

            <ul className="mt-4 space-y-3 text-slate-400 leading-7">
              {Array.isArray(exp.details) ? (
                exp.details.map((detail, idx) => (
                  <li key={idx} className="flex gap-3">
                    <span className="text-cyan-400 flex-shrink-0">→</span>
                    <span>{detail}</span>
                  </li>
                ))
              ) : (
                <li>{exp.details}</li>
              )}
            </ul>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}