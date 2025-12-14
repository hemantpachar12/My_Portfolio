import { HERO_CONTENT } from '../constants'
import profilepic from '../assets/kevinRushProfile1.png'
import { motion } from 'framer-motion'
import { FaLinkedin, FaGithub, FaInstagram } from "react-icons/fa"
import { FaXTwitter } from "react-icons/fa6"
import { FaGripLinesVertical } from "react-icons/fa"
import { FaFileDownload } from 'react-icons/fa';

const Hero = () => {
  const containerVariants = (delay) => ({
    hidden: { x: -100, opacity: 0 },
    visible: { 
      x: 0, 
      opacity: 1, 
      transition: { 
        duration: 0.8, 
        delay: delay,
        ease: "easeOut" 
      }
    }
  })

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.2 }}
      variants={{
        hidden: { opacity: 0 },
        visible: { 
          opacity: 1, 
          transition: { 
            staggerChildren: 0.1,
            when: "beforeChildren"
          }
        }
      }}
      className="min-h-screen flex flex-col justify-center border-b border-purple-900 py-20"
    >
      <div className="flex flex-col items-center justify-center px-4 sm:px-8 lg:px-16 xl:px-24 py-8">
        {/* Profile Image - Top Center */}
        <div className="w-full flex justify-center mb-8 lg:mb-12">
          <div className="relative">
            {/* Glowing effect behind image */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false }}
              transition={{ duration: 1.2, delay: 0.2 }}
              className="absolute -inset-4 bg-gradient-to-r from-pink-500/20 to-purple-500/20 rounded-full blur-xl"
            >
            </motion.div>
            
            {/* Profile Image Container */}
            <div className="relative">
              <motion.img 
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: false }}
                transition={{ 
                  duration: 0.8, 
                  delay: 0.3,
                  type: "spring",
                  stiffness: 100
                }}
                src={profilepic} 
                className="border-4 rounded-full border-purple-400/80 hover:border-purple-300 transition-all duration-500 transform hover:scale-105 z-10 relative shadow-lg hover:shadow-2xl hover:shadow-purple-500/50"
                height={300}
                width={300}
                alt="Hemant Kumar - Full Stack Developer"
              />
              
              {/* Decorative elements */}
              <motion.div 
                initial={{ rotate: 0, opacity: 0 }}
                whileInView={{ rotate: 360, opacity: 1 }}
                viewport={{ once: false }}
                transition={{ 
                  duration: 4, 
                  delay: 0.5,
                  repeat: 0
                }}
                className="absolute -top-4 -right-4 w-24 h-24 border-2 border-pink-400/30 rounded-full"
              >                
              </motion.div>
              <motion.div
                initial={{ rotate: 0, opacity: 0 }}
                whileInView={{ rotate: -360, opacity: 1 }}
                viewport={{ once: false }}
                transition={{ 
                  duration: 5, 
                  delay: 0.6,
                  repeat: 0
                }}
                className="absolute -bottom-6 -left-6 w-32 h-32 border-2 border-purple-400/20 rounded-full"
              >
              </motion.div>
            </div>
          </div>
        </div>
        
        {/* Text Content - Below Image */}
        <div className="w-full max-w-4xl">
          <div className="flex flex-col items-center text-center">
            {/* Name */}
            <motion.h1 
              variants={containerVariants(0.1)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-7xl font-thin tracking-tight mb-6"
            >
              Hemant Kumar
            </motion.h1>
            
            {/* Animated Gradient Title */}
            <motion.span
              variants={containerVariants(0.3)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false }}
              className="bg-gradient-to-r from-pink-400 via-slate-500 to-purple-500 bg-clip-text text-xl sm:text-2xl lg:text-3xl tracking-tight text-transparent animate-gradient mb-2"
            >
              Software Developer
            </motion.span>
            
            {/* Description */}
            <motion.p
              variants={containerVariants(0.5)}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false }}
              className="my-4 font-light tracking-tight text-base sm:text-lg lg:text-xl leading-relaxed max-w-3xl mx-auto"
            >
              {HERO_CONTENT}
            </motion.p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-6 mt-8 lg:mt-10">
              <motion.button
                variants={containerVariants(0.7)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false }}
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 10px 25px -5px rgba(147, 51, 234, 0.3)"
                }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  // Create download functionality
                  const link = document.createElement('a');
                  link.href = '/resume.pdf'; // Make sure resume.pdf is in your public folder
                  link.download = 'HemantKumar_Resume.pdf'; // Update with your actual name
                  document.body.appendChild(link);
                  link.click();
                  document.body.removeChild(link);
                }}
                className="flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-gradient-to-r from-purple-600 to-purple-800 hover:from-purple-700 hover:to-purple-900 text-white font-medium text-base transition-all duration-300 hover:shadow-lg hover:shadow-purple-900/30 group whitespace-nowrap"
              >
                <FaFileDownload className="transition-transform duration-300 group-hover:scale-110 text-sm sm:text-base" />
                <span className="text-sm sm:text-base">Download Resume</span>
              </motion.button>
              
              <motion.div
                variants={containerVariants(0.9)}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: false }}
                className="flex items-center gap-4"
              >
                <FaGripLinesVertical className='hidden lg:block text-3xl lg:text-4xl text-purple-900' />
                <div className="flex gap-5">
                  <motion.a 
                    whileHover={{ scale: 1.2, y: -3 }}
                    whileTap={{ scale: 0.9 }}
                    href="https://www.linkedin.com/in/he-k/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-2xl lg:text-3xl text-gray-400 hover:text-purple-400 transition-colors"
                  >
                    <FaLinkedin />
                  </motion.a>
                  <motion.a 
                    whileHover={{ scale: 1.2, y: -3 }}
                    whileTap={{ scale: 0.9 }}
                    href="https://github.com/hemantpachar12" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-2xl lg:text-3xl text-gray-400 hover:text-purple-400 transition-colors"
                  >
                    <FaGithub />
                  </motion.a>
                  <motion.a 
                    whileHover={{ scale: 1.2, y: -3 }}
                    whileTap={{ scale: 0.9 }}
                    href="https://twitter.com/yourusername" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-2xl lg:text-3xl text-gray-400 hover:text-purple-400 transition-colors"
                  >
                    <FaXTwitter />
                  </motion.a>
                  <motion.a 
                    whileHover={{ scale: 1.2, y: -3 }}
                    whileTap={{ scale: 0.9 }}
                    href="https://www.instagram.com/hemant.pachar/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-2xl lg:text-3xl text-gray-400 hover:text-purple-400 transition-colors"
                  >
                    <FaInstagram />
                  </motion.a>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default Hero