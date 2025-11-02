import React from "react";
import { motion } from "framer-motion";

const experiences = [
  {
    role: "Full Stack Developer",
    company: "Samyak IT Solutions Pvt. Ltd.",
    duration: "Jun 2023 – Present (1.5 Years, Running)",
    description:
      "Currently working as a Full Stack Developer specializing in React, Node.js, and MongoDB. Building scalable web apps, AI-integrated tools, and performance-driven dashboards. Collaborating with design and backend teams to deliver seamless digital solutions.",
  },
  {
    role: "Frontend Developer",
    company: "NextGen WebWorks",
    duration: "Sep 2022 – Apr 2023 (8 Months)",
    description:
      "Developed modern, responsive web interfaces using React and Tailwind CSS. Implemented smooth animations with Framer Motion and optimized site performance for faster load times across devices.",
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="bg-linear-to-br from-[#00111f] via-[#002a45] to-[#003a60] text-white py-20 px-6 md:px-16"
    >
      <motion.h2
        className="text-4xl font-bold text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-blue-400 text-center mb-12"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Experience
      </motion.h2>

      <div className="max-w-5xl mx-auto space-y-8">
        {experiences.map((exp, index) => (
          <motion.div
            key={index}
            className="bg-[#001a2e] rounded-2xl p-6 border border-transparent hover:border-cyan-500/40 transition-all duration-300 hover:shadow-[0_0_20px_#00e5ff30] shadow-md"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
          >
            <h3 className="text-2xl font-semibold text-cyan-300">
              {exp.role}
            </h3>
            <p className="text-gray-400 text-sm mb-2">
              {exp.company} • {exp.duration}
            </p>
            <p className="text-gray-300 leading-relaxed">{exp.description}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
