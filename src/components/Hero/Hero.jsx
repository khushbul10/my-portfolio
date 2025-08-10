import { motion } from "framer-motion";
import profile from "../../assets/profile.jpg"; // replace with your profile image
import resume from "../../assets/resume.pdf"; // replace with your resume file

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex flex-col-reverse md:flex-row items-center justify-center px-6 md:px-12 bg-gradient-to-b from-black via-gray-900 to-black text-white relative overflow-hidden"
    >
      {/* Background Glow Effect */}
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-purple-600/30 rounded-full blur-[200px]"></div>
      <div className="absolute top-40 right-0 w-[400px] h-[400px] bg-pink-500/20 rounded-full blur-[200px]"></div>

      {/* Left Side: Text */}
      <motion.div
        initial={{ x: -50, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="text-center md:text-left z-10"
      >
        <motion.h2
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="text-lg text-gray-400 mb-2 tracking-widest"
        >
          Hi, I’m
        </motion.h2>

        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent"
        >
          John Doe
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-4 text-gray-300 max-w-xl"
        >
          A passionate <span className="text-purple-400">Frontend Developer</span> creating
          sleek, responsive, and interactive web experiences with modern tools and
          frameworks.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-6 flex flex-col sm:flex-row gap-4 justify-center md:justify-start"
        >
          <a
            href={resume}
            download
            className="px-6 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 hover:opacity-90 transition font-medium shadow-lg"
          >
            Download Resume
          </a>
          <a
            href="#contact"
            className="px-6 py-3 rounded-lg border border-purple-400 hover:bg-purple-500/10 transition font-medium shadow-lg"
          >
            Contact Me
          </a>
        </motion.div>
      </motion.div>

      {/* Right Side: Profile Image */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="mb-8 md:mb-0 z-10"
      >
        <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full border-4 border-purple-500 overflow-hidden shadow-[0_0_30px_rgba(168,85,247,0.5)]">
          <img
            src={profile}
            alt="Profile"
            className="w-full h-full object-cover"
          />
        </div>
      </motion.div>
    </section>
  );
}
