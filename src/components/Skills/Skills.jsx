import { motion } from "framer-motion";

export default function Skills() {
  const skillCategories = [
    {
      title: "Frontend",
      skills: [
        { name: "HTML", level: 95 },
        { name: "CSS / Tailwind CSS", level: 90 },
        { name: "JavaScript", level: 85 },
        { name: "React", level: 88 },
      ],
    },
    {
      title: "Backend",
      skills: [
        { name: "Node.js", level: 80 },
        { name: "Express.js", level: 78 },
        { name: "MongoDB", level: 75 },
      ],
    },
    {
      title: "Tools & Others",
      skills: [
        { name: "Git / GitHub", level: 85 },
        { name: "VS Code", level: 90 },
        { name: "Postman", level: 80 },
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
          viewport={{ once: false, amount: 0.3 }} // animate every scroll into view
          className="text-4xl md:text-5xl font-bold text-center mb-12"
        >
          <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
            Skills
          </span>
        </motion.h2>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-3 gap-10">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              viewport={{ once: false, amount: 0.2 }} // trigger each scroll
              className="bg-gray-800/40 backdrop-blur-[1px] rounded-xl p-6 shadow-lg border border-gray-700/50"
            >
              <h3 className="text-xl font-semibold mb-6 bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                {category.title}
              </h3>

              {category.skills.map((skill, sIdx) => (
                <div key={sIdx} className="mb-5">
                  <div className="flex justify-between mb-1">
                    <span className="text-gray-300">{skill.name}</span>
                    <span className="text-gray-400 text-sm">
                      {skill.level}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-700/40 rounded-full h-2 overflow-hidden">
                    <motion.div
                      className="bg-gradient-to-r from-purple-400 to-pink-500 h-2 rounded-full"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      transition={{ duration: 0.8, delay: sIdx * 0.15 }}
                      viewport={{ once: false, amount: 0.2 }} // animate every scroll
                    />
                  </div>
                </div>
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
