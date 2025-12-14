// import { EXPERIENCES, COURSES, PUBLICATIONS } from "../constants";
// import { motion, AnimatePresence } from "framer-motion";
// import { useInView } from "react-intersection-observer";
// import { FaExternalLinkAlt, FaFilePdf, FaBook, FaUniversity, FaChevronLeft, FaChevronRight, FaFileDownload, FaCertificate,FaDownload, 
//   FaMousePointer,FaImage,FaEye  } from "react-icons/fa";
// import { useState } from "react";

// const Experience = () => {
//   const [ref, inView] = useInView({
//     triggerOnce: false,
//     threshold: 0.1,
//   });

//   const [coursesRef, coursesInView] = useInView({
//     triggerOnce: false,
//     threshold: 0.1,
//   });

//   const [publicationsRef, publicationsInView] = useInView({
//     triggerOnce: false,
//     threshold: 0.1,
//   });

//   // Certificate carousel state
//   const [currentCertIndex, setCurrentCertIndex] = useState(0);
//   const [certDirection, setCertDirection] = useState(0);

//   // Filter courses that have certificates
//   const certifiedCourses = COURSES.filter(course => course.certificateUrl);

//   const containerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.1,
//         delayChildren: 0.2,
//       }
//     }
//   };

//   const itemVariants = {
//     hidden: { opacity: 0, x: -20 },
//     visible: {
//       opacity: 1,
//       x: 0,
//       transition: {
//         duration: 0.5,
//       }
//     }
//   };

//   const coursesContainerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.1,
//         delayChildren: 0.1,
//       }
//     }
//   };

//   const courseItemVariants = {
//     hidden: { opacity: 0, y: 10 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: {
//         duration: 0.4,
//       }
//     }
//   };

//   const publicationsContainerVariants = {
//     hidden: { opacity: 0 },
//     visible: {
//       opacity: 1,
//       transition: {
//         staggerChildren: 0.15,
//         delayChildren: 0.2,
//       }
//     }
//   };

//   const publicationItemVariants = {
//     hidden: { opacity: 0, x: -30 },
//     visible: {
//       opacity: 1,
//       x: 0,
//       transition: {
//         duration: 0.6,
//         ease: "easeOut"
//       }
//     }
//   };

//   // Certificate carousel handlers
//   const nextCert = () => {
//     setCertDirection(1);
//     setCurrentCertIndex((prev) => 
//       prev === certifiedCourses.length - 1 ? 0 : prev + 1
//     );
//   };

//   const prevCert = () => {
//     setCertDirection(-1);
//     setCurrentCertIndex((prev) => 
//       prev === 0 ? certifiedCourses.length - 1 : prev - 1
//     );
//   };

//   const goToCert = (index) => {
//     setCertDirection(index > currentCertIndex ? 1 : -1);
//     setCurrentCertIndex(index);
//   };

//   // Certificate carousel animation variants
//   const certCarouselVariants = {
//     enter: (direction) => ({
//       x: direction > 0 ? 100 : -100,
//       opacity: 0,
//     }),
//     center: {
//       x: 0,
//       opacity: 1,
//     },
//     exit: (direction) => ({
//       x: direction < 0 ? 100 : -100,
//       opacity: 0,
//     }),
//   };

