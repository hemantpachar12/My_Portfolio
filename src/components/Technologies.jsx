import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { 
  RiJavascriptLine,
  RiReactjsLine,
  RiHtml5Line,
  RiCss3Line,
  RiGitBranchLine
} from "react-icons/ri";
import { 
  SiTailwindcss,
  SiRedux,
  SiPython,
  SiPostgresql,
  SiNodedotjs
} from "react-icons/si";
import { TbBrandFramerMotion } from "react-icons/tb";
import { FaDatabase } from "react-icons/fa";

const Technologies = () => {
  const [isVisible, setIsVisible] = useState(false);

  // Reset animation on mount
  useEffect(() => {
    setIsVisible(false);
    const timer = setTimeout(() => setIsVisible(true), 300); // Increased delay
    return () => clearTimeout(timer);
  }, []);

  const technologies = [
    { icon: <RiJavascriptLine />, name: "JavaScript", color: "text-yellow-400", glow: "hover:shadow-[0_0_20px_rgba(254,240,138,0.5)]" },
    { icon: <RiReactjsLine />, name: "React.js", color: "text-cyan-400", glow: "hover:shadow-[0_0_20px_rgba(56,189,248,0.5)]" },
    { icon: <RiHtml5Line />, name: "HTML", color: "text-orange-500", glow: "hover:shadow-[0_0_20px_rgba(249,115,22,0.5)]" },
    { icon: <RiCss3Line />, name: "CSS", color: "text-blue-500", glow: "hover:shadow-[0_0_20px_rgba(59,130,246,0.5)]" },
    { icon: <SiTailwindcss />, name: "Tailwind", color: "text-cyan-300", glow: "hover:shadow-[0_0_20px_rgba(103,232,249,0.5)]" },
    { icon: <RiGitBranchLine />, name: "Git", color: "text-red-500", glow: "hover:shadow-[0_0_20px_rgba(239,68,68,0.5)]" },
    { icon: <SiPython />, name: "Python", color: "text-blue-400", glow: "hover:shadow-[0_0_20px_rgba(59,130,246,0.5)]" },
    { icon: <FaDatabase />, name: "SQL", color: "text-gray-300", glow: "hover:shadow-[0_0_20px_rgba(209,213,219,0.5)]" },
    { icon: <SiPostgresql />, name: "PostgreSQL", color: "text-blue-600", glow: "hover:shadow-[0_0_20px_rgba(37,99,235,0.5)]" },
    { icon: <SiNodedotjs />, name: "Node.js", color: "text-green-500", glow: "hover:shadow-[0_0_20px_rgba(34,197,94,0.5)]" },
    { icon: <SiRedux />, name: "Redux", color: "text-purple-500", glow: "hover:shadow-[0_0_20px_rgba(168,85,247,0.5)]" },
    { icon: <TbBrandFramerMotion />, name: "Framer Motion", color: "text-pink-500", glow: "hover:shadow-[0_0_20px_rgba(236,72,153,0.5)]" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15, // Increased stagger
        delayChildren: 0.3, // Added initial delay
      },
    },
  };

  const itemVariants = {
    hidden: { 
      opacity: 0, 
      y: 30, // Increased Y offset
      scale: 0.8 
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 80, // Softer spring
        damping: 15,
        duration: 0.6, // Longer duration
      }
    },
  };

  const iconVariants = {
    hover: {
      scale: 1.2,
      transition: {
        type: "spring",
        stiffness: 400,
        damping: 10
      }
    },
    tap: {
      scale: 0.95
    }
  };

  return (
    <div className="border-b border-purple-900 pb-16 pt-8">
      <motion.h2 
        initial={{ opacity: 0, y: -20 }}
        animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
        transition={{ 
          duration: 0.8, 
          delay: 0.2, // Added delay for title
          ease: "easeOut" 
        }}
        className="mb-16 text-center text-3xl lg:text-4xl font-thin font-semibold text-white"
      >
        Technologies
      </motion.h2>
      
      <div className="px-4">
        {/* Mobile/Tablet View - 3 columns */}
        <div className="lg:hidden">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
            className="grid grid-cols-3 gap-6 max-w-md mx-auto" // Increased gap
          >
            {technologies.map((tech, index) => (
              <motion.div
                key={tech.name}
                variants={itemVariants}
                whileHover="hover"
                whileTap="tap"
                className="flex flex-col items-center"
                custom={index} // Pass index for custom delay
              >
                <motion.div
                  variants={iconVariants}
                  className={`${tech.color} ${tech.glow} p-4 rounded-full transition-all duration-300 hover:scale-110`}
                >
                  <div className="text-4xl">
                    {tech.icon}
                  </div>
                </motion.div>
                <motion.span 
                  initial={{ opacity: 0 }}
                  animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ delay: 0.5 + (index * 0.05) }} // Staggered text appearance
                  className="mt-2 text-xs font-medium text-white/80 text-center"
                >
                  {tech.name}
                </motion.span>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Desktop View - Single line */}
        <div className="hidden lg:block">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate={isVisible ? "visible" : "hidden"}
            className="flex flex-wrap justify-center gap-10 max-w-5xl mx-auto" // Increased gap
          >
            {technologies.map((tech, index) => (
              <motion.div
                key={tech.name}
                variants={itemVariants}
                whileHover="hover"
                whileTap="tap"
                className="flex flex-col items-center"
                custom={index}
              >
                <motion.div
                  variants={iconVariants}
                  className={`${tech.color} ${tech.glow} p-4 rounded-full transition-all duration-300 hover:scale-110 relative group`}
                >
                  <div className="text-4xl">
                    {tech.icon}
                  </div>
                  {/* Glow effect */}
                  <div className="absolute inset-0 rounded-full bg-current opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-300 -z-10" />
                </motion.div>
                <motion.span 
                  initial={{ opacity: 0 }}
                  animate={isVisible ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ delay: 0.5 + (index * 0.05) }}
                  className="mt-3 text-sm font-medium text-white/80 text-center"
                >
                  {tech.name}
                </motion.span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      <motion.p 
        initial={{ opacity: 0, y: 10 }}
        animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
        transition={{ 
          delay: 1.2, // Much longer delay for subtitle
          duration: 0.6,
          ease: "easeOut"
        }}
        className="mt-12 text-center text-gray-400 max-w-xl mx-auto px-4 text-sm"
      >
        Technologies I work with to build modern web applications
      </motion.p>
    </div>
  );
};

export default Technologies;