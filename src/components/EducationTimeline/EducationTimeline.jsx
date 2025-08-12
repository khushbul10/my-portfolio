import { motion, useScroll, useSpring } from "framer-motion";
import { FaGraduationCap } from "react-icons/fa";
import { useRef } from "react";

export default function EducationTimeline() {
  const education = [
    {
      year: "2022 - 2026",
      degree: "Bachelor of Science in Computer Science",
      institution: "Jagannath University",
      description:
        "Focused on software engineering, web development, and AI research. Graduated with honors.",
    },
    {
      year: "2018 - 2020",
      degree: "Higher Secondary Certificate",
      institution: "Monipur High School & College",
      description:
        "Specialized in Science stream with strong emphasis on mathematics and physics.",
    },
    {
      year: "2016 - 2018",
      degree: "Secondary School Certificate",
      institution: "Gridakalindia High School",
      description:
        "Completed secondary education with distinction in science subjects.",
    },
  ];

  const timelineRef = useRef(null);

  // Detect scroll progress for the vertical line
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start end", "end end"], // Animation ends when the target's end is at the viewport's end
  });

  // Smooth the animation
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 20,
    restDelta: 0.001,
  });

  return (
    <section className="py-20  text-white">
      <div className="max-w-5xl mx-auto px-6">
        {/* Heading */}
        <motion.h2
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false }}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
        >
          <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
            Education Qualifications
          </span>
        </motion.h2>

        <div ref={timelineRef} className="relative">
          {/* Background vertical line */}
          <div className="absolute left-3.5 top-0 bottom-0 w-1 bg-gray-700 rounded-full"></div>

          {/* The animated vertical line */}
          <motion.div
            style={{
              scaleY: smoothProgress,
              originY: 0, // This is key. The origin is now the top.
            }}
            className="absolute left-3.5 top-0 w-1 h-full bg-purple-500 rounded-full shadow-[0_0_20px_rgba(168,85,247,0.9)]"
          ></motion.div>

          {/* Timeline items */}
          <div className="ml-12 space-y-16">
            {education.map((edu, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                viewport={{ once: false, amount: 0.4 }}
                className="relative group"
              >
                {/* Icon */}
                <div className="absolute -left-[57px] flex items-center justify-center w-12 h-12 rounded-full bg-purple-500 shadow-lg group-hover:shadow-[0_0_20px_rgba(168,85,247,0.9)] transition-all duration-300">
                  <FaGraduationCap size={22} />
                </div>

                {/* Card */}
                <div className="p-6 bg-gray-900/50 backdrop-blur-[1px] rounded-xl border-2 border-white/10 hover:border-purple-500 group-hover:border-purple-500 group-hover:shadow-[0_0_25px_rgba(168,85,247,0.8)] transition-all duration-300">
                  <span className="text-purple-400 font-medium">{edu.year}</span>
                  <h3 className="text-2xl font-bold mt-1">{edu.degree}</h3>
                  <p className="text-gray-400 italic">{edu.institution}</p>
                  <p className="text-gray-300 mt-3">{edu.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}