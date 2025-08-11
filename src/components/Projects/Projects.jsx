import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Projects() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // Parallax for glow orbs
  const yGlow1 = useTransform(scrollYProgress, [0, 1], [-50, 50]);
  const yGlow2 = useTransform(scrollYProgress, [0, 1], [50, -50]);

  const projects = [
    {
      name: "Portfolio Website",
      img: "https://via.placeholder.com/400x250",
      stack: ["React", "Tailwind CSS", "Framer Motion"],
      live: "#",
      github: "#",
      description:
        "A sleek, fully responsive personal portfolio showcasing my work, skills, and contact details.",
    },
    {
      name: "E-Commerce App",
      img: "https://via.placeholder.com/400x250",
      stack: ["MERN Stack", "Stripe API", "Redux"],
      live: "#",
      github: "#",
      description:
        "A full-stack e-commerce platform with authentication, payments, and product management.",
    },
    {
      name: "Chat Application",
      img: "https://via.placeholder.com/400x250",
      stack: ["Node.js", "Socket.io", "Express"],
      live: "#",
      github: "#",
      description:
        "A real-time chat app with private messaging, group chats, and typing indicators.",
    },
  ];

  return (
    <section
      ref={ref}
      id="projects"
      className="py-20 text-white relative overflow-hidden"
    >
      {/* Parallax Glow Orbs */}
      <motion.div
        style={{ y: yGlow1 }}
        className="absolute -top-32 left-0 w-[300px] h-[300px] bg-purple-600/20 rounded-full blur-[180px]"
      ></motion.div>
      <motion.div
        style={{ y: yGlow2 }}
        className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-pink-500/20 rounded-full blur-[180px]"
      ></motion.div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Title */}
        <motion.h2
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.2 }} // Animate every time
          className="text-4xl md:text-5xl font-bold text-center mb-12"
        >
          <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
            Projects
          </span>
        </motion.h2>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-3 gap-10">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }} // Repeat on scroll
              transition={{
                duration: 0.7,
                delay: idx * 0.1,
                ease: "easeOut",
              }}
              whileHover={{
                scale: 1.05,
                boxShadow: "0px 12px 40px rgba(168, 85, 247, 0.35)",
              }}
              transition={{
                type: "spring",
                stiffness: 150,
                damping: 20,
              }}
              style={{ willChange: "transform" }}
              className="bg-gray-800/40 backdrop-blur-[1px] rounded-xl overflow-hidden shadow-lg border-3 border-gray-700/50 hover:border-purple-500/50 transition-all duration-500 ease-out"
            >
              <motion.img
                src={project.img}
                alt={project.name}
                className="w-full h-48 object-cover"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{project.name}</h3>
                <p className="text-gray-400 text-sm mb-4">{project.description}</p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.stack.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex justify-between">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-purple-400 hover:text-purple-300 transition"
                  >
                    Live Demo →
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-gray-400 hover:text-gray-300 transition"
                  >
                    GitHub Repo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
