import { PROJECTS } from '../constants'
import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const Projects = () => {
  const containerRef = useRef(null)
  const isInView = useInView(containerRef, { once: false, amount: 0.3 })
  
  // State for active filter
  const [activeFilter, setActiveFilter] = useState('All')
  
  // Filter categories
  const filters = ['All', 'AI/ML', 'Software', 'Hardware']
  
  // Filter projects based on active filter
  const filteredProjects = PROJECTS.filter(project => {
    if (activeFilter === 'All') return true
    return project.category === activeFilter
  })

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  const filterVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1 }
  }

  return (
    <div 
      ref={containerRef}
      className="border-b border-purple-900 pb-12 relative overflow-x-hidden mt-10"
      id="projects"
    >
      {/* Header */}
      <motion.h2 
        className="my-12 text-3xl lg:text-5xl text-center font-thin bg-gradient-to-r from-pink-200 via-purple-300 to-pink-200 bg-clip-text text-transparent px-4"
        initial={{ opacity: 0, y: -20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -20 }}
        transition={{ duration: 0.6 }}
      >
        Projects
      </motion.h2>

      {/* Filter Buttons */}
      <motion.div 
        className="flex flex-wrap justify-center gap-3 mb-8 px-4"
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={containerVariants}
      >
        {filters.map((filter) => (
          <motion.button
            key={filter}
            variants={filterVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActiveFilter(filter)}
            className={`px-6 py-2 rounded-full font-thin transition-all duration-300 relative ${
              activeFilter === filter 
                ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-900/30'
                : 'bg-purple-900/20 text-purple-200 border border-purple-700/30 hover:border-purple-500/50'
            }`}
          >
            {filter}
            {activeFilter === filter && (
              <motion.span 
                className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-green-400"
                layoutId="activeFilter"
                animate={{
                  scale: [1, 1.3, 1],
                  boxShadow: ["0 0 0 0 rgba(74, 222, 128, 0)", "0 0 0 6px rgba(74, 222, 128, 0.3)", "0 0 0 0 rgba(74, 222, 128, 0)"]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  repeatType: "loop"
                }}
              />
            )}
          </motion.button>
        ))}
      </motion.div>

      {/* Results Count */}
      <motion.div 
        className="text-center mb-6 px-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <span className="text-purple-300 text-sm md:text-base">
          Showing <span className="font-bold text-pink-300">{filteredProjects.length}</span> of {PROJECTS.length} projects
          {activeFilter !== 'All' && ` in ${activeFilter}`}
        </span>
      </motion.div>

      {/* SIMPLIFIED Progress Tracker - Only shows on desktop */}
      <div className="hidden md:block mb-12">
        <div className="flex items-center justify-between mb-2 px-12">
          {filteredProjects.map((_, index) => (
            <motion.div
              key={index}
              className="w-3 h-3 rounded-full bg-purple-900 z-10"
              initial={{ scale: 0 }}
              animate={isInView ? { scale: 1 } : { scale: 0 }}
              transition={{ delay: index * 0.1 }}
            />
          ))}
        </div>
        <div className="h-1 bg-purple-900/20 rounded-full overflow-hidden mx-12">
          <motion.div
            className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
            initial={{ width: 0 }}
            animate={isInView ? { width: "100%" } : { width: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          />
        </div>
      </div>

      {/* Projects Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeFilter}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-4"
          initial="hidden"
          animate="visible"
          exit="hidden"
          variants={containerVariants}
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id || index}
              variants={itemVariants}
              layout
              className="group relative"
            >
              {/* Project Card */}
              <div className="h-full bg-gradient-to-br from-purple-900/10 to-pink-900/5 border border-purple-900/20 rounded-2xl p-6 hover:border-purple-500/40 hover:shadow-2xl hover:shadow-purple-900/20 transition-all duration-300 group-hover:scale-[1.02]">
                
                {/* Category Badge */}
                <div className="flex justify-between items-start mb-4">
                  <motion.span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      project.category === 'AI/ML' 
                        ? 'bg-gradient-to-r from-blue-900/30 to-purple-900/30 text-blue-300 border border-blue-700/30'
                        : project.category === 'Hardware'
                        ? 'bg-gradient-to-r from-amber-900/30 to-orange-900/30 text-amber-300 border border-amber-700/30'
                        : 'bg-gradient-to-r from-emerald-900/30 to-teal-900/30 text-emerald-300 border border-emerald-700/30'
                    }`}
                    whileHover={{ scale: 1.1 }}
                  >
                    {project.category}
                  </motion.span>
                  
                  {/* Project Number */}
                  <motion.div
                    className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-purple-300 font-bold text-sm"
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.3 }}
                  >
                    {index + 1}
                  </motion.div>
                </div>

                {/* Project Title */}
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-pink-200 group-hover:to-purple-200 transition-all duration-300">
                  {project.title}
                </h3>

                {/* Description */}
                <motion.p
                  className="text-gray-300 mb-6 text-sm leading-relaxed text-justify tracking-tighter"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.1 }}
                >
                  {project.description}
                </motion.p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <motion.span
                      key={techIndex}
                      className="px-2 py-1 rounded-full bg-gradient-to-r from-pink-900/20 to-purple-900/20 text-pink-200 text-xs font-medium border border-pink-500/10"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: techIndex * 0.05 }}
                      whileHover={{
                        scale: 1.1,
                        background: "linear-gradient(135deg, rgba(168, 85, 247, 0.3), rgba(236, 72, 153, 0.3))"
                      }}
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>

                {/* Project Status */}
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-purple-900/20">
                  <div className="flex items-center gap-2">
                    <motion.div
                      className={`w-2 h-2 rounded-full ${
                        project.status === 'Completed' ? 'bg-green-400' :
                        project.status === 'In Progress' ? 'bg-yellow-400' :
                        'bg-purple-400'
                      }`}
                      animate={{
                        scale: project.status === 'In Progress' ? [1, 1.2, 1] : 1
                      }}
                      transition={
                        project.status === 'In Progress' 
                          ? { duration: 2, repeat: Infinity }
                          : {}
                      }
                    />
                    <span className="text-xs text-gray-400">{project.status || 'Completed'}</span>
                  </div>
                  
                  {/* View Details Button */}
                  <motion.button
                    className="text-xs text-purple-300 hover:text-white px-3 py-1 rounded-full border border-purple-700/30 hover:border-purple-500/50 hover:bg-purple-900/20 transition-all duration-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    View Details
                  </motion.button>
                </div>

                {/* Hover Effect Glow */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 blur-xl transition-all duration-500 -z-10" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Empty State */}
      <AnimatePresence>
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="text-center py-12 px-4"
          >
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-white mb-2">No projects found</h3>
            <p className="text-gray-400 mb-6">No {activeFilter.toLowerCase()} projects available at the moment.</p>
            <motion.button
              onClick={() => setActiveFilter('All')}
              className="px-6 py-2 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-medium"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View All Projects
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Projects