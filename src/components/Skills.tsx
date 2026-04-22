import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skills = [
  { name: "HTML & CSS", level: 95, icon: "🎨" },
  { name: "React", level: 92, icon: "⚛️" },
  { name: "JavaScript", level: 90, icon: "✨" },
  { name: "TypeScript", level: 85, icon: "📘" },
  { name: "Node.js", level: 85, icon: "🟢" },
  { name: "Bootstrap", level: 80, icon: "🍃" },
  { name: "SQL", level: 78, icon: "🗄️" },
  { name: "C++", level: 75, icon: "⚡" },
  { name: "AI Tools", level: 70, icon: "🤖" },
  { name: "Django", level: 85, icon: "📘" },
  { name: "Express.js", level: 85, icon: "🟢" },
  { name: "Machine Learning", level: 50, icon: "🤖" },
  { name: "Python", level: 90, icon: "🐍" },
  { name: "OOPS", level: 90, icon: "🧱" },
  { name: "Git", level: 90, icon: "🧱" },
  { name: "GitHub", level: 85, icon: "🧱" },
  { name: "Vercel", level: 80, icon: "📘" },
  { name: "AWS", level: 90, icon: "🧱" },
];

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-32 px-6 relative overflow-hidden" ref={ref}>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-neon-blue/5 blur-[150px]" />

      <div className="container mx-auto max-w-5xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-mono text-neon-blue mb-2 tracking-[0.3em] uppercase">What I work with</p>
          <h2 className="text-4xl md:text-5xl font-bold gradient-text">Skills & Technologies</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="glass-hover rounded-xl p-5 group"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-lg">{skill.icon}</span>
                  <span className="text-foreground font-semibold">{skill.name}</span>
                </div>
                <motion.span
                  className="text-sm font-mono text-neon-blue"
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1 } : {}}
                  transition={{ delay: 0.8 + i * 0.06 }}
                >
                  {skill.level}%
                </motion.span>
              </div>
              <div className="h-2 rounded-full bg-muted overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
                  transition={{ duration: 1.2, delay: 0.3 + i * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full rounded-full bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent to-foreground/10 group-hover:to-foreground/20 transition-all" />
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