//   return (
//     <div className="border-b border-purple-900 pb-4">
//       <h2 className="my-10 text-center text-3xl lg:text-4xl font-thin">
//         <motion.span
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.5 }}
//         >
//           Experiences
//         </motion.span>
//       </h2>
//       <motion.div
//         ref={ref}
//         variants={containerVariants}
//         initial="hidden"
//         animate={inView ? "visible" : "hidden"}
//       >
//         {EXPERIENCES.map((experience, index) => (
//           <motion.div
//             key={index}
//             variants={itemVariants}
//             className="mb-8 flex flex-wrap lg:justify-center"
//           >
//             <div className="w-full lg:w-1/4">
//               <p className="mb-2 text-sm text-neutral-400">{experience.year}</p>
//             </div>
//             <div className="w-full max-w-xl lg:w-3/4">
//               <h6 className="mb-2 font-semibold">
//                 {experience.role} -{" "}
//                 <span className="text-sm text-purple-400">{experience.company}</span>
//               </h6>
//               <ul className="mb-4 text-neutral-400 tracking-tighter space-y-2">
//                 {experience.description.map((point, pointIndex) => (
//                   <motion.li
//                     key={pointIndex}
//                     initial={{ opacity: 0, x: -10 }}
//                     animate={inView ? { opacity: 1, x: 0 } : {}}
//                     transition={{ delay: 0.2 + pointIndex * 0.05 }}
//                     className="flex items-start"
//                   >
//                     <span className="text-purple-400 mr-2 mt-1">•</span>
//                     <span>{point}</span>
//                   </motion.li>
//                 ))}
//               </ul>
//               <div className="flex flex-wrap gap-2 mt-4">
//                 {experience.technologies.map((tech, i) => (
//                   <motion.span
//                     key={i}
//                     initial={{ opacity: 0, scale: 0.8 }}
//                     animate={inView ? { opacity: 1, scale: 1 } : {}}
//                     transition={{ delay: 0.3 + i * 0.05, duration: 0.3 }}
//                     whileHover={{ scale: 1.1 }}
//                     className="bg-gradient-to-r from-pink-200 to-purple-500 px-3 py-1 rounded-full text-black text-sm"
//                   >
//                     {tech}
//                   </motion.span>
//                 ))}
//               </div>
//             </div>
//           </motion.div>
//         ))}
//       </motion.div>

//       {/* Courses Section */}
//       <div className="mt-20">
//   <h2 className="my-10 text-center text-3xl lg:text-4xl font-thin">
//     <motion.span
//       initial={{ opacity: 0, y: -20 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.5 }}
//     >
//       Courses & Certifications
//     </motion.span>
//   </h2>
  
//   {/* Certificate Carousel */}
//   {certifiedCourses.length > 0 && (
//     <div className="mb-16 max-w-4xl mx-auto px-4">
//       <div className="flex items-center justify-between mb-6">
//         <h3 className="text-2xl font-bold text-white flex items-center gap-2">
//           <FaCertificate className="text-yellow-400 " />
//           Certificate Gallery
//         </h3>
//         <div className="flex items-center gap-4">
//           <span className="text-sm text-neutral-400">
//             {currentCertIndex + 1} / {certifiedCourses.length}
//           </span>
//           <div className="flex gap-2">
//             <motion.button
//               onClick={prevCert}
//               whileHover={{ scale: 1.1 }}
//               whileTap={{ scale: 0.9 }}
//               className="p-3 rounded-full bg-gray-800 hover:bg-gray-700 transition-colors"
//             >
//               <FaChevronLeft className="text-white" />
//             </motion.button>
//             <motion.button
//               onClick={nextCert}
//               whileHover={{ scale: 1.1 }}
//               whileTap={{ scale: 0.9 }}
//               className="p-3 rounded-full bg-gray-800 hover:bg-gray-700 transition-colors"
//             >
//               <FaChevronRight className="text-white" />
//             </motion.button>
//           </div>
//         </div>
//       </div>

