{/* All Courses Grid */}
        {/* <motion.div
          ref={coursesRef}
          variants={coursesContainerVariants}
          initial="hidden"
          animate={coursesInView ? "visible" : "hidden"}
          className="max-w-6xl mx-auto"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COURSES.map((course, index) => (
              <motion.div
                key={index}
                variants={courseItemVariants}
                whileHover={{ 
                  y: -5,
                  transition: { duration: 0.2 }
                }}
                className="bg-gradient-to-br from-gray-900 to-black border border-purple-900/30 rounded-xl p-6 hover:border-purple-500/50 transition-all duration-300"
              >
                <div className="flex flex-col h-full">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-white mb-3">
                      {course.name}
                    </h3>
                    
                    <div className="flex items-center gap-2 mb-4">
                      <span className="text-sm text-purple-400 font-medium">
                        {course.platform}
                      </span>
                      {course.year && (
                        <>
                          <span className="text-gray-500">•</span>
                          <span className="text-sm text-neutral-400">
                            {course.year}
                          </span>
                        </>
                      )}
                    </div>
                    
                    {course.description && (
                      <p className="text-neutral-400 text-sm mb-4">
                        {course.description}
                      </p>
                    )}
                    
                    {course.skills && course.skills.length > 0 && (
                      <div className="flex flex-wrap gap-2 mb-4">
                        {course.skills.map((skill, i) => (
                          <span
                            key={i}
                            className="px-2 py-1 bg-purple-900/30 text-purple-300 rounded text-xs"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  
                  <div className="pt-4 border-t border-purple-900/30">
                    <div className="flex justify-between items-center">
                      <span className={`text-sm font-medium ${course.certificateUrl ? 'text-green-400' : 'text-neutral-500'}`}>
                        {course.certificateUrl ? '✓ Certificate Available' : 'No Certificate'}
                      </span>
                      
                      {course.certificateUrl && (
                        <motion.a
                          href={course.certificateUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg text-sm font-medium hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300"
                        >
                          View Certificate
                        </motion.a>
                      )}
                    </div>
                    
                    {course.courseUrl && !course.certificateUrl && (
                      <motion.a
                        href={course.courseUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="mt-3 w-full px-4 py-2 bg-gray-800 text-white rounded-lg text-sm font-medium hover:bg-gray-700 transition-all duration-300 text-center block"
                      >
                        View Course
                      </motion.a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div> */}