import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import chatbotImg from "../assets/chatbot.webp"; // ✅ imported image

const Hero = () => {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const phrases = ["Full Stack Developer", "MERN Stack Developer"];

  useEffect(() => {
    let current = phrases[index];
    let i = 0;
    setText("");

    const type = setInterval(() => {
      setText(current.slice(0, i + 1));
      i++;
      if (i === current.length) {
        clearInterval(type);
        setTimeout(() => setIndex((prev) => (prev + 1) % phrases.length), 1500);
      }
    }, 90);

    return () => clearInterval(type);
  }, [index]);

  return (
    <section
      id="home"
      className="min-h-screen flex flex-col-reverse md:flex-row items-center justify-center md:gap-16 px-5 sm:px-8 md:px-20 
      bg-linear-to-br from-[#00111f] via-[#002a45] to-[#003a60] text-white relative overflow-hidden pt-10 md:pt-0"
    >
      {/* Glow Background */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_left,rgba(0,200,255,0.15),transparent_60%)] pointer-events-none"></div>

      {/* Left Section */}
      <motion.div
        className="flex-1 z-10 text-center md:text-left"
        initial={{ opacity: 0, x: -60 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="text-cyan-400 text-xs sm:text-sm mb-2 tracking-widest">
          &lt;Aditya/Jangir&gt;
        </h2>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-3 leading-tight">
          Hi, I am{" "}
          <span className="text-cyan-400 block md:inline">Aditya Jangir</span>
        </h1>

        <h3 className="text-base sm:text-lg md:text-2xl mb-4 font-medium h-8 sm:h-10">
          <span className="text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-blue-400 border-r-2 border-cyan-400 pr-1 animate-pulse">
            I am a {text}
          </span>
        </h3>

        <p className="text-gray-300 max-w-md mx-auto md:mx-0 mb-6 text-sm sm:text-base leading-relaxed">
          A passionate full-stack developer with over 2 years of experience
          building scalable, modern web and mobile applications using React,
          Node.js, MongoDB, and Flutter. Focused on creating fast, responsive,
          and efficient digital solutions.
        </p>

        <motion.a
          href="/Aditya_Jangir_CV.pdf"
          download
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="inline-block bg-linear-to-r from-cyan-500 to-blue-600 px-6 sm:px-8 py-2.5 sm:py-3 rounded-full font-semibold text-white shadow-lg shadow-cyan-500/40 hover:shadow-blue-600/40 transition-all duration-300"
        >
          Download CV
        </motion.a>
      </motion.div>

      {/* Right Section */}
      <motion.div
        className="flex-1 flex justify-center z-10 relative mt-6 md:mt-0"
        initial={{ opacity: 0, x: 60 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Glowing rotating background */}
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="absolute w-44 h-44 sm:w-56 sm:h-56 md:w-72 md:h-72 rounded-full bg-linear-to-tr from-cyan-400 via-blue-500 to-purple-600 blur-3xl opacity-40"
        ></motion.div>

        {/* Profile image */}
        <div className="relative w-40 h-40 sm:w-52 sm:h-52 md:w-72 md:h-72 rounded-full p-[3px] bg-linear-to-tr from-cyan-500 to-blue-600 shadow-[0_0_30px_rgba(56,189,248,0.4)] animate-pulse">
          <img
            src={chatbotImg} // ✅ Imported image used here
            alt="Aditya Jangir"
            className="rounded-full w-full h-full object-cover border-4 border-[#00111f]"
          />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
