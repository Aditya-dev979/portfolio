import React from "react";
import { motion } from "framer-motion";

const About = () => {
  return (
    <section
      id="about"
      className="bg-linear-to-br from-[#00111f] via-[#002a45] to-[#003a60] text-white py-20 px-6 md:px-16"
    >
      {/* Heading */}
      <motion.h2
        className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-linear-to-r from-cyan-400 to-blue-400 mb-10 text-center"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        About Me
      </motion.h2>

      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-start gap-10">
        {/* Left Vertical Line */}
        <motion.div
          className="w-1 bg-linear-to-b from-cyan-400 to-blue-500 rounded-full h-auto hidden md:block"
          initial={{ opacity: 0, height: 0 }}
          whileInView={{ opacity: 1, height: "100%" }}
          transition={{ duration: 1 }}
        ></motion.div>

        {/* Content */}
        <motion.div
          className="text-gray-300 leading-relaxed flex-1"
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="mb-6 text-lg">
            Hello! I'm <span className="text-cyan-400 font-semibold">Aditya Jangir</span>, a passionate 
            <span className="text-blue-400 font-semibold"> Full Stack Developer </span> 
            with over 2 years of hands-on experience in building both web and mobile applications. 
            I specialize in developing intuitive, user-friendly interfaces and solid back-end systems, ensuring seamless experiences across platforms.
          </p>

          <p className="mb-4">
            I have expertise in a wide range of technologies and frameworks for both web and app development, including:
          </p>

          {/* Web Development Section */}
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-cyan-400 mb-2">🌐 Web Development:</h3>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li><span className="text-blue-400 font-semibold">Frontend:</span> React, Angular, Vue.js, HTML5, CSS3, JavaScript, Bootstrap</li>
              <li><span className="text-blue-400 font-semibold">Backend:</span> Node.js, Express.js, Django, Flask</li>
              <li><span className="text-blue-400 font-semibold">Database:</span> MongoDB, MySQL, PostgreSQL</li>
              <li><span className="text-blue-400 font-semibold">Version Control:</span> Git, GitHub, GitLab</li>
              <li><span className="text-blue-400 font-semibold">Other Skills:</span> RESTful APIs, GraphQL, Agile Methodologies, CI/CD, Docker</li>
            </ul>
          </div>

          {/* App Development Section */}
          <div className="mb-6">
            <h3 className="text-xl font-semibold text-cyan-400 mb-2">📱 App Development:</h3>
            <ul className="list-disc list-inside space-y-1 ml-2">
              <li><span className="text-blue-400 font-semibold">Languages & Frameworks:</span> Dart, Flutter</li>
              <li><span className="text-blue-400 font-semibold">Tools:</span> Firebase, SQLite, REST APIs, GraphQL, Material Design</li>
              <li><span className="text-blue-400 font-semibold">Cross-Platform:</span> Android, iOS (with Flutter)</li>
              <li><span className="text-blue-400 font-semibold">Deployment & Maintenance:</span> Google Play, App Store, CI/CD for mobile</li>
            </ul>
          </div>

          <p className="mb-6">
            I am passionate about writing clean, efficient code and creating applications that provide great user experiences — whether on the web or on mobile. 
            From concept to deployment, I enjoy solving complex problems and making the development process as smooth as possible.
          </p>

          <p className="text-lg font-semibold text-center md:text-left text-blue-300">
            If you're looking for a skilled developer with expertise in both web and app development, feel free to reach out. 
            I'm always open to exciting new projects and collaborations!
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
