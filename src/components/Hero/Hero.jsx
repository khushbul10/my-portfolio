import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";

import profile from "../../assets/profile.jpg";
import resume from "../../assets/resume.pdf";

export default function Hero() {
  const [count, setCount] = useState(3);
  const [showHero, setShowHero] = useState(false);

  const { ref, inView } = useInView({
    triggerOnce: false,
    threshold: 0.2,
  });

  // Countdown logic
  useEffect(() => {
    if (count > 0) {
      const timer = setTimeout(() => setCount(count - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      // Delay slightly so fade-out animation completes
      setTimeout(() => setShowHero(true), 600);
    }
  }, [count]);

  const fadeFromLeft = (delay = 0) => ({
    initial: { x: -100, opacity: 0 },
    animate: inView ? { x: 0, opacity: 1 } : { x: -100, opacity: 0 },
    transition: { delay, duration: 0.7, ease: "easeOut" },
  });

  const fadeFromRight = (delay = 0) => ({
    initial: { x: 100, opacity: 0 },
    animate: inView ? { x: 0, opacity: 1 } : { x: 100, opacity: 0 },
    transition: { delay, duration: 0.7, ease: "easeOut" },
  });

  return (
    <section
      ref={ref}
      id="home"
      className="max-w-6xl mx-auto relative pt-20 md:pb-20 flex flex-col-reverse md:flex-row items-center justify-between px-6 md:px-12 text-white overflow-hidden min-h-screen"
    >
      {/* Countdown overlay */}
      <AnimatePresence>
        {!showHero && (
          <motion.div
            key="countdown-bg"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0 flex items-center justify-center  z-50"
          >
            <AnimatePresence mode="wait">
              {count > 0 && (
                <motion.span
                  key={count}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{
                    scale: [1, 1.3, 1], // Pulse effect
                    opacity: 1,
                  }}
                  exit={{
                    scale: 2,
                    opacity: 0,
                    transition: { duration: 0.6, ease: "easeOut" },
                  }}
                  transition={{
                    duration: 0.6,
                    ease: "easeInOut",
                  }}
                  className="text-6xl md:text-8xl font-bold text-purple-400"
                >
                  {count}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      {showHero && (
        <>
          {/* Left Side */}
          <motion.div {...fadeFromLeft(0)} className="text-center md:text-left z-10 max-w-lg">
            <motion.h2 {...fadeFromLeft(0.1)} className="text-lg text-gray-400 mb-2 tracking-widest">
              Hi, I’m
            </motion.h2>
            <motion.h1
              {...fadeFromLeft(0.2)}
              className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent"
            >
              Khushbul Alam
            </motion.h1>
            <motion.p {...fadeFromLeft(0.3)} className="mt-4 text-gray-300 max-w-xl">
              A passionate <span className="text-purple-400">Frontend Developer</span> creating sleek, responsive, and interactive web experiences.
            </motion.p>
            <motion.div {...fadeFromLeft(0.4)} className="mt-6 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <a
                href={resume}
                download
                className="px-6 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 
                       shadow-[0_0_20px_rgba(168,85,247,0.8)] hover:shadow-[0_0_35px_rgba(236,72,153,1)]
                       transition duration-300 font-medium"
              >
                Download Resume
              </a>
              <a
                href="#contact"
                className="px-6 py-3 rounded-lg border border-purple-400 
                       hover:bg-purple-500/10 transition font-medium 
                       shadow-[0_0_15px_rgba(168,85,247,0.6)] hover:shadow-[0_0_25px_rgba(236,72,153,0.9)]"
              >
                Contact Me
              </a>
            </motion.div>
          </motion.div>

          {/* Right Side */}
          <motion.div {...fadeFromRight(0.5)} className="mb-8 md:mb-0 z-10">
            <div
              className="relative w-48 h-48 md:w-64 md:h-64 rounded-full border-4 border-purple-500 overflow-hidden 
                     shadow-[0_0_30px_rgba(168,85,247,0.5)] hover:shadow-[0_0_50px_rgba(236,72,153,0.8)] 
                     transition duration-500"
            >
              <img src={profile} alt="Profile" className="w-full h-full object-cover" />
            </div>
          </motion.div>
        </>
      )}
    </section>
  );
}
