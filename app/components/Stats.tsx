"use client";

import { motion } from "framer-motion";

export default function Stats() {
  const stats = [
    { value: "20-30%", label: "Processing Speed Improvement" },
    { value: "40-50%", label: "Manual Effort Reduced" },
    { value: "30%+", label: "Testing Efficiency Gain" },
    { value: "ISA-95/88", label: "Standards Aligned" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20"
    >
      {stats.map((stat, index) => (
        <motion.div
          key={index}
          variants={itemVariants}
          whileHover={{ scale: 1.05 }}
          className="cursor-pointer"
        >
          <motion.h3
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3 + index * 0.1, type: "spring" }}
            className="text-3xl font-bold text-cyan-400"
          >
            {stat.value}
          </motion.h3>

          <p className="text-slate-400">{stat.label}</p>
        </motion.div>
      ))}
    </motion.div>
  );
}