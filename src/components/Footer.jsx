import React from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="relative bg-linear-to-br from-[#00111f] via-[#002a45] to-[#003a60] text-gray-300 py-10 px-6 text-center border-t border-cyan-500/20 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(0,180,255,0.1),transparent_70%)]"></div>

      <motion.h3
        className="text-xl font-semibold text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-blue-400 mb-6 relative z-10"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Let’s Connect
      </motion.h3>

      {/* Social Icons */}
      <motion.div
        className="flex justify-center gap-6 text-2xl relative z-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <a
          href="https://github.com/yourgithub"
          target="_blank"
          rel="noopener noreferrer"
          className="text-cyan-400 hover:text-blue-400 transition-transform transform hover:scale-110"
        >
          <FaGithub />
        </a>

        <a
          href="https://linkedin.com/in/yourlinkedin"
          target="_blank"
          rel="noopener noreferrer"
          className="text-cyan-400 hover:text-blue-400 transition-transform transform hover:scale-110"
        >
          <FaLinkedin />
        </a>

        <a
          href="mailto:your@email.com"
          className="text-cyan-400 hover:text-blue-400 transition-transform transform hover:scale-110"
        >
          <FaEnvelope />
        </a>
      </motion.div>

      {/* Divider Line */}
      <div className="mt-8 border-t border-cyan-500/20 w-3/4 mx-auto opacity-50"></div>

      {/* Copyright */}
      <motion.p
        className="text-sm mt-4 text-gray-400 relative z-10"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        © {new Date().getFullYear()} Aditya Jangir — All Rights Reserved.
      </motion.p>
    </footer>
  );
};

export default Footer;
