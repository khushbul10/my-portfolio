import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

export default function Projects() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const yGlow1 = useTransform(scrollYProgress, [0, 1], [-50, 50]);
  const yGlow2 = useTransform(scrollYProgress, [0, 1], [50, -50]);

  const projects = [
    {
      name: "BazaarTrack",
      images: [
        "https://res.cloudinary.com/di9ukzsxb/image/upload/v1754966558/Screenshot_15_lbbtjr.png",
        "https://res.cloudinary.com/di9ukzsxb/image/upload/v1757223767/Screenshot_30_bo6ncn.png",
        "https://res.cloudinary.com/di9ukzsxb/image/upload/v1757223778/Screenshot_33_fk4qtv.png",
        "https://res.cloudinary.com/di9ukzsxb/image/upload/v1757223779/Screenshot_32_yl7ozc.png",
        "https://res.cloudinary.com/di9ukzsxb/image/upload/v1757223782/Screenshot_35_umgnd0.png",
        "https://res.cloudinary.com/di9ukzsxb/image/upload/v1757223784/Screenshot_36_pgiri4.png",
        "https://res.cloudinary.com/di9ukzsxb/image/upload/v1757223776/Screenshot_31_ihlsjm.png",
        "https://res.cloudinary.com/di9ukzsxb/image/upload/v1757223785/Screenshot_37_qubobh.png",
      ],
      stack: ["react", "nodejs", "tanstack", "tailwindcss", "firebase", "framer-motion", "mongodb", "jwt"],
      live: "https://bazaar-track-10.web.app/",
      github: "https://github.com/khushbul10/bazaar-track-client",
      description:
        "BazaarTrack is a daily price tracker for local markets, enabling vendors, admins, and users to track, analyze, and manage real-time fresh produce prices while maintaining transparency.",
    },
    {
      name: "Virtual Bookshelf",
      images: [
        "https://res.cloudinary.com/di9ukzsxb/image/upload/v1754965617/Screenshot_9_jnmq1v.png",
        "https://res.cloudinary.com/di9ukzsxb/image/upload/v1754965637/Screenshot_10_v0jqbe.png",
        "https://res.cloudinary.com/di9ukzsxb/image/upload/v1754965643/Screenshot_11_efl7lr.png",
        "https://res.cloudinary.com/di9ukzsxb/image/upload/v1754965655/Screenshot_13_wq6uv4.png",
        "https://res.cloudinary.com/di9ukzsxb/image/upload/v1754965661/Screenshot_14_emwo96.png",
      ],
      stack: ["react", "nodejs", "tailwindcss", "firebase", "framer-motion", "mongodb", "jwt"],
      live: "https://virtual-bookshelf-d8c25.web.app/",
      github: "https://github.com/khushbul10/virtual-bookshelf-client",
      description:
        "A modern, full-stack web app for book lovers. Catalog your books, write reviews, track reading progress, and join a reading community. Built with React, Tailwind CSS, Framer Motion, Node.js, Express, MongoDB, and Firebase Authentication.",
    },
    {
      name: "FreeHub",
      images: [
        "https://res.cloudinary.com/di9ukzsxb/image/upload/v1754967523/Screenshot_16_ku3ckb.png",
        "https://res.cloudinary.com/di9ukzsxb/image/upload/v1754967526/Screenshot_17_xde75z.png",
        "https://res.cloudinary.com/di9ukzsxb/image/upload/v1754967528/Screenshot_18_nywoqp.png",
        "https://res.cloudinary.com/di9ukzsxb/image/upload/v1754967536/Screenshot_19_gtldzx.png",
        "https://res.cloudinary.com/di9ukzsxb/image/upload/v1754967539/Screenshot_20_ibyrwt.png",
        "https://res.cloudinary.com/di9ukzsxb/image/upload/v1754967542/Screenshot_21_zpcdbf.png",
      ],
      stack: ["react", "nodejs", "tailwindcss", "firebase", "framer-motion", "mongodb"],
      live: "https://freehub-f40c6.web.app/",
      github: "https://github.com/khushbul10/freelance-client",
      description:
        "FreeHub is a modern freelance task platform that helps clients find skilled freelancers for small projects, and freelancers find relevant task opportunities. Users can post tasks, browse listings, place bids, and collaborate — all in one intuitive, responsive platform.",
    },
  ];

  return (
    <section
      ref={ref}
      id="projects"
      className="py-20 text-white relative overflow-hidden"
    >
      <motion.div
        style={{ y: yGlow1 }}
        className="absolute -top-32 left-0 w-[300px] h-[300px] bg-purple-600/20 rounded-full blur-[180px]"
      ></motion.div>
      <motion.div
        style={{ y: yGlow2 }}
        className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-pink-500/20 rounded-full blur-[180px]"
      ></motion.div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.h2
          initial={{ y: 40 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.2 }}
          className="text-4xl md:text-5xl font-bold text-center mb-12"
        >
          <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
            Projects
          </span>
        </motion.h2>

        <div className="grid  gap-10">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false, amount: 0.15 }}
              whileHover={{
                scale: 1.01,
                boxShadow: "0px 12px 40px rgba(168, 85, 247, 0.35)",
              }}
              transition={{
                type: "spring",
                stiffness: 150,
                damping: 20,
              }}
              className="bg-gray-800/40 backdrop-blur-[1px] rounded-xl overflow-hidden shadow-lg border-3 border-gray-700/50 hover:border-purple-500/50 transition-all duration-500 ease-out"
            >
              {/* Slider */}
              <Swiper
                navigation
                pagination={{ clickable: true }}
                modules={[Navigation, Pagination]}
                className="relative"
                style={{
                  "--swiper-navigation-color": "#c084fc",
                  "--swiper-pagination-color": "#f472b6",
                }}
              >
                {project.images.map((img, imgIdx) => (
                  <SwiperSlide key={imgIdx}>
                    <motion.img
                      src={img}
                      alt={`${project.name} ${imgIdx + 1}`}
                      className="w-full  object-cover"
                      whileHover={{ scale: 1 }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                    />
                  </SwiperSlide>
                ))}
              </Swiper>

              <div className="p-6">
                <h3 className="text-3xl font-semibold mb-2">{project.name}</h3>
                <p className="text-gray-400 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.stack.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex justify-between">
                  <a href={project.live} target="_blank" rel="noopener noreferrer" className=" text-purple-400 hover:text-purple-300 transition">
                    Live Demo →
                  </a>
                  <a href={project.github} target="_blank" rel="noopener noreferrer" className=" text-gray-400 hover:text-gray-300 transition">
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
