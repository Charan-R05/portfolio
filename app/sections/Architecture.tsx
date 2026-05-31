"use client";

import { motion } from "framer-motion";

export default function Architecture() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
  };

  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-7xl mx-auto px-6 py-24"
    >
      <motion.h2 variants={itemVariants} className="text-4xl font-bold mb-12">
        MES Architecture
      </motion.h2>

      <div className="grid md:grid-cols-3 gap-8 text-center">
        {/* ERP Layer */}
        <motion.div
          variants={itemVariants}
          whileHover={{ scale: 1.05, borderColor: "rgb(34, 211, 238)" }}
          className="rounded-3xl border border-slate-800 bg-slate-900 p-8 transition cursor-pointer"
        >
          <motion.h3
            initial={{ y: -10 }}
            whileHover={{ y: 0 }}
            className="text-xl font-semibold text-cyan-400"
          >
            ERP Layer
          </motion.h3>

          <p className="mt-4 text-slate-400">
            SAP ERP
            <br />
            Production Orders
            <br />
            Material Master
          </p>
        </motion.div>

        {/* MES Layer - Center */}
        <motion.div
          variants={itemVariants}
          whileHover={{ scale: 1.08, boxShadow: "0 0 30px rgba(34, 211, 238, 0.3)" }}
          className="rounded-3xl border border-cyan-500/30 bg-slate-900 p-8 transition cursor-pointer relative"
        >
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute top-0 right-0 w-20 h-20 bg-cyan-500/10 rounded-full blur-xl"
          />

          <motion.h3
            initial={{ y: -10 }}
            whileHover={{ y: 0 }}
            className="text-xl font-semibold text-cyan-400 relative z-10"
          >
            MES Layer
          </motion.h3>

          <p className="mt-4 text-slate-400 relative z-10">
            Critical Manufacturing
            <br />
            TrakSYS
            <br />
            Workflow Automation
          </p>
        </motion.div>

        {/* Shop Floor */}
        <motion.div
          variants={itemVariants}
          whileHover={{ scale: 1.05, borderColor: "rgb(34, 211, 238)" }}
          className="rounded-3xl border border-slate-800 bg-slate-900 p-8 transition cursor-pointer"
        >
          <motion.h3
            initial={{ y: -10 }}
            whileHover={{ y: 0 }}
            className="text-xl font-semibold text-cyan-400"
          >
            Shop Floor
          </motion.h3>

          <p className="mt-4 text-slate-400">
            Inventory
            <br />
            Quality
            <br />
            Production Execution
          </p>
        </motion.div>
      </div>
    </motion.section>
  );
}