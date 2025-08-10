import { motion } from "framer-motion";
import {
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaGithub,
  FaJava, FaPython, FaBootstrap, FaCuttlefish,
} from "react-icons/fa";
import { SiTailwindcss, SiFramer, SiVite } from "react-icons/si";

const skills = [
  { name: "HTML", icon: <FaHtml5 className="text-orange-500" /> },
  { name: "CSS", icon: <FaCss3Alt className="text-blue-500" /> },
  { name: "JavaScript", icon: <FaJs className="text-yellow-400" /> },
  { name: "React", icon: <FaReact className="text-cyan-400" /> },
  { name: "Tailwind", icon: <SiTailwindcss className="text-teal-400" /> },
  { name: "Bootstrap", icon: <FaBootstrap className="text-purple-500" /> },
  { name: "Framer Motion", icon: <SiFramer className="text-pink-500" /> },
  { name: "Vite", icon: <SiVite className="text-purple-600" /> },
  { name: "GitHub", icon: <FaGithub className="text-black dark:text-white" /> },
  { name: "Java", icon: <FaJava className="text-red-600" /> },
  { name: "Python", icon: <FaPython className="text-blue-600" /> },
  { name: "C", icon: <FaCuttlefish className="text-sky-500" /> },
];

// Split into two rows
const half = Math.ceil(skills.length / 2);
const row1 = skills.slice(0, half);
const row2 = skills.slice(half);

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-4 bg-gradient-to-b from-gray-100 to-purple-50 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-6xl mx-auto text-center overflow-hidden">
        <h2 className="text-3xl md:text-4xl font-bold text-purple-600 dark:text-purple-400 mb-4">
          Skills
        </h2>
        <p className="text-gray-600 dark:text-gray-300 mb-10 text-base sm:text-lg">
          Tools & technologies I work with
        </p>

        <div className="space-y-8">
          {/* Row 1 */}
          <div className="relative w-full overflow-hidden">
            <motion.div
              className="flex gap-8 w-max"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
            >
              {[...row1, ...row1].map((skill, index) => (
                <div
                  key={`row1-${index}`}
                  className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-md flex flex-col items-center justify-center gap-3 w-32 min-w-[8rem] hover:scale-105 transition-transform duration-300"
                >
                  <div className="text-3xl md:text-4xl">{skill.icon}</div>
                  <p className="text-sm font-semibold text-gray-700 dark:text-white text-center">
                    {skill.name}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Row 2 (reverse direction for variety) */}
          <div className="relative w-full overflow-hidden">
            <motion.div
              className="flex gap-8 w-max"
              animate={{ x: ["-50%", "0%"] }}
              transition={{ repeat: Infinity, duration: 22, ease: "linear" }}
            >
              {[...row2, ...row2].map((skill, index) => (
                <div
                  key={`row2-${index}`}
                  className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-md flex flex-col items-center justify-center gap-3 w-32 min-w-[8rem] hover:scale-105 transition-transform duration-300"
                >
                  <div className="text-3xl md:text-4xl">{skill.icon}</div>
                  <p className="text-sm font-semibold text-gray-700 dark:text-white text-center">
                    {skill.name}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
