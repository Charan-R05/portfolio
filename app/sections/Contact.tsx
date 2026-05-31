"use client";

import { motion } from "framer-motion";
import { Mail, Phone, FileText, Share2 } from "lucide-react";

export default function Contact() {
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

  const contacts = [
    {
      icon: Mail,
      label: "Email",
      value: "r.charan0511@gmail.com",
      href: "mailto:r.charan0511@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 9347193440",
      href: "tel:+919347193440",
    },
    {
      icon: FileText,
      label: "LinkedIn",
      value: "https://www.linkedin.com/in/r-charan-691274247/",
      href: "https://www.linkedin.com/in/r-charan-691274247/",
    },
    {
      icon: Share2,
      label: "GitHub",
      value: "github.com/rcharan",
      href: "https://github.com",
    },
  ];

  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="max-w-7xl mx-auto px-6 py-24"
    >
      <motion.h2 variants={itemVariants} className="text-4xl font-bold mb-12">
        Get In Touch
      </motion.h2>

      <div className="grid lg:grid-cols-2 gap-12">
        {/* Left Side - Contact Info */}
        <motion.div variants={itemVariants} className="space-y-6">
          <p className="text-lg text-slate-300 leading-8">
            I'm always interested in hearing about new projects and opportunities.
            Feel free to reach out if you'd like to collaborate or just say hello!
          </p>

          <div className="space-y-4">
            {contacts.map((contact) => {
              const Icon = contact.icon;
              return (
                <motion.a
                  key={contact.label}
                  href={contact.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ x: 10 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-4 p-4 rounded-2xl border border-slate-800 bg-slate-900 hover:border-cyan-500 transition group"
                >
                  <div className="p-3 rounded-lg bg-cyan-500/10 group-hover:bg-cyan-500/20 transition">
                    <Icon className="w-6 h-6 text-cyan-400" />
                  </div>

                  <div>
                    <p className="text-sm text-slate-400">{contact.label}</p>
                    <p className="font-medium text-white group-hover:text-cyan-400 transition">
                      {contact.value}
                    </p>
                  </div>
                </motion.a>
              );
            })}
          </div>
        </motion.div>

        {/* Right Side - Contact Form */}
        <motion.div variants={itemVariants}>
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">Name</label>
              <motion.input
                whileFocus={{ scale: 1.02 }}
                type="text"
                placeholder="Your name"
                className="w-full px-4 py-3 rounded-lg border border-slate-800 bg-slate-900 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <motion.input
                whileFocus={{ scale: 1.02 }}
                type="email"
                placeholder="your@email.com"
                className="w-full px-4 py-3 rounded-lg border border-slate-800 bg-slate-900 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Message</label>
              <motion.textarea
                whileFocus={{ scale: 1.02 }}
                placeholder="Your message..."
                rows={4}
                className="w-full px-4 py-3 rounded-lg border border-slate-800 bg-slate-900 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition resize-none"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(34, 211, 238, 0.3)" }}
              whileTap={{ scale: 0.95 }}
              type="submit"
              className="w-full py-3 rounded-lg bg-cyan-500 font-medium text-slate-950 hover:bg-cyan-400 transition"
            >
              Send Message
            </motion.button>
          </form>
        </motion.div>
      </div>

      {/* Bottom CTA */}
      <motion.div
        variants={itemVariants}
        className="mt-20 rounded-3xl border border-slate-800 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 p-8 text-center"
      >
        <h3 className="text-2xl font-bold mb-4">Open to Opportunities</h3>
        <p className="text-slate-400 mb-6">
          Currently available for MES Consultant positions and interesting projects.
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-block px-8 py-3 rounded-lg bg-cyan-500 font-medium text-slate-950 hover:bg-cyan-400 transition"
        >
          Let's Work Together
        </motion.button>
      </motion.div>
    </motion.section>
  );
}
