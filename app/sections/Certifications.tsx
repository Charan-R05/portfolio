"use client";

import { motion } from "framer-motion";

export default function Certifications() {
  const certs = [
    "TrakSYS Certified Engineer",
    "Microsoft Certified: Azure Developer Associate",
    "Microsoft Certified: Azure Fundamentals",
    "AWS Certified CloudOps Engineer - Associate",
    "Google Cloud Certified Cloud Digital Leader",
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8, rotateY: 90 },
    visible: { opacity: 1, scale: 1, rotateY: 0, transition: { duration: 0.5 } },
  };

  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-7xl mx-auto px-6 py-24"
    >
      <motion.h2 variants={itemVariants} className="text-4xl font-bold mb-12">
        Certifications
      </motion.h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {certs.map((cert) => (
          <motion.div
            key={cert}
            variants={itemVariants}
            whileHover={{
              scale: 1.08,
              boxShadow: "0 20px 40px rgba(34, 211, 238, 0.2)",
              borderColor: "rgb(34, 211, 238)",
            }}
            className="rounded-3xl border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-800 p-8 text-center cursor-pointer transition group"
          >
            <motion.div
              initial={{ rotate: 0 }}
              whileHover={{ rotate: 360 }}
              transition={{ duration: 0.6 }}
              className="w-12 h-12 bg-cyan-500/20 rounded-full mx-auto mb-4 flex items-center justify-center"
            >
              <div className="w-8 h-8 border-2 border-cyan-400 rounded-full" />
            </motion.div>

            <h3 className="font-semibold group-hover:text-cyan-400 transition">
              {cert}
            </h3>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}