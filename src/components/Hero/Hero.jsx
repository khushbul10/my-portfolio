import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

// New imports for the official package
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim"; // or loadFull if you need more features

import profile from "../../assets/profile.jpg";
import resume from "../../assets/resume.pdf";

export default function Hero() {
  const [init, setInit] = useState(false);

  // This useEffect will run only once to initialize the particles engine
  useEffect(() => {
    initParticlesEngine(async (engine) => {
      // You can load the slim preset (smaller) or full preset
      await loadSlim(engine);
      // or await loadFull(engine);
    }).then(() => {
      setInit(true);
    });
  }, []);

  const { ref, inView } = useInView({
    triggerOnce: false,
    threshold: 0.2,
  });

  const fadeUp = (delay = 0) => ({
    initial: { y: 40, opacity: 0 },
    animate: inView ? { y: 0, opacity: 1 } : { y: 40, opacity: 0 },
    transition: { delay, duration: 0.7, ease: "easeOut" },
  });

  // The particles options are the same as before
  const particleOptions = {
    background: { color: { value: "transparent" } },
    fpsLimit: 60,
    particles: {
      color: { value: "#a855f7" },
      links: {
        enable: true,
        color: "#ec4899",
        distance: 150,
        opacity: 0.4,
      },
      move: { enable: true, speed: 1, outModes: "out" },
      size: { value: { min: 1, max: 3 } },
      opacity: { value: 0.6 },
      number: { value: 70 },
    },
    interactivity: {
      events: { onHover: { enable: true, mode: "repulse" } },
      modes: { repulse: { distance: 120 } },
    },
    detectRetina: true,
  };

  return (
    <section
      ref={ref}
      id="home"
      className=" relative pt-20 flex flex-col-reverse md:flex-row items-center justify-center px-6 md:px-12 text-white min-h-screen overflow-hidden "
    >
      {/* Conditionally render Particles after the engine is initialized */}
      {/* {init && (
        <Particles
          id="tsparticles"
          options={particleOptions}
          className="absolute inset-0 z-0"
        //   className="absolute inset-0 z-0 !bg-transparent"
        />
      )} */}

      {/* Left Side: Text (with z-10 to stay on top) */}
      <motion.div {...fadeUp(0)} className="text-center md:text-left z-10 max-w-lg">
        <motion.h2 {...fadeUp(0.1)} className="text-lg text-gray-400 mb-2 tracking-widest">
          Hi, I’m
        </motion.h2>
        <motion.h1
          {...fadeUp(0.2)}
          className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent"
        >
          Khushbul Alam
        </motion.h1>
        <motion.p {...fadeUp(0.3)} className="mt-4 text-gray-300 max-w-xl">
          A passionate <span className="text-purple-400">Frontend Developer</span> creating sleek, responsive, and interactive web experiences.
        </motion.p>
        <motion.div {...fadeUp(0.4)} className="mt-6 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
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

      {/* Right Side: Profile Image (with z-10 to stay on top) */}
      <motion.div {...fadeUp(0.5)} className="mb-8 md:mb-0 z-10">
        <div
          className="relative w-48 h-48 md:w-64 md:h-64 rounded-full border-4 border-purple-500 overflow-hidden 
                     shadow-[0_0_30px_rgba(168,85,247,0.5)] hover:shadow-[0_0_50px_rgba(236,72,153,0.8)] 
                     transition duration-500"
        >
          <img src={profile} alt="Profile" className="w-full h-full object-cover" />
        </div>
      </motion.div>
    </section>
  );
}