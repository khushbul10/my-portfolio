import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import profile from "../../assets/profile.jpg";

// Component for scroll-synced letter-by-letter animation
const ScrollSyncedText = ({ text }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["0.8 1", "0.2 0"], // start reveal when 80% in view
  });

  // Brightness change from dim to bright
  const color = useTransform(
    scrollYProgress,
    [0, 1],
    ["rgba(255,255,255,0.4)", "rgba(255,255,255,1)"]
  );
  const opacity = useTransform(scrollYProgress, [0, 1], [0.2, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [20, 0]); // smooth rise

  const letters = text.split("");

  return (
    <span ref={ref} className="inline-block">
      {letters.map((letter, i) => (
        <motion.span
          key={i}
          style={{
            color,
            opacity,
            y,
          }}
          transition={{
            delay: i * 0.03, // letter delay
            type: "tween",
            ease: "easeOut",
          }}
          className="inline-block"
        >
          {letter === " " ? "\u00A0" : letter}
        </motion.span>
      ))}
    </span>
  );
};

export default function About() {
  return (
    <section id="about" className="py-20 text-white relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute -top-32 left-0 w-[300px] h-[300px] bg-purple-600/30 rounded-full blur-[180px]"></div>
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-pink-500/20 rounded-full blur-[180px]"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Title */}
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
            About Me
          </span>
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex justify-center"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="relative w-60 h-60 rounded-2xl overflow-hidden border border-purple-500/50"
            >
              <img
                src={profile}
                alt="About"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </motion.div>

          {/* Scroll synced paragraphs */}
          <div className="space-y-4">
            <p className="text-gray-300 leading-relaxed">
              <ScrollSyncedText text="My programming journey began with curiosity for how websites work. Over time, I discovered a passion for crafting visually stunning and user-friendly interfaces." />
            </p>
            <p className="text-gray-300 leading-relaxed">
              <ScrollSyncedText text="I thrive in creating seamless user experiences, writing clean code, and staying up to date with the latest trends in modern web development." />
            </p>
            <p className="text-gray-300 leading-relaxed">
              <ScrollSyncedText text="When I’m not coding, I enjoy photography, cycling, and exploring new technologies." />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