//       <div className="relative overflow-hidden rounded-2xl border border-purple-900/50 bg-gradient-to-br from-gray-900/50 to-black/50 p-4 md:p-8">
//         <AnimatePresence initial={false} custom={certDirection} mode="wait">
//           <motion.div
//             key={currentCertIndex}
//             custom={certDirection}
//             variants={certCarouselVariants}
//             initial="enter"
//             animate="center"
//             exit="exit"
//             transition={{
//               x: { type: "spring", stiffness: 300, damping: 30 },
//               opacity: { duration: 0.2 }
//             }}
//             className="flex flex-col lg:flex-row gap-8 items-center"
//           >
//             <div className="flex-1">
//               <h4 className="text-xl font-bold text-white mb-3">
//                 {certifiedCourses[currentCertIndex].name}
//               </h4>
//               <div className="flex items-center gap-3 mb-4">
//                 <span className="text-purple-400 font-medium">
//                   {certifiedCourses[currentCertIndex].platform}
//                 </span>
//                 <span className="text-neutral-400 text-sm">
//                   {certifiedCourses[currentCertIndex].year}
//                 </span>
//               </div>
//               <p className="text-neutral-300 mb-6">
//                 {certifiedCourses[currentCertIndex].description}
//               </p>
//               <div className="flex flex-wrap gap-2 mb-6">
//                 {certifiedCourses[currentCertIndex].skills?.map((skill, i) => (
//                   <span
//                     key={i}
//                     className="px-3 py-1 bg-purple-900/30 text-purple-300 rounded-full text-sm"
//                   >
//                     {skill}
//                   </span>
//                 ))}
//               </div>
//               <div className="flex flex-wrap gap-4">
//                 <motion.a
//                   href={certifiedCourses[currentCertIndex].pdfUrl}
//                   download={`${certifiedCourses[currentCertIndex].name.replace(/\s+/g, '_')}_Certificate.pdf`}
//                   whileHover={{ scale: 1.05 }}
//                   whileTap={{ scale: 0.95 }}
//                   className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-medium hover:shadow-xl hover:shadow-purple-500/30 transition-all duration-300"
//                 >
//                   <FaFileDownload />
//                   Download PDF
//                 </motion.a>
                
//                 {certifiedCourses[currentCertIndex].certificateUrl && (
//                   <motion.a
//                     href={certifiedCourses[currentCertIndex].certificateUrl}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     whileHover={{ scale: 1.05 }}
//                     whileTap={{ scale: 0.95 }}
//                     className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-gray-700 to-gray-800 text-white rounded-lg font-medium hover:shadow-xl hover:shadow-gray-500/30 transition-all duration-300"
//                   >
//                     <FaExternalLinkAlt />
//                     View Online
//                   </motion.a>
//                 )}
//               </div>
//             </div>
            
//             {/* Certificate Preview Section */}
//             <div className="flex-1">
//             <div className="relative h-[400px] rounded-xl overflow-hidden border-2 border-purple-700/50 group">
//                 {/* Preview overlay */}
//                 <div className="absolute inset-0 bg-gradient-to-br from-purple-900/90 to-pink-900/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10">
//                 <motion.a
//                     href={certifiedCourses[currentCertIndex].pdfUrl}
//                     download={`${certifiedCourses[currentCertIndex].name.replace(/\s+/g, '_')}_Certificate.pdf`}
//                     whileHover={{ scale: 1.05 }}
//                     whileTap={{ scale: 0.95 }}
//                     className="inline-flex items-center gap-2 px-8 py-4 bg-white text-purple-900 rounded-lg font-bold text-lg shadow-2xl"
//                 >
//                     <FaDownload />
//                     Download Certificate
//                 </motion.a>
//                 </div>
                
//                 {/* Certificate Preview - Fixed container */}
//                 <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-purple-900/20 via-gray-900 to-pink-900/20">
//                 {certifiedCourses[currentCertIndex].previewUrl ? (
//                     // If you have preview images
//                     <div className="w-full h-full flex items-center justify-center p-4">
//                     <img 
//                         src={certifiedCourses[currentCertIndex].previewUrl}
//                         alt={`${certifiedCourses[currentCertIndex].name} Preview`}
//                         className="max-w-full max-h-full object-contain"
//                         style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
//                     />
//                     <div className="absolute bottom-4 right-4 bg-black/70 text-white px-3 py-1 rounded-lg text-sm">
//                         Preview
//                     </div>
//                     </div>
//                 ) : (
//                     // Fallback preview design
//                     <div className="w-full h-full flex flex-col items-center justify-center p-8">
//                     <div className="relative w-full max-w-md">
//                         {/* Certificate Border Design */}
//                         <div className="absolute -inset-4 border-2 border-purple-500/30 rounded-xl rotate-6"></div>
//                         <div className="absolute -inset-2 border border-pink-500/20 rounded-xl -rotate-3"></div>
                        
//                         {/* Certificate Content */}
//                         <div className="relative bg-gradient-to-b from-gray-800/50 to-black/50 rounded-lg p-6 border border-purple-700/30 backdrop-blur-sm">
//                         <div className="flex items-center justify-center mb-6">
//                             <FaCertificate className="text-4xl text-yellow-400 mr-3" />
//                             <span className="text-xl font-bold text-white">Certificate of Completion</span>
//                         </div>
                        
