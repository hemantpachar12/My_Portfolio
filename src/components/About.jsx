import { ABOUT_TEXT } from '../constants'
import { motion } from 'framer-motion'
import { useRef } from 'react'
import { Code, Users, Zap, GitBranch, Globe, MessageSquare, ChevronRight, Circle, GraduationCap, Calendar, MapPin } from 'lucide-react'

const About = () => {
  const containerRef = useRef(null)

  const allSkills = [
    { category: "Core Competencies", items: [
      "REST API", "Agile Methodology", "Debugging", 
      "Communication", "Teamwork", "Performance Optimization", "Data Structures", "Algorithms"
    ]},
    { category: "Technical Skills", items: [
      "JavaScript", "Python", "React.js", "Node.js", 
      "Express.js", "HTML/CSS", "Git", "SQL", "OOPS",
      "TypeScript", "MongoDB", "Next.js", "Tailwind CSS"
    ]}
  ]

  const education = [
  {
    institution: "Symbiosis Institute of Technology - Pune",
    degree: "B.Tech in Electronics and Telecommunication Engineering",
    duration: "2021 - 2025",
    specialization: "Minors in Artificial Intelligence and Machine Learning (Specialization)",
    specializationDuration: "2023 - 2025"
  }
]

  return (
    <motion.div
      ref={containerRef}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.1 }}
      variants={{
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.5 } }
      }}
      className="border-b border-purple-900 pb-16 pt-8"
    >
      {/* Title */}
      <motion.div
        variants={{
          hidden: { opacity: 0, y: -20 },
          visible: { opacity: 1, y: 0 }
        }}
        transition={{ duration: 0.6 }}
        className="mb-12 text-center"
      >
        <h2 className="text-4xl font-extralight tracking-tight">
          About
          <span className="text-purple-500 font-light"> Me</span>
        </h2>
        <div className="mt-3 h-1 w-20 bg-gradient-to-r from-purple-500 to-transparent mx-auto"></div>
      </motion.div>

      {/* Top Section - About & Skills */}
      <div className="flex flex-col lg:flex-row gap-10 max-w-6xl mx-auto px-4 mb-16">
        {/* Left Column - About Text */}
        <motion.div
          variants={{
            hidden: { opacity: 0, x: -30 },
            visible: { opacity: 1, x: 0 }
          }}
          transition={{ duration: 0.7 }}
          className="lg:w-1/2"
        >
          <motion.div
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1 }
            }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h3 className="text-2xl font-small text-white mb-4">Who I Am</h3>
            <p className="text-md lg:text-lg leading-relaxed text-gray-300 font-light tracking-tighter text-justify">
              {ABOUT_TEXT}
            </p>
          </motion.div>
        </motion.div>

        {/* Right Column - All Skills */}
        <motion.div
          variants={{
            hidden: { opacity: 0, x: 30 },
            visible: { opacity: 1, x: 0 }
          }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="lg:w-1/2"
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, scale: 0.95 },
              visible: { opacity: 1, scale: 1 }
            }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-purple-900/20 h-full"
          >
            {/* All Skills in One Column */}
            <div className="space-y-8">
              {allSkills.map((skillCategory, categoryIndex) => (
                <motion.div
                  key={skillCategory.category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false }}
                  transition={{ delay: 0.5 + (categoryIndex * 0.2), duration: 0.5 }}
                  className="space-y-4"
                >
                  <h3 className="text-xl font-medium text-white flex items-center gap-2">
                    <ChevronRight className="w-5 h-5 text-purple-500" />
                    {skillCategory.category}
                  </h3>
                  
                  <div className="grid grid-cols-2 gap-3">
                    {skillCategory.items.map((skill, skillIndex) => (
                      <motion.div
                        key={skill}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: false }}
                        transition={{ delay: 0.6 + (categoryIndex * 0.2) + (skillIndex * 0.03), duration: 0.4 }}
                        whileHover={{ x: 5 }}
                        className="flex items-center gap-2 group"
                      >
                        <Circle className="w-2 h-2 text-purple-500 fill-purple-500 group-hover:scale-125 transition-transform" />
                        <span className="text-gray-300 text-sm group-hover:text-white transition-colors">
                          {skill}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Simple Experience Note */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: false }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="mt-10 pt-6 border-t border-purple-900/20"
            >
              <div className="flex items-center justify-center gap-2">
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ repeat: Infinity, duration: 2, repeatDelay: 1 }}
                  className="w-2 h-2 rounded-full bg-purple-500"
                />
                <span className="text-sm text-gray-400">
                  Continuously learning and adapting
                </span>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Education Section - Full width below */}
      {/* Education Section - Full width below */}
        
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="max-w-6xl mx-auto px-4 sm:px-6"
                >
            <div className="bg-gradient-to-r from-gray-900/40 to-purple-900/10 backdrop-blur-sm rounded-xl p-6 sm:p-8 border border-purple-900/20">
                {/* Education Header */}
                <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: false }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex items-center gap-3 mb-6 sm:mb-8"
                >
                <GraduationCap className="w-6 h-6 sm:w-8 sm:h-8 text-purple-400" />
                <h3 className="text-xl sm:text-2xl font-medium text-white">Education</h3>
                </motion.div>

                {/* Education Content */}
                {education.map((edu, index) => (
                <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false }}
                    transition={{ duration: 0.6, delay: 0.5 + (index * 0.2) }}
                    className="space-y-4 sm:space-y-6"
                >
                    {/* Institution and Location */}
                    <div className="flex flex-col gap-3">
                    <div className="flex items-start gap-3">
                        <GraduationCap className="w-5 h-5 sm:w-6 sm:h-6 text-purple-400 mt-1 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                        <h4 className="text-lg sm:text-xl font-medium text-white break-words">
                            {edu.institution}
                        </h4>
                        <div className="flex items-center gap-2 mt-1">
                            <MapPin className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400 flex-shrink-0" />
                            <span className="text-xs sm:text-sm text-gray-400 break-words">
                            Pune, Maharashtra
                            </span>
                        </div>
                        </div>
                    </div>
                    </div>

                    {/* Main Degree with year */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: false }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        className="ml-8 sm:ml-9 pl-4 sm:pl-6 border-l-2 border-purple-500/30 py-2 sm:py-3"
                        >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
                            <div className="flex items-start gap-2 min-w-0">
                            <div className="w-2 h-2 rounded-full bg-purple-500 mt-2 flex-shrink-0"></div>
                            <span className="text-sm sm:text-lg text-gray-200 break-words">
                                {edu.degree}
                            </span>
                            </div>
                            <span className="text-xs sm:text-sm text-purple-400 font-medium px-3 py-1.5 bg-purple-500/10 rounded-lg self-start sm:self-center whitespace-nowrap">
                            {edu.duration}
                            </span>
                        </div>
                    </motion.div>

                    {/* Specialization with year */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: false }}
                        transition={{ duration: 0.5, delay: 0.8 }}
                        className="ml-8 sm:ml-9 pl-4 sm:pl-6 border-l-2 border-purple-500/30 py-2 sm:py-3"
                        >
                        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 sm:gap-4">
                            <div className="flex items-start gap-2 min-w-0">
                            <div className="w-2 h-2 rounded-full bg-purple-500 mt-2 flex-shrink-0"></div>
                            <div className="min-w-0">
                                <span className="text-sm sm:text-lg text-gray-200 break-words block">
                                {edu.specialization}
                                </span>
                            </div>
                            </div>
                            <span className="text-xs sm:text-sm text-purple-400 font-medium px-3 py-1.5 bg-purple-500/10 rounded-lg self-start sm:self-start whitespace-nowrap">
                            {edu.specializationDuration}
                            </span>
                        </div>
                    </motion.div>
            </motion.div>
            ))}
        </div>
        </motion.div>
    </motion.div>
  )
}

export default About