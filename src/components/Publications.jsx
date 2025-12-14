import { PUBLICATIONS } from "../constants";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { FaBook, FaUniversity, FaFilePdf, FaFileDownload, FaExternalLinkAlt, FaCertificate } from "react-icons/fa";

const Publications = () => {
  const [publicationsRef, publicationsInView] = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });

  const publicationsContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      }
    }
  };

  const publicationItemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className="mt-10 border-b border-purple-900">
      <h2 className="my-10 text-center text-3xl lg:text-4xl font-thin">
        <motion.span
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Research Publications
        </motion.span>
      </h2>
      
      <motion.div
        ref={publicationsRef}
        variants={publicationsContainerVariants}
        initial="hidden"
        animate={publicationsInView ? "visible" : "hidden"}
        className="max-w-6xl mx-auto"
      >
        <div className="space-y-8 mb-10">
          {PUBLICATIONS.map((publication, index) => (
            <motion.div
              key={index}
              variants={publicationItemVariants}
              className="bg-gradient-to-br from-gray-900/50 to-black/50 border border-purple-900/30 rounded-xl p-6 hover:border-purple-500/30 transition-all duration-300"
              whileHover={{ 
                x: 5,
                boxShadow: "0 10px 30px -15px rgba(168, 85, 247, 0.3)"
              }}
            >
              <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                {/* Left Column - Same as original for desktop */}
                <div className="flex-shrink-0">
                  {/* Mobile Layout - Top Row for icon and certified badge */}
                  <div className="flex items-start justify-between mb-4 lg:hidden">
                    {/* Icon and Conference Type */}
                    <div className="flex flex-col items-start">
                      <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-purple-900/50 to-pink-900/50 flex items-center justify-center border border-purple-700/30 mb-2">
                        {publication.type === 'journal' ? (
                          <FaBook className="text-2xl text-purple-300" />
                        ) : publication.type === 'conference' ? (
                          <FaUniversity className="text-2xl text-pink-300" />
                        ) : (
                          <FaFilePdf className="text-2xl text-purple-300" />
                        )}
                      </div>
                      <span className="px-2 py-1 text-xs bg-purple-900/30 text-purple-300 rounded">
                        {publication.type === 'journal' ? 'Journal' : 
                         publication.type === 'conference' ? 'Conference' : 'Paper'}
                      </span>
                    </div>

                    {/* Certified Badge - Right corner on mobile */}
                    {(publication.certificateUrl || publication.awardUrl) && (
                      <div className="flex flex-col items-end mt-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-yellow-600 to-yellow-400 flex items-center justify-center border border-yellow-500/50 mb-1">
                          <FaCertificate className="text-sm text-white" />
                        </div>
                        <span className="text-xs text-yellow-300">Certified</span>
                      </div>
                    )}
                  </div>

                  {/* Desktop Layout - Same as original */}
                  <div className="hidden lg:block">
                    <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-purple-900/50 to-pink-900/50 flex items-center justify-center border border-purple-700/30">
                      {publication.type === 'journal' ? (
                        <FaBook className="text-2xl text-purple-300" />
                      ) : publication.type === 'conference' ? (
                        <FaUniversity className="text-2xl text-pink-300" />
                      ) : (
                        <FaFilePdf className="text-2xl text-purple-300" />
                      )}
                    </div>
                    <div className="mt-2 text-center">
                      <span className="px-2 py-1 text-xs bg-purple-900/30 text-purple-300 rounded">
                        {publication.type === 'journal' ? 'Journal' : 
                         publication.type === 'conference' ? 'Conference' : 'Paper'}
                      </span>
                    </div>
                    
                    {(publication.certificateUrl || publication.awardUrl) && (
                      <div className="mt-3 text-center">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-yellow-600 to-yellow-400 flex items-center justify-center mx-auto border border-yellow-500/50">
                          <FaCertificate className="text-sm text-white" />
                        </div>
                        <span className="text-xs text-yellow-300 mt-1">Certified</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Column - Content */}
                <div className="flex-1">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-2">
                        {publication.title}
                      </h3>
                      
                      <div className="flex flex-wrap items-center gap-3 mb-4">
                        <div className="flex items-center gap-2">
                          <span className="text-sm text-purple-400 font-medium">
                            {publication.authors}
                          </span>
                          {publication.year && (
                            <>
                              <span className="text-gray-500">•</span>
                              <span className="text-sm text-neutral-400">
                                {publication.year}
                              </span>
                            </>
                          )}
                        </div>
                      </div>
                      
                      <p className="text-neutral-300 mb-4">
                        {publication.journal || publication.conference}
                        {publication.volume && publication.issue && (
                          <span className="text-neutral-400">
                            , Vol. {publication.volume}, No. {publication.issue}
                          </span>
                        )}
                        {publication.pages && (
                          <span className="text-neutral-400">
                            , pp. {publication.pages}
                          </span>
                        )}
                        {publication.doi && (
                          <span className="text-neutral-400 text-wrap text-sm">
                            , DOI: {publication.doi}
                          </span>
                        )}
                      </p>
                      
                      {publication.abstract && (
                        <details className="mb-4">
                          <summary className="cursor-pointer text-purple-400 hover:text-purple-300 font-medium">
                            Abstract
                          </summary>
                          <p className="mt-2 text-neutral-400 text-sm leading-relaxed tracking-tighter text-justify">
                            {publication.abstract}
                          </p>
                        </details>
                      )}
                      
                      {publication.keywords && publication.keywords.length > 0 && (
                        <div className="flex flex-wrap gap-2 mb-6">
                          {publication.keywords.map((keyword, i) => (
                            <span
                              key={i}
                              className="px-3 py-1 bg-gradient-to-r from-purple-900/20 to-pink-900/20 text-purple-300 rounded-full text-xs border border-purple-700/30"
                            >
                              {keyword}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    
                    {/* Metrics and Certificate Status */}
                    <div className="flex flex-row lg:flex-col gap-3 lg:gap-3">
                      {publication.citations && (
                        <div className="flex-shrink-0">
                          <div className="bg-gradient-to-br from-purple-900/20 to-black/50 rounded-lg p-4 border border-purple-700/20">
                            <div className="text-center">
                              <div className="text-2xl font-bold text-white mb-1">
                                {publication.citations}
                              </div>
                              <div className="text-sm text-neutral-400">
                                Citations
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                      
                      {(publication.certificateUrl || publication.awardUrl) && (
                        <div className="flex-shrink-0 lg:block hidden">
                          <div className="bg-gradient-to-br from-yellow-900/20 to-black/50 rounded-lg p-3 border border-yellow-700/20">
                            <div className="text-center">
                              <FaCertificate className="text-lg text-yellow-400 mb-1 mx-auto" />
                              <div className="text-xs text-yellow-300 font-medium">
                                Certificate Available
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-3 pt-4 border-t border-purple-900/30">
                    {/* Mobile specific: Download Certificate with Citation on the right */}
                    {(publication.certificateUrl || publication.awardUrl) && (
                      <div className="w-full lg:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-3 lg:gap-3">
                        <motion.a
                          href={publication.certificateUrl || publication.awardUrl}
                          download={`${publication.title.replace(/\s+/g, '_')}_Certificate.pdf`}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-yellow-700 to-yellow-900 text-white rounded-lg text-sm font-medium hover:shadow-lg hover:shadow-yellow-500/20 transition-all duration-300 group lg:flex-initial lg:px-4 lg:py-2"
                        >
                          <FaCertificate className="group-hover:rotate-12 transition-transform duration-300" />
                          Download Certificate
                        </motion.a>
                        
                        {/* Mobile Citation Badge - Right of download button on sm+ screens */}
                        {publication.citations && (
                          <div className="hidden sm:block lg:hidden flex-shrink-0">
                            <div className="bg-gradient-to-br from-purple-900/20 to-black/50 rounded-lg p-3 border border-purple-700/20 min-w-[90px] h-full flex items-center justify-center">
                              <div className="text-center">
                                <div className="text-xl font-bold text-white">
                                  {publication.citations}
                                </div>
                                <div className="text-xs text-neutral-400">
                                  Citations
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Mobile Citation for xs screens */}
                    {publication.citations && (
                      <div className="block sm:hidden w-full">
                        <div className="bg-gradient-to-br from-purple-900/20 to-black/50 rounded-lg p-3 border border-purple-700/20">
                          <div className="flex items-center justify-between">
                            <div>
                              <div className="text-xl font-bold text-white">
                                {publication.citations}
                              </div>
                              <div className="text-xs text-neutral-400">
                                Citations
                              </div>
                            </div>
                            <span className="text-xs text-purple-300">Impact</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Other Action Buttons */}
                    {publication.pdfUrl && (
                      <>
                        <motion.a
                          href={publication.pdfUrl}
                          download={`${publication.title.replace(/\s+/g, '_')}_Paper.pdf`}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-900 to-purple-300 hover:from-purple-700 hover:to-purple-900 text-white font-medium text-sm transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-900/30 group"
                        >
                          <FaFileDownload className="transition-transform duration-300 group-hover:scale-110" />
                          Download Paper
                        </motion.a>
                        
                        <motion.a
                          href={publication.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-700 to-purple-900 text-white rounded-lg text-sm font-medium hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300"
                        >
                          <FaFilePdf />
                          View Paper
                        </motion.a>
                      </>
                    )}
                    
                    {publication.doiUrl && (
                      <motion.a
                        href={publication.doiUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-lg text-sm font-medium hover:bg-gray-700 transition-all duration-300"
                      >
                        <FaExternalLinkAlt />
                        DOI Link
                      </motion.a>
                    )}
                    
                    {publication.arxivUrl && (
                      <motion.a
                        href={publication.arxivUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 px-4 py-2 bg-orange-800/30 text-orange-300 rounded-lg text-sm font-medium hover:bg-orange-800/50 transition-all duration-300 border border-orange-700/30"
                      >
                        <FaExternalLinkAlt />
                        arXiv
                      </motion.a>
                    )}
                    
                    {publication.githubUrl && (
                      <motion.a
                        href={publication.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg text-sm font-medium hover:bg-black transition-all duration-300 border border-gray-700"
                      >
                        <FaExternalLinkAlt />
                        Code Repository
                      </motion.a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Publications;