//                         <h4 className="text-center text-white font-semibold text-lg mb-2 line-clamp-2">
//                             {certifiedCourses[currentCertIndex].name}
//                         </h4>
                        
//                         <div className="text-center mb-4">
//                             <p className="text-neutral-300 text-sm mb-1">
//                             {certifiedCourses[currentCertIndex].platform}
//                             </p>
//                             <p className="text-neutral-400 text-xs">
//                             Issued {certifiedCourses[currentCertIndex].year}
//                             </p>
//                         </div>
                        
//                         {/* Signature line */}
//                         <div className="mt-6 pt-4 border-t border-gray-700">
//                             <div className="flex justify-between items-center">
//                             <div>
//                                 <div className="w-24 h-0.5 bg-gray-600 mb-1"></div>
//                                 <p className="text-xs text-neutral-400">Authorized Signature</p>
//                             </div>
//                             <div className="text-right">
//                                 <div className="w-24 h-0.5 bg-gray-600 mb-1 ml-auto"></div>
//                                 <p className="text-xs text-neutral-400">Date Issued</p>
//                             </div>
//                             </div>
//                         </div>
//                         </div>
//                     </div>
                    
//                     {/* Click Instruction */}
//                     <div className="mt-6 text-center">
//                         <p className="text-neutral-300 text-sm flex items-center justify-center gap-2">
//                         <FaCertificate className="text-purple-400" />
//                         <span className="text-purple-300 font-medium">Hover to download</span>
//                         <span className="text-neutral-400">or click buttons below</span>
//                         </p>
//                     </div>
//                     </div>
//                 )}
//                 </div>
                
//                 {/* Download Badge */}
//                 <div className="absolute top-4 right-4">
//                 <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1">
//                     <FaDownload className="text-xs" />
//                     PDF
//                 </div>
//                 </div>
//             </div>
            
            
//             </div>
//           </motion.div>
//         </AnimatePresence>

//         {/* Dots indicator */}
//         <div className="flex justify-center gap-2 mt-8">
//           {certifiedCourses.map((_, index) => (
//             <button
//               key={index}
//               onClick={() => goToCert(index)}
//               className={`w-2 h-2 rounded-full transition-all duration-300 ${
//                 index === currentCertIndex 
//                   ? 'w-8 bg-purple-500' 
//                   : 'bg-gray-600 hover:bg-gray-500'
//               }`}
//             />
//           ))}
//         </div>
//       </div>
//     </div>
//   )}
// </div>

//       {/* Publications Section */}
//      <div className="mt-20">
//   <h2 className="my-10 text-center text-3xl lg:text-4xl font-thin">
//     <motion.span
//       initial={{ opacity: 0, y: -20 }}
//       animate={{ opacity: 1, y: 0 }}
//       transition={{ duration: 0.5 }}
//     >
//       Research Publications
//     </motion.span>
//   </h2>
  
//   <motion.div
//     ref={publicationsRef}
//     variants={publicationsContainerVariants}
//     initial="hidden"
//     animate={publicationsInView ? "visible" : "hidden"}
//     className="max-w-6xl mx-auto"
//   >
//     <div className="space-y-8">
//       {PUBLICATIONS.map((publication, index) => (
//         <motion.div
//           key={index}
//           variants={publicationItemVariants}
//           className="bg-gradient-to-br from-gray-900/50 to-black/50 border border-purple-900/30 rounded-xl p-6 hover:border-purple-500/30 transition-all duration-300"
//           whileHover={{ 
//             x: 5,
//             boxShadow: "0 10px 30px -15px rgba(168, 85, 247, 0.3)"
//           }}
//         >
//           <div className="flex flex-col lg:flex-row lg:items-start gap-6">
//             {/* Publication Icon/Badge */}
//             <div className="flex-shrink-0">
//               <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-purple-900/50 to-pink-900/50 flex items-center justify-center border border-purple-700/30">
//                 {publication.type === 'journal' ? (
//                   <FaBook className="text-2xl text-purple-300" />
//                 ) : publication.type === 'conference' ? (
//                   <FaUniversity className="text-2xl text-pink-300" />
//                 ) : (
//                   <FaFilePdf className="text-2xl text-purple-300" />
//                 )}
//               </div>
//               <div className="mt-2 text-center">
//                 <span className="px-2 py-1 text-xs bg-purple-900/30 text-purple-300 rounded">
//                   {publication.type === 'journal' ? 'Journal' : 
//                    publication.type === 'conference' ? 'Conference' : 'Paper'}
//                 </span>
//               </div>
              
