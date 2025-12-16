import { COURSES } from "../constants";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useState } from "react";
import { FaCertificate, FaChevronLeft, FaChevronRight, FaFileDownload, FaExternalLinkAlt, FaDownload } from "react-icons/fa";

const CoursesAndCertifications = () => {
  const [coursesRef, coursesInView] = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });

  const [currentCertIndex, setCurrentCertIndex] = useState(0);
  const [certDirection, setCertDirection] = useState(0);

  const certifiedCourses = COURSES.filter(course => course.certificateUrl);

  const coursesContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1,
      }
    }
  };

  const courseItemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
      }
    }
  };

  const nextCert = () => {
    setCertDirection(1);
    setCurrentCertIndex((prev) => 
      prev === certifiedCourses.length - 1 ? 0 : prev + 1
    );
  };

  const prevCert = () => {
    setCertDirection(-1);
    setCurrentCertIndex((prev) => 
      prev === 0 ? certifiedCourses.length - 1 : prev - 1
    );
  };

  const goToCert = (index) => {
    setCertDirection(index > currentCertIndex ? 1 : -1);
    setCurrentCertIndex(index);
  };

  const certCarouselVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction) => ({
      x: direction < 0 ? 100 : -100,
      opacity: 0,
    }),
  };

  return (
    <div className="mt-10 border-b border-purple-900 ">
      <h2 className="my-10 text-center text-3xl lg:text-4xl font-thin">
        <motion.span
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Courses & Certifications
        </motion.span>
      </h2>
      
      {certifiedCourses.length > 0 && (
        <div className="mb-16 max-w-4xl mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h3 className="lg:text-xl text-md font-light text-white flex items-center gap-2">
              <FaCertificate className="text-yellow-400 " />
              Certificate Gallery
            </h3>
            <div className="flex items-center gap-4">
              <span className="text-sm text-neutral-400">
                {currentCertIndex + 1} / {certifiedCourses.length}
              </span>
              <div className="flex gap-2">
                <motion.button
                  onClick={prevCert}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-3 rounded-full bg-gray-800 hover:bg-gray-700 transition-colors"
                >
                  <FaChevronLeft className="text-white" />
                </motion.button>
                <motion.button
                  onClick={nextCert}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-3 rounded-full bg-gray-800 hover:bg-gray-700 transition-colors"
                >
                  <FaChevronRight className="text-white" />
                </motion.button>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-purple-900/50 bg-gradient-to-br from-gray-900/50 to-black/50 p-4 md:p-8">
            <AnimatePresence initial={false} custom={certDirection} mode="wait">
              <motion.div
                key={currentCertIndex}
                custom={certDirection}
                variants={certCarouselVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 }
                }}
                className="flex flex-col lg:flex-row gap-8 items-center"
              >
                <div className="flex-1 w-full">
                  <h4 className="text-sm lg:text-xl font-bold text-white mb-3">
                    {certifiedCourses[currentCertIndex].name}
                  </h4>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-purple-400 font-medium">
                      {certifiedCourses[currentCertIndex].platform}
                    </span>
                    <span className="text-neutral-400 text-sm">
                      {certifiedCourses[currentCertIndex].year}
                    </span>
                  </div>
                  <p className="text-neutral-300 mb-6 text-justify tracking-tighter">
                    {certifiedCourses[currentCertIndex].description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {certifiedCourses[currentCertIndex].skills?.map((skill, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-purple-900/30 text-purple-300 rounded-full text-sm text-justify"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                  
                  {/* UPDATED BUTTONS CONTAINER - Full width on mobile */}
                  <div className="flex flex-col sm:flex-row gap-4 w-full">
                    <motion.a
                      href={certifiedCourses[currentCertIndex].pdfUrl}
                      //download={`${certifiedCourses[currentCertIndex].name.replace(/\s+/g, '_')}_Certificate.pdf`}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="inline-flex items-center justify-center tracking-tighter gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-medium hover:shadow-xl hover:shadow-purple-500/30 transition-all duration-300 w-full sm:w-auto flex-1"
                    >
                      <FaFileDownload />
                      Certificate
                    </motion.a>
                    
                    {/* {certifiedCourses[currentCertIndex].certificateUrl && (
                      <motion.a
                        href={certifiedCourses[currentCertIndex].certificateUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-gray-700 to-gray-800 text-white rounded-lg font-medium hover:shadow-xl hover:shadow-gray-500/30 transition-all duration-300 w-full sm:w-auto flex-1"
                      >
                        <FaExternalLinkAlt />
                        View Online
                      </motion.a>
                    )} */}
                  </div>
                </div>
                
                <div className="flex-1 w-full">
                  <div className="relative h-[400px] rounded-xl overflow-hidden border-2 border-purple-700/50 group">
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-900/90 to-pink-900/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
                      <motion.a
                        href={certifiedCourses[currentCertIndex].pdfUrl}
                        //download={`${certifiedCourses[currentCertIndex].name.replace(/\s+/g, '_')}_Certificate.pdf`}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="inline-flex items-center justify-center gap-2 px-4 sm:px-8 py-3 sm:py-4 bg-white text-purple-900 rounded-lg font-bold text-sm sm:text-lg shadow-2xl mx-4 w-[calc(100%-2rem)] sm:w-auto"
                      >
                        <FaDownload />
                        Certificate
                      </motion.a>
                    </div>
                    
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-900/20 via-gray-900 to-pink-900/20">
                      {certifiedCourses[currentCertIndex].previewUrl ? (
                        <div className="w-full h-full flex items-center justify-center p-4">
                          <img 
                            src={certifiedCourses[currentCertIndex].previewUrl}
                            alt={`${certifiedCourses[currentCertIndex].name} Preview`}
                            className="max-w-full max-h-full object-contain"
                            style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                          />
                          <div className="absolute bottom-4 right-4 bg-black/70 text-white px-3 py-1 rounded-lg text-sm">
                            Preview
                          </div>
                        </div>
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-4 sm:p-8">
                          {/* <div className="relative w-full max-w-md">
                            <div className="absolute -inset-4 border-2 border-purple-500/30 rounded-xl rotate-6"></div>
                            <div className="absolute -inset-2 border border-pink-500/20 rounded-xl -rotate-3"></div>
                            
                            <div className="relative bg-gradient-to-b from-gray-800/50 to-black/50 rounded-lg p-4 sm:p-6 border border-purple-700/30 backdrop-blur-sm">
                              <div className="flex items-center justify-center mb-4 sm:mb-6">
                                <FaCertificate className="text-3xl sm:text-4xl text-yellow-400 mr-3" />
                                <span className="text-lg sm:text-xl font-bold text-white">Certificate of Completion</span>
                              </div>
                              
                              <h4 className="text-center text-white font-semibold text-base sm:text-lg mb-2 line-clamp-2">
                                {certifiedCourses[currentCertIndex].name}
                              </h4>
                              
                              <div className="text-center mb-4">
                                <p className="text-neutral-300 text-xs sm:text-sm mb-1">
                                  {certifiedCourses[currentCertIndex].platform}
                                </p>
                                <p className="text-neutral-400 text-xs">
                                  Issued {certifiedCourses[currentCertIndex].year}
                                </p>
                              </div>
                              
                              <div className="mt-6 pt-4 border-t border-gray-700">
                                <div className="flex justify-between items-center">
                                  <div>
                                    <div className="w-16 sm:w-24 h-0.5 bg-gray-600 mb-1"></div>
                                    <p className="text-xs text-neutral-400">Authorized Signature</p>
                                  </div>
                                  <div className="text-right">
                                    <div className="w-16 sm:w-24 h-0.5 bg-gray-600 mb-1 ml-auto"></div>
                                    <p className="text-xs text-neutral-400">Date Issued</p>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                          
                          <div className="mt-6 text-center px-4">
                            <p className="text-neutral-300 text-xs sm:text-sm flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2">
                              <span className="flex items-center gap-1">
                                <FaCertificate className="text-purple-400" />
                                <span className="text-purple-300 font-medium">Hover to download</span>
                              </span>
                              <span className="text-neutral-400 hidden sm:inline">or click buttons below</span>
                              <span className="text-neutral-400 text-xs sm:hidden">or tap buttons above</span>
                            </p>
                          </div> */}
                        </div>
                      )}
                    </div>
                    
                    {/* <div className="absolute top-4 right-4">
                      <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
                        <FaDownload className="text-xs" />
                        PDF
                      </div>
                    </div> */}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="flex justify-center gap-2 mt-8">
              {certifiedCourses.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToCert(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentCertIndex 
                      ? 'w-8 bg-purple-500' 
                      : 'bg-gray-600 hover:bg-gray-500'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CoursesAndCertifications;