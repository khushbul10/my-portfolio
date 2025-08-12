import { motion, useScroll, useTransform, animate } from "framer-motion";
import { useRef, useEffect, useState } from "react";

export default function Achievements() {
  const achievements = [
    {
      img: "https://res.cloudinary.com/di9ukzsxb/image/upload/v1754988722/IMG_20250812_144948_jhlfr2.jpg",
      title: "Freedom Remembrance IT Quiz Competition, JnUITS",
      description:
        "Achieved 1st Place in the Freedom Remembrance IT Quiz Competition organized by JnUITS, showcasing exceptional technical knowledge, accuracy.",
      number: 50,
      suffix: "1st Place,",
    },
    {
      img: "https://res.cloudinary.com/di9ukzsxb/image/upload/v1754969068/FB_IMG_1754968661134_ie5fkc.jpg",
      title: "JnU Intra University IT QUIZ COMPETITION",
      description:
        "Secured 2nd Runner-Up position in the JnU Intra-University IT Quiz Competition, demonstrating strong knowledge in technology, problem-solving, and quick thinking under pressure.",
      number: 1,
      suffix: "2nd RUNNER-UP, ",
    },
    
  ];

  const [counts, setCounts] = useState(achievements.map(() => 0));

  useEffect(() => {
    const handleScroll = () => {
      achievements.forEach((ach, idx) => {
        const element = document.getElementById(`achievement-${idx}`);
        if (
          element &&
          element.getBoundingClientRect().top <
            window.innerHeight * 0.85 &&
          counts[idx] === 0 // only animate once
        ) {
          const controls = { val: 0 };

          animate(controls, { val: ach.number }, {
            duration: 1.2,
            type: "spring",
            stiffness: 120,
            damping: 10,
            onUpdate: (latest) => {
              setCounts((prev) => {
                const newCounts = [...prev];
                newCounts[idx] = Math.floor(latest.val);
                return newCounts;
              });
            },
          });
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [counts, achievements]);

  return (
    <section
      id="achievements"
      className="relative py-20 bg-gradient-to-b from-gray-0 via-black/30 to-gray-0 text-white overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute -top-32 -left-32 w-[400px] h-[400px] bg-purple-500/20 rounded-full blur-[200px]"></div>
      <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-pink-500/20 rounded-full blur-[180px]"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.h2
          initial={{ y: 30 }}
          whileInView={{ y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.2 }}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
        >
          <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
            Achievements
          </span>
        </motion.h2>

        <div className="space-y-20">
          {achievements.map((ach, idx) => {
            const cardRef = useRef(null);
            const { scrollYProgress } = useScroll({
              target: cardRef,
              offset: ["start end", "end start"],
            });
            const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

            const reverse = idx % 2 !== 0;

            return (
              <div
                id={`achievement-${idx}`}
                key={idx}
                ref={cardRef}
                className={` bg-white/5 border border-white/10 backdrop-blur-[1px] rounded-2xl p-6 hover:border-purple-500/30 transition-all duration-500 flex flex-col md:flex-row ${
                  reverse ? "md:flex-row-reverse" : ""
                } items-center gap-8`}
              >
                {/* Parallax Image */}
                <motion.div
                  style={{ y }}
                  initial={{ opacity: 0, x: reverse ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                  viewport={{ once: false, amount: 0.3 }}
                  className=" w-full md:w-1/2 overflow-hidden rounded-2xl "
                >
                  <motion.img
                    src={ach.img}
                    alt={ach.title}
                    className="w-full h-full object-cover rounded-2xl"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.6 }}
                  />
                </motion.div>

                {/* Content */}
                <motion.div
                  initial={{ x: reverse ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
                  viewport={{ once: false, amount: 0.3 }}
                  className="w-full md:w-1/2  rounded-2xl p-6  transition-all duration-500"
                >
                  <h3 className="text-2xl font-semibold mb-2">
                    <span className="text-purple-400"> {ach.suffix} </span>
                    {ach.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4">
                    {ach.description}
                  </p>
                  {/* <div className="text-4xl font-bold text-purple-400">
                    {counts[idx]}
                    <span className="text-lg font-medium text-gray-400 ml-1">
                      {ach.suffix}
                    </span>
                  </div> */}
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
