import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Heart Disease Prediction using Machine Learning",
    description: "Real-time chat application powered by AI with natural language processing, smart replies, and conversation analytics.",
    tech: ["React", "Node.js", "OpenAI", "Socket.io"],
    live: "#",
    github: "https://github.com/bhavya200682/heart-diseases-predication-project",
    accent: "neon-blue",
    number: "01",
  },
  {
  title: "Health Guard Federated Learning System",
  description: "A privacy-focused AI healthcare platform using federated learning to train machine learning models across distributed data sources without compromising sensitive patient data.",
  tech: ["React", "TypeScript", "MongoDB", "Stripe", "Node.js", "Federated Learning", "Machine Learning"],
  live: "https://healthguard-federated.vercel.app/",
  github: "#https://github.com/bhavya200682/healthguard-federated",
  accent: "neon-purple",
  number: "02",
  },
  {
  title: "Emoti-Sense - Emotion Detection App",
  description: "A real-time AI-powered web app that detects and analyzes human emotions from facial expressions using machine learning in the browser.",
  tech: ["React", "Node.js", "JavaScript", "TensorFlow.js", "face-api.js"],
  live: "https://emotisense-live.vercel.app/",
  github: "https://github.com/bhavya200682/emotisense-live",
  accent: "neon-pink",
  number: "03",
  },
  {
    title: "Quiz App inspired by KBC",
    description: "Interactive quiz application with a modern UI and real-time scoring.",
    tech: ["React", "Node.js", "MongoDB", "Socket.io","TypeScript"],
    live: "https://quiz-app-brown-ten-45.vercel.app/",
    github: "https://github.com/bhavya-gupta0802/Quiz-App",
    accent: "neon-blue",
    number: "04",
  },
  {
    title: "File Compressor and Decompressor",
    description: "A simple and efficient file compression and decompression tool with a user-friendly interface.",
    tech: ["React", "Electron","HTML", "TypeScript", "JavaScript"],
    live: "https://file-compressor-and-decompressor.vercel.app/",
    github: "https://github.com/bhavya-gupta0802/file-compressor-and-decompressor",
    accent: "neon-blue",
    number: "05",
  },
  {
    title: "Scientific calculator",
    description: "A feature-rich scientific calculator with advanced functions and a clean, intuitive interface.",
    tech: ["HTML", "TypeScript", "JavaScript"],
    live: "https://scientific-calculator-inky.vercel.app/",
    github: "https://github.com/bhavya-gupta0802/Scientific-Calculator",
    accent: "neon-purple",
    number: "06",
  },
];

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="projects" className="py-32 px-6 relative overflow-hidden" ref={ref}>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-neon-purple/5 blur-[200px]" />

      <div className="container mx-auto max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-mono text-neon-blue mb-2 tracking-[0.3em] uppercase">My recent work</p>
          <h2 className="text-4xl md:text-5xl font-bold gradient-text">Featured Projects</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              whileHover={{ y: -8 }}
              className="glass-hover rounded-2xl p-8 relative overflow-hidden group"
            >
              {/* Number watermark */}
              <span className={`absolute top-4 right-6 text-7xl font-bold text-${project.accent}/5 group-hover:text-${project.accent}/10 transition-all duration-500 font-mono select-none`}>
                {project.number}
              </span>

              {/* Animated border glow on hover */}
              <motion.div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background: `linear-gradient(135deg, hsl(var(--${project.accent}) / 0.1), transparent, hsl(var(--${project.accent}) / 0.05))`,
                }}
              />

              <div className="relative z-10">
                <div className={`w-10 h-1 rounded-full bg-${project.accent} mb-6 group-hover:w-16 transition-all duration-500`} />
                <h3 className="text-xl font-bold text-foreground mb-3 flex items-center gap-2">
                  {project.title}
                  <ArrowUpRight
                    size={18}
                    className={`text-${project.accent} opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5`}
                  />
                </h3>
                <p className="text-muted-foreground mb-5 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-mono px-3 py-1.5 rounded-lg bg-muted/80 text-muted-foreground border border-border/50"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <motion.a
                    href={project.live}
                    whileHover={{ x: 2 }}
                    className="inline-flex items-center gap-1.5 text-sm text-neon-blue hover:text-neon-purple transition-colors"
                  >
                    <ExternalLink size={14} /> Live Demo
                  </motion.a>
                  <motion.a
                    href={project.github}
                    whileHover={{ x: 2 }}
                    className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Github size={14} /> Source Code
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
