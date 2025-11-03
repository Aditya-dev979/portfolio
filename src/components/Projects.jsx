import React from "react";
import { motion } from "framer-motion";

// ✅ All image imports
import resumeImg from "../assets/resume.webp";
import cloudImg from "../assets/cloud.webp";
import chatbotImg from "../assets/chatbot.webp";
import lmsImg from "../assets/lms.webp";
import ecomImg from "../assets/ecom.webp";

const projects = [
  {
    id: 1,
    title: "AI Resume Builder",
    description: "An advanced AI tool that builds professional, ATS-friendly resumes instantly.",
    img: resumeImg,
    link: "https://your-ai-resume-demo.com",
  },
  {
    id: 2,
    title: "Cloud Management System",
    description: "A responsive platform to manage and monitor cloud resources efficiently.",
    img: cloudImg,
    link: "https://your-cloud-demo.com",
  },
  {
    id: 3,
    title: "ChatBot Application",
    description: "Interactive AI-powered chatbot built with React and OpenAI API integration.",
    img: chatbotImg,
    link: "https://your-chatbot-demo.com",
  },
  {
    id: 4,
    title: "LMS Website",
    description: "A modern Learning Management System with course tracking, tests, and dashboards.",
    img: lmsImg,
    link: "https://your-lms-demo.com",
  },
  {
    id: 5,
    title: "E-Commerce Website",
    description: "Full-featured eCommerce website with cart, payments, and real-time analytics.",
    img: ecomImg,
    link: "https://your-ecommerce-demo.com",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="relative bg-[#00111f] py-20 text-white">
      <motion.h2
        className="text-center text-3xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 mb-10"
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
            className="relative group rounded-2xl overflow-hidden shadow-lg border border-cyan-500/10 bg-gradient-to-br from-[#002a45] to-[#003a60]"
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
                className="bg-gradient-to-r from-cyan-400 to-blue-400 text-white px-5 py-2 rounded-full font-medium hover:shadow-[0_0_20px_#00e5ff] transition-all"
              >
                View Project
              </a>
            </div>

            {/* Title & Description */}
            <div className="p-5">
              <h3 className="text-lg font-semibold text-cyan-300">{proj.title}</h3>
              <p className="text-sm text-gray-400 mt-2">{proj.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
