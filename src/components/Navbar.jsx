import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const links = ["About", "Skills", "Projects", "Experience", "Contact"];

  return (
    <motion.nav
      className="fixed top-0 left-0 w-full bg-[#00111f]/70 backdrop-blur-lg border-b border-cyan-400/10 shadow-[0_2px_20px_rgba(0,200,255,0.15)] z-50"
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-6xl mx-auto flex justify-between items-center py-3 px-5 md:px-10">
        <h1 className="text-2xl font-bold bg-linear-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent tracking-wide">
          Aditya 
        </h1>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-8">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-gray-300 hover:text-cyan-400 duration-200"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <div
          className="md:hidden text-2xl text-cyan-400 cursor-pointer"
          onClick={() => setOpen(!open)}
        >
          {open ? <FaTimes /> : <FaBars />}
        </div>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex flex-col items-center gap-4 py-4 md:hidden bg-[#00111f]/95 border-t border-cyan-400/20"
        >
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setOpen(false)}
              className="text-gray-300 hover:text-cyan-400 duration-200"
            >
              {link}
            </a>
          ))}
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
