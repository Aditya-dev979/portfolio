import React from "react";
import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaDatabase,
  FaGitAlt,
  FaGithub,
  FaPython,
  FaAndroid,
  FaFlask,
} from "react-icons/fa";
import {
  SiMongodb,
  SiExpress,
  SiTailwindcss,
  SiFlutter,
  SiDart,
  SiFirebase,
  SiPostman,
  SiJest,
  SiCypress,
} from "react-icons/si";

const skillsData = [
  {
    title: "Frontend",
    skills: [
      { name: "HTML", icon: <FaHtml5 className="text-[#ff5722]" /> },
      { name: "CSS", icon: <FaCss3Alt className="text-[#2196f3]" /> },
      { name: "JavaScript", icon: <FaJs className="text-[#ffeb3b]" /> },
      { name: "React", icon: <FaReact className="text-[#61dafb]" /> },
      { name: "Tailwind CSS", icon: <SiTailwindcss className="text-[#38bdf8]" /> },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "Node.js", icon: <FaNodeJs className="text-[#3c873a]" /> },
      { name: "Express.js", icon: <SiExpress className="text-gray-300" /> },
      { name: "MongoDB", icon: <SiMongodb className="text-[#4db33d]" /> },
      { name: "Database", icon: <FaDatabase className="text-[#8e2de2]" /> },
    ],
  },
  {
    title: "Testing",
    skills: [
      { name: "Postman", icon: <SiPostman className="text-[#ff6c37]" /> },
      { name: "Jest", icon: <SiJest className="text-[#99425b]" /> },
      { name: "Cypress", icon: <SiCypress className="text-[#00bfa5]" /> },
    ],
  },
  {
    title: "App Development",
    skills: [
      { name: "Flutter", icon: <SiFlutter className="text-[#42a5f5]" /> },
      { name: "Dart", icon: <SiDart className="text-[#0175c2]" /> },
      { name: "Firebase", icon: <SiFirebase className="text-[#ffca28]" /> },
      { name: "Android Studio", icon: <FaAndroid className="text-[#3ddc84]" /> },
    ],
  },
  {
    title: "Tools",
    skills: [
      { name: "Git", icon: <FaGitAlt className="text-[#f4511e]" /> },
      { name: "GitHub", icon: <FaGithub className="text-gray-100" /> },
    ],
  },
];

const Skills = () => {
  return (
    <section
      id="skills"
      className="min-h-screen bg-linear-to-br from-[#00111f] via-[#002a45] to-[#003a60] text-white py-20 relative overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,rgba(0,200,255,0.1),transparent_70%)]"></div>

      <div className="max-w-6xl mx-auto text-center px-6 relative z-10">
        <motion.h2
          className="text-4xl font-bold mb-4 text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-blue-400"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Skills
        </motion.h2>

        <p className="text-gray-300 mb-10 max-w-2xl mx-auto">
          Technologies and tools I use to design, build, and test modern full-stack
          web & mobile applications.
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillsData.map((category, idx) => (
            <motion.div
              key={idx}
              className="bg-[#001a2f]/60 border border-cyan-600/30 rounded-2xl shadow-lg shadow-cyan-700/30 p-6 hover:shadow-cyan-500/50 transition-all"
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
            >
              <h3 className="text-2xl font-semibold mb-5 text-cyan-400">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-3 justify-center">
                {category.skills.map((skill, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center gap-2 bg-[#002a45]/80 px-4 py-2 rounded-full border border-cyan-500/30 hover:bg-cyan-700/30 transition-all shadow-[0_0_10px_rgba(0,255,255,0.15)]"
                    whileHover={{ scale: 1.1 }}
                  >
                    {skill.icon}
                    <span className="text-sm text-gray-200">{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
