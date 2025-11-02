import React from "react";
import { motion } from "framer-motion";

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative bg-linear-to-br from-[#00111f] via-[#002a45] to-[#003a60] text-white py-20 px-6 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_bottom_right,rgba(0,180,255,0.1),transparent_70%)]"></div>

      <motion.h2
        className="text-4xl font-bold text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-blue-400 text-center mb-12"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Get In Touch
      </motion.h2>

      <motion.form
        action="https://formsubmit.co/your@email.com"
        method="POST"
        className="relative z-10 max-w-xl mx-auto backdrop-blur-lg bg-white/5 border border-cyan-500/20 p-8 rounded-2xl shadow-[0_0_40px_rgba(0,200,255,0.1)] flex flex-col gap-5"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.input
          type="text"
          name="name"
          placeholder="Your Name"
          required
          className="p-3 rounded-lg bg-[#001a2e] border border-cyan-500/20 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 transition"
          whileFocus={{ scale: 1.02 }}
        />

        <motion.input
          type="email"
          name="email"
          placeholder="Your Email"
          required
          className="p-3 rounded-lg bg-[#001a2e] border border-cyan-500/20 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 transition"
          whileFocus={{ scale: 1.02 }}
        />

        <motion.textarea
          name="message"
          placeholder="Your Message..."
          rows="5"
          required
          className="p-3 rounded-lg bg-[#001a2e] border border-cyan-500/20 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 transition resize-none"
          whileFocus={{ scale: 1.02 }}
        ></motion.textarea>

        <motion.button
          type="submit"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-3 bg-linear-to-r from-cyan-500 to-blue-600 py-3 rounded-lg font-semibold text-white shadow-lg shadow-cyan-500/30 hover:shadow-blue-600/40 transition-all duration-300"
        >
          Send Message 🚀
        </motion.button>
      </motion.form>

      {/* Bottom Decorative Wave */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden rotate-180 opacity-70">
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="w-full h-20 fill-[#00111f]"
        >
          <path d="M321.39,56.44C190.48,68.28,86.79,99.2,0,120V0H1200V27.35c-113.58,22.92-263.44,40.52-415.47,33.09C624.66,53.64,463.17,44.6,321.39,56.44Z"></path>
        </svg>
      </div>
    </section>
  );
};

export default Contact;