//               {/* Certificate Badge */}
//               {(publication.certificateUrl || publication.awardUrl) && (
//                 <div className="mt-3 text-center">
//                   <div className="w-8 h-8 rounded-full bg-gradient-to-r from-yellow-600 to-yellow-400 flex items-center justify-center mx-auto border border-yellow-500/50">
//                     <FaCertificate className="text-sm text-white" />
//                   </div>
//                   <span className="text-xs text-yellow-300 mt-1">Certified</span>
//                 </div>
//               )}
//             </div>

//             {/* Publication Content */}
//             <div className="flex-1">
//               <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
//                 <div>
//                   <h3 className="text-xl font-bold text-white mb-2">
//                     {publication.title}
//                   </h3>
                  
//                   <div className="flex flex-wrap items-center gap-3 mb-4">
//                     <div className="flex items-center gap-2">
//                       <span className="text-sm text-purple-400 font-medium">
//                         {publication.authors}
//                       </span>
//                       {publication.year && (
//                         <>
//                           <span className="text-gray-500">•</span>
//                           <span className="text-sm text-neutral-400">
//                             {publication.year}
//                           </span>
//                         </>
//                       )}
//                     </div>
//                   </div>
                  
//                   <p className="text-neutral-300 mb-4">
//                     {publication.journal || publication.conference}
//                     {publication.volume && publication.issue && (
//                       <span className="text-neutral-400">
//                         , Vol. {publication.volume}, No. {publication.issue}
//                       </span>
//                     )}
//                     {publication.pages && (
//                       <span className="text-neutral-400">
//                         , pp. {publication.pages}
//                       </span>
//                     )}
//                     {publication.doi && (
//                       <span className="text-neutral-400 text-wrap text-sm">
//                         , DOI: {publication.doi}
//                       </span>
//                     )}
//                   </p>
                  
//                   {publication.abstract && (
//                     <details className="mb-4">
//                       <summary className="cursor-pointer text-purple-400 hover:text-purple-300 font-medium">
//                         Abstract
//                       </summary>
//                       <p className="mt-2 text-neutral-400 text-sm leading-relaxed">
//                         {publication.abstract}
//                       </p>
//                     </details>
//                   )}
                  
//                   {publication.keywords && publication.keywords.length > 0 && (
//                     <div className="flex flex-wrap gap-2 mb-6">
//                       {publication.keywords.map((keyword, i) => (
//                         <span
//                           key={i}
//                           className="px-3 py-1 bg-gradient-to-r from-purple-900/20 to-pink-900/20 text-purple-300 rounded-full text-xs border border-purple-700/30"
//                         >
//                           {keyword}
//                         </span>
//                       ))}
//                     </div>
//                   )}
//                 </div>
                
//                 {/* Impact Metrics & Certificate Status */}
//                 <div className="flex flex-col gap-3">
//                   {publication.citations && (
//                     <div className="flex-shrink-0">
//                       <div className="bg-gradient-to-br from-purple-900/20 to-black/50 rounded-lg p-4 border border-purple-700/20">
//                         <div className="text-center">
//                           <div className="text-2xl font-bold text-white mb-1">
//                             {publication.citations}
//                           </div>
//                           <div className="text-sm text-neutral-400">
//                             Citations
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   )}
                  
//                   {/* Certificate Status */}
//                   {(publication.certificateUrl || publication.awardUrl) && (
//                     <div className="flex-shrink-0">
//                       <div className="bg-gradient-to-br from-yellow-900/20 to-black/50 rounded-lg p-3 border border-yellow-700/20">
//                         <div className="text-center">
//                           <FaCertificate className="text-lg text-yellow-400 mb-1 mx-auto" />
//                           <div className="text-xs text-yellow-300 font-medium">
//                             Certificate Available
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   )}
//                 </div>
//               </div>
              
