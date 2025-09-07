import { motion } from "framer-motion";
import { FaJava, FaPython } from "react-icons/fa";
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiGit,
  SiPostman,
  SiTailwindcss,
  SiCplusplus,
  SiNextdotjs,
} from "react-icons/si";
import { TbBrandVscode } from "react-icons/tb"; // VS Code icon from Tabler

export default function Skills() {
  const skillCategories = [
    {
      title: "Frontend",
      skills: [
        { name: "Next.js", icon: SiNextdotjs },
        { name: "React", icon: SiReact },
        { name: "CSS / Tailwind CSS", icon: SiTailwindcss },
        { name: "JavaScript", icon: SiJavascript },
        { name: "HTML", icon: SiHtml5 },
      ],
    },
    {
      title: "Backend",
      skills: [
        { name: "Node.js", icon: SiNodedotjs },
        { name: "Express.js", icon: SiExpress },
        { name: "MongoDB", icon: SiMongodb },
      ],
    },
    {
      title: "Tools",
      skills: [
        { name: "Git / GitHub", icon: SiGit },
        { name: "VS Code", icon: TbBrandVscode },
      ],
    },
    {
      title: "Others",
      skills: [
        { name: "Java", icon: FaJava },
        { name: "Python", icon: FaPython },
        { name: "C++", icon: SiCplusplus },
      ],
    },
  ];

  return (
    <section
      id="skills"
      className="py-20 text-white relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute -top-32 left-0 w-[300px] h-[300px] bg-purple-600/20 rounded-full blur-[180px]"></div>
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-pink-500/20 rounded-full blur-[180px]"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Section Title */}
        <motion.h2
          initial={{ y: -20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: false, amount: 0.3 }}
          className="text-4xl md:text-5xl font-bold text-center mb-12"
        >
          <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
            Skills
          </span>
        </motion.h2>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-4 gap-10">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ y: 30}}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.6, delay: idx * 0.2, ease: "easeIn" }}
              viewport={{ once: false, amount: 0.2 }}
              className="bg-gray-800/40 backdrop-blur-[1px] rounded-xl p-6 shadow-lg border border-gray-700/50 hover:border-purple-500/50 transition"
            >
              <h3 className="text-center border-b-2 border-purple-500 pb-2 text-xl font-semibold mb-6 bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                {category.title}
              </h3>

              <div className="grid grid-cols-1 gap-6">
                {category.skills.map((skill, sIdx) => {
                  const Icon = skill.icon;
                  return (
                    <div
                      key={sIdx}
                      className="flex flex-col items-center text-center group"
                    >
                      <Icon className="text-4xl text-purple-400 group-hover:text-pink-400 transition-colors duration-300" />
                      <span className="mt-2 text-gray-300 text-sm">
                        {skill.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
