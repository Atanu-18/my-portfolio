import { motion } from "framer-motion";
import Profile from "../assets/Atanu.jpg";

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 py-16 bg-gradient-to-br from-pink-200 via-yellow-100 to-green-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-500">
      
      {/* Profile Image */}
      <motion.div
        className="w-40 h-40 sm:w-56 sm:h-56 rounded-full overflow-hidden shadow-xl border-4 border-purple-500 mb-6"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
      >
        <img src={Profile} alt="Atanu Mandal" className="w-full h-full object-cover" />
      </motion.div>

      {/* Intro Text */}
      <motion.p
        className="text-sm sm:text-base font-medium text-purple-700 dark:text-purple-300 mb-2"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        👋 Welcome to my portfolio
      </motion.p>

      <motion.h1
        className="text-4xl sm:text-5xl font-bold text-gray-800 dark:text-white mb-2"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        Hi, I'm <span className="text-purple-600 dark:text-purple-400">Atanu</span>
      </motion.h1>

      <motion.h2
        className="text-xl sm:text-2xl text-gray-600 dark:text-gray-300 mb-6"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        Frontend Developer & UI Enthusiast
      </motion.h2>

      <motion.p
        className="max-w-2xl text-gray-700 dark:text-gray-400 mb-8 text-base sm:text-lg leading-relaxed"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        I build beautiful, performant, and accessible websites with a focus on modern
        UI/UX practices. Clean code, pixel-perfect design, and seamless experience — that’s my vibe.
      </motion.p>

      {/* Call to Action Buttons */}
      <motion.div
        className="flex flex-col sm:flex-row gap-4"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8 }}
      >
        <a
          href="#projects"
          className="px-6 py-3 text-white bg-purple-600 hover:bg-purple-700 rounded-full shadow-md transition duration-300"
        >
          🚀 View My Work
        </a>
        <a
          href="#"
          className="px-6 py-3 border-2 border-purple-600 text-purple-600 hover:bg-purple-100 rounded-full transition duration-300"
        >
          ⬇️ Download CV
        </a>
      </motion.div>
    </section>
  );
}
