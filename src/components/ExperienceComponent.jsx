import { EXPERIENCES } from "../constants";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const ExperienceComponent = () => {
  const [ref, inView] = useInView({
    triggerOnce: false,
    threshold: 0.1,
  });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.5,
      }
    }
  };

  return (
    <div className="border-b border-purple-900 pb-4">
      <h2 className="my-10 text-center text-3xl lg:text-4xl font-thin">
        <motion.span
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Experiences
        </motion.span>
      </h2>
      <motion.div
        ref={ref}
        variants={containerVariants}
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        {EXPERIENCES.map((experience, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className="mb-8 flex flex-wrap lg:justify-center"
          >
            <div className="w-full lg:w-1/4">
              <p className="mb-2 text-sm text-neutral-400">{experience.year}</p>
            </div>
            <div className="w-full max-w-xl lg:w-3/4">
              <h6 className="mb-2 font-semibold">
                {experience.role} -{" "}
                <span className="text-sm text-purple-400">{experience.company}</span>
              </h6>
              <ul className="mb-4 text-neutral-400 tracking-tighter space-y-2">
                {experience.description.map((point, pointIndex) => (
                  <motion.li
                    key={pointIndex}
                    initial={{ opacity: 0, x: -10 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.2 + pointIndex * 0.05 }}
                    className="flex items-start text-justify"
                  >
                    <span className="text-purple-400 mr-2 mt-1">•</span>
                    <span>{point}</span>
                  </motion.li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-2 mt-4">
                {experience.technologies.map((tech, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.3 + i * 0.05, duration: 0.3 }}
                    whileHover={{ scale: 1.1 }}
                    className="bg-gradient-to-r from-pink-200 to-purple-500 px-3 py-1 rounded-full text-black text-sm "
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default ExperienceComponent;