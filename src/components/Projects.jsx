import React from "react";
import { motion } from "framer-motion";

const projects = [
  {
    id: 1,
    title: "AI Resume Builder",
    description: "Build smart, ATS-friendly resumes using AI.",
    img: 'src/assets/chatbot.webp',
    link: "https://your-ai-resume-demo.com",
  },
  {
    id: 2,
    title: "Portfolio Website",
    description: "Personal portfolio built with React & Framer Motion.",
    img: 'src/assets/cloud.webp',
    link: "https://your-portfolio.com",
  },
  {
    id: 3,
    title: "E-Commerce Dashboard",
    description: "Modern admin dashboard with analytics & charts.",
    img: 'src/assets/ecom.webp',
    link: "https://your-dashboard-demo.com",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="relative bg-[#00111f] py-20 text-white">
      <motion.h2
        className="text-center text-3xl font-semibold text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-blue-400 mb-10"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        Featured Projects
      </motion.h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 px-8 max-w-6xl mx-auto">
        {projects.map((proj) => (
          <motion.div
            key={proj.id}
            className="relative group rounded-2xl overflow-hidden shadow-lg border border-cyan-500/10 bg-linear-to-br from-[#002a45] to-[#003a60]"
            whileHover={{ scale: 1.03 }}
            transition={{ duration: 0.3 }}
          >
            {/* Project Image */}
            <img
              src={proj.img}
              alt={proj.title}
              className="w-full h-60 object-cover opacity-80 group-hover:opacity-50 transition-all duration-300"
            />

            {/* Overlay on hover */}
            <div className="absolute inset-0 bg-black/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500">
              <a
                href={proj.link}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-linear-to-r from-cyan-400 to-blue-400 text-white px-5 py-2 rounded-full font-medium hover:shadow-[0_0_20px_#00e5ff] transition-all"
              >
                View Project
              </a>
            </div>

            {/* Title */}
            <div className="p-5">
              <h3 className="text-lg font-semibold text-cyan-300">
                {proj.title}
              </h3>
              <p className="text-sm text-gray-400 mt-2">{proj.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
