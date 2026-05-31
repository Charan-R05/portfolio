"use client";

import { motion } from "framer-motion";

export default function Expertise() {
  const expertise = [
    "TrakSYS",
    "C# .NET",
    "ASP.NET",
    ".NET Core",
    "MS SQL Server",
    "REST Web APIs",
    "ERP/PLM Integration",
    "ISA-95 / ISA-88",
    "Production Execution",
    "Inventory Management",
    "Data Optimization",
    "Azure DevOps",
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.4 } },
  };

  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-7xl mx-auto px-6 py-24"
    >
      <motion.h2 variants={itemVariants} className="text-4xl font-bold mb-12">
        MES Expertise
      </motion.h2>

      <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
        {expertise.map((item) => (
          <motion.div
            key={item}
            variants={itemVariants}
            whileHover={{
              scale: 1.05,
              boxShadow: "0 0 20px rgba(34, 211, 238, 0.2)",
              borderColor: "rgb(34, 211, 238)",
            }}
            className="rounded-2xl border border-slate-800 bg-slate-900 p-6 transition cursor-pointer"
          >
            <h3 className="font-medium">{item}</h3>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}