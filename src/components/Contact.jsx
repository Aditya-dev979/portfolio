import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "emailjs-com";

const Contact = () => {
  const form = useRef();
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // success ya error message ke liye

  const sendEmail = (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    emailjs
      .sendForm(
        "service_9bb7c5h",   // 🔹 Your EmailJS Service ID
        "template_1r1al1v",  // 🔹 Your Email Template ID
        form.current,
        "UBzhXWVKvoNxvJ77r"  // 🔹 Your Public Key
      )
      .then(
        (result) => {
          console.log("✅ Message sent!", result.text);
          setStatus({ type: "success", msg: "✅ Message sent successfully! You'll get a reply soon 🚀" });
          form.current.reset();
        },
        (error) => {
          console.error("❌ Error:", error.text);
          setStatus({ type: "error", msg: "❌ Failed to send message. Please try again later." });
        }
      )
      .finally(() => setLoading(false));
  };

  return (
    <section
      id="contact"
      className="relative bg-gradient-to-br from-[#00111f] via-[#002a45] to-[#003a60] text-white py-20 px-6 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_bottom_right,rgba(0,180,255,0.15),transparent_70%)]"></div>

      {/* Title */}
      <motion.h2
        className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 text-center mb-12"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Get In Touch
      </motion.h2>

      {/* Contact Form */}
      <motion.form
        ref={form}
        onSubmit={sendEmail}
        className="relative z-10 max-w-xl mx-auto backdrop-blur-lg bg-white/5 border border-cyan-500/20 p-8 rounded-2xl shadow-[0_0_40px_rgba(0,200,255,0.15)] flex flex-col gap-5"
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

        {/* Button */}
        <motion.button
          type="submit"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          disabled={loading}
          className={`mt-3 py-3 rounded-lg font-semibold text-white transition-all duration-300 shadow-lg ${
            loading
              ? "bg-gray-500 cursor-not-allowed"
              : "bg-gradient-to-r from-cyan-500 to-blue-600 hover:shadow-blue-600/40 shadow-cyan-500/30"
          }`}
        >
          {loading ? "Sending..." : "Send Message 🚀"}
        </motion.button>

        {/* Success/Error Message */}
        {status && (
          <motion.p
            key={status.msg}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`text-center mt-4 text-sm font-medium ${
              status.type === "success" ? "text-green-400" : "text-red-400"
            }`}
          >
            {status.msg}
          </motion.p>
        )}
      </motion.form>

      {/* Decorative Wave */}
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
