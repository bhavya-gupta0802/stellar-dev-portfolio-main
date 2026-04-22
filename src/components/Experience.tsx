import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Briefcase } from "lucide-react";

const timeline = [
  {
    type: "education",
    title: "B.Tech in Computer Science and Engineering",
    org: "Jaypee Institute of Information and Technology, Noida",
    period: "2023 – 2027",
    desc: "Focused on software engineering, data structures, algorithms, and artificial intelligence. Graduated with distinction.",
  },
  {
    type: "work",
    title: "Full Stack Developer Intern",
    org: "Navodita InfoTech Pvt Ltd",
    period: "JUNE 2025 –  JULY 2025",
    desc: "Developed responsive UI components, optimized performance, and collaborated with cross-functional teams.",
  },
  {
    type: "education",
    title: "Higher Secondary Education",
    org: "Dayavati Dharmavira Public School, Bijnor, UP",
    period: "2022 – 2023",
    desc: "Scored 93 per cent in CBSE Class 12th board exams, with a strong emphasis on computer science and mathematics subjects.",
  },
  {
    type: "education",
    title: "Secondary Education",
    org: "Dayavati Dharmavira Public School, Bijnor, UP",
    period: "2020 – 2021",
    desc: "Scored 96 per cent in CBSE Class 10th board exams, with a strong emphasis on mathematics and science subjects.",
  },
];

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-32 px-6 relative overflow-hidden" ref={ref}>
      <div className="absolute top-0 left-0 w-[300px] h-[300px] rounded-full bg-neon-pink/5 blur-[150px]" />

      <div className="container mx-auto max-w-3xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-mono text-neon-blue mb-2 tracking-[0.3em] uppercase">My journey</p>
          <h2 className="text-4xl md:text-5xl font-bold gradient-text">Experience & Education</h2>
        </motion.div>

        <div className="relative">
          {/* Animated timeline line */}
          <motion.div
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px"
            style={{
              background: "linear-gradient(to bottom, hsl(217 91% 60%), hsl(270 70% 60%), hsl(330 80% 60%), transparent)",
            }}
            initial={{ scaleY: 0, transformOrigin: "top" }}
            animate={isInView ? { scaleY: 1 } : {}}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          />

          {timeline.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3 + i * 0.2, ease: [0.22, 1, 0.36, 1] }}
              className={`relative flex items-start mb-12 ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Animated dot */}
              <motion.div
                className="absolute left-6 md:left-1/2 w-4 h-4 rounded-full -translate-x-1/2 mt-6 z-10"
                initial={{ scale: 0 }}
                animate={isInView ? { scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.5 + i * 0.2, type: "spring" }}
                style={{
                  background: item.type === "work"
                    ? "linear-gradient(135deg, hsl(217 91% 60%), hsl(270 70% 60%))"
                    : "linear-gradient(135deg, hsl(270 70% 60%), hsl(330 80% 60%))",
                  boxShadow: item.type === "work"
                    ? "0 0 20px hsl(217 91% 60% / 0.5)"
                    : "0 0 20px hsl(270 70% 60% / 0.5)",
                }}
              />

              <div className={`ml-14 md:ml-0 md:w-[calc(50%-2rem)] ${i % 2 === 0 ? "md:pr-8 md:text-right" : "md:pl-8"}`}>
                <motion.div
                  whileHover={{ y: -4, scale: 1.01 }}
                  className="glass-hover rounded-xl p-6"
                >
                  <div className={`flex items-center gap-2 mb-2 ${i % 2 === 0 ? "md:justify-end" : ""}`}>
                    {item.type === "work" ? (
                      <Briefcase size={16} className="text-neon-blue" />
                    ) : (
                      <GraduationCap size={16} className="text-neon-purple" />
                    )}
                    <span className="text-xs font-mono text-muted-foreground">{item.period}</span>
                  </div>
                  <h3 className="text-lg font-bold text-foreground">{item.title}</h3>
                  <p className="text-sm text-neon-blue mb-2">{item.org}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                </motion.div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
