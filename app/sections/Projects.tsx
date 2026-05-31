"use client";

import { motion } from "framer-motion";

export default function Projects() {
  const projects = [
    {
      title: "Inventory Assignment Automation",
      description:
        "Implemented inventory assignment workflows in MES to improve material traceability and operator efficiency.",
    },
    {
      title: "Move Inventory Functionality",
      description:
        "Designed inventory transfer workflows between production locations while maintaining genealogy and traceability.",
    },
    {
      title: "SAP Order Integration",
      description:
        "Worked on ERP-MES integration for production order synchronization and execution visibility.",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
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
      <motion.h2 variants={itemVariants} className="text-4xl font-bold mb-12">
        Project Case Studies
      </motion.h2>

      <div className="grid md:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            variants={itemVariants}
            whileHover={{
              scale: 1.05,
              boxShadow: "0 20px 40px rgba(34, 211, 238, 0.1)",
              borderColor: "rgb(34, 211, 238)",
            }}
            className="rounded-3xl border border-slate-800 bg-slate-900 p-8 cursor-pointer transition group"
          >
            <motion.div
              initial={{ width: 0 }}
              whileHover={{ width: 40 }}
              className="h-1 bg-cyan-500 mb-4 rounded-full"
            />

            <h3 className="text-xl font-semibold mb-4 group-hover:text-cyan-400 transition">
              {project.title}
            </h3>

            <p className="text-slate-400">
              {project.description}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}