//               {/* Action Buttons */}
//               <div className="flex flex-wrap gap-3 pt-4 border-t border-purple-900/30">
//                 {publication.pdfUrl && (
//                   <>
//                     {/* Download Paper PDF Button */}
//                     <motion.a
//                       href={publication.pdfUrl}
//                       download={`${publication.title.replace(/\s+/g, '_')}_Paper.pdf`}
//                       whileHover={{ scale: 1.05 }}
//                       whileTap={{ scale: 0.95 }}
//                       className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-900 to-purple-300 hover:from-purple-700 hover:to-purple-900 text-white font-medium text-sm transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-900/30 group"
//                     >
//                       <FaFileDownload className="transition-transform duration-300 group-hover:scale-110" />
//                       Download Paper
//                     </motion.a>
                    
//                     {/* View PDF Button */}
//                     <motion.a
//                       href={publication.pdfUrl}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       whileHover={{ scale: 1.05 }}
//                       whileTap={{ scale: 0.95 }}
//                       className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-700 to-purple-900 text-white rounded-lg text-sm font-medium hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300"
//                     >
//                       <FaFilePdf />
//                       View Paper
//                     </motion.a>
//                   </>
//                 )}
                
//                 {/* CERTIFICATE DOWNLOAD BUTTON */}
//                 {(publication.certificateUrl || publication.awardUrl) && (
//                   <motion.a
//                     href={publication.certificateUrl || publication.awardUrl}
//                     download={`${publication.title.replace(/\s+/g, '_')}_Certificate.pdf`}
//                     whileHover={{ scale: 1.05 }}
//                     whileTap={{ scale: 0.95 }}
//                     className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-yellow-700 to-yellow-900 text-white rounded-lg text-sm font-medium hover:shadow-lg hover:shadow-yellow-500/20 transition-all duration-300 group"
//                   >
//                     <FaCertificate className="group-hover:rotate-12 transition-transform duration-300" />
//                     Download Certificate
//                   </motion.a>
//                 )}
                
//                 {publication.doiUrl && (
//                   <motion.a
//                     href={publication.doiUrl}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     whileHover={{ scale: 1.05 }}
//                     whileTap={{ scale: 0.95 }}
//                     className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-lg text-sm font-medium hover:bg-gray-700 transition-all duration-300"
//                   >
//                     <FaExternalLinkAlt />
//                     DOI Link
//                   </motion.a>
//                 )}
                
//                 {publication.arxivUrl && (
//                   <motion.a
//                     href={publication.arxivUrl}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     whileHover={{ scale: 1.05 }}
//                     whileTap={{ scale: 0.95 }}
//                     className="flex items-center gap-2 px-4 py-2 bg-orange-800/30 text-orange-300 rounded-lg text-sm font-medium hover:bg-orange-800/50 transition-all duration-300 border border-orange-700/30"
//                   >
//                     <FaExternalLinkAlt />
//                     arXiv
//                   </motion.a>
//                 )}
                
//                 {publication.githubUrl && (
//                   <motion.a
//                     href={publication.githubUrl}
//                     target="_blank"
//                     rel="noopener noreferrer"
//                     whileHover={{ scale: 1.05 }}
//                     whileTap={{ scale: 0.95 }}
//                     className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg text-sm font-medium hover:bg-black transition-all duration-300 border border-gray-700"
//                   >
//                     <FaExternalLinkAlt />
//                     Code Repository
//                   </motion.a>
//                 )}
//               </div>
//             </div>
//           </div>
//         </motion.div>
//       ))}
//     </div>
//   </motion.div>
// </div>
//     </div>
//   );
// };

// export default Experience;


import ExperienceComponent from "./ExperienceComponent";
import CoursesAndCertifications from "./CoursesAndCertifications";
import Publications from "./Publications";

const Experience = () => {
  return (
    <div>
      <ExperienceComponent />
      <CoursesAndCertifications />
      <Publications />
    </div>
  );
};

export default Experience;