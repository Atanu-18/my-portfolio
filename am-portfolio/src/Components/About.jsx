import React from 'react';
import { motion } from 'framer-motion';
import AboutPic from '../assets/mandal.jpg';

export default function About() {
  return (
    <section id="about" className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-emerald-900 text-white px-4 py-16 flex items-center justify-center">
      <motion.div 
        className="max-w-7xl w-full flex flex-col-reverse lg:flex-row items-center justify-between gap-12 px-6"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        {/* 📝 Text Content */}
        <div className="text-center lg:text-left max-w-2xl">
          <motion.h2 
            className="text-4xl sm:text-5xl font-extrabold text-emerald-400 mb-6"
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            About Me
          </motion.h2>
          
          <motion.p 
            className="text-lg sm:text-xl text-gray-300 leading-relaxed"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.7 }}
          >
            Hi, I’m <span className="text-emerald-300 font-semibold">ATANU MANDAL</span>, a passionate & creative front-end web developer.
            I love turning ideas into beautiful, functional, and user-friendly websites. <br /><br />
            I specialize in 
            <span className="text-emerald-400 font-medium"> React.js</span>, modern UI/UX design, and responsive development.
            I enjoy writing clean code, staying updated with tech trends, and constantly improving my craft. <br /><br />
            When not coding, you'll find me exploring tech content, open-source projects, or enjoying coffee ☕ while sketching UI ideas.
          </motion.p>
        </div>

        {/* 👤 Profile Picture */}
        <motion.div 
          className="relative group"
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <div className="w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72 rounded-full overflow-hidden border-4 border-emerald-500 shadow-2xl group-hover:scale-105 transition-transform duration-300">
            <img 
              src={AboutPic} 
              alt="Atanu Mandal" 
              className="w-full h-full object-cover" 
            />
          </div>
          <div className="absolute top-0 left-0 w-full h-full rounded-full bg-emerald-500 opacity-20 blur-2xl group-hover:opacity-30 transition-all duration-300" />
        </motion.div>
      </motion.div>
    </section>
  );
}
