import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ExternalLink, Mail, Download, Sparkles } from "lucide-react";
import ParticleBackground from "./ParticleBackground";

const roles = ["SoftwareDeveloper", "Backend Engineer", "AI Enthusiast", "Frontend Developer", "Full Stack Developer"];

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          setText(current.slice(0, text.length + 1));
          if (text.length === current.length) {
            setTimeout(() => setIsDeleting(true), 1500);
          }
        } else {
          setText(current.slice(0, text.length - 1));
          if (text.length === 0) {
            setIsDeleting(false);
            setRoleIndex((prev) => (prev + 1) % roles.length);
          }
        }
      },
      isDeleting ? 40 : 80
    );
    return () => clearTimeout(timeout);
  }, [text, isDeleting, roleIndex]);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 3D Particle Background */}
      <ParticleBackground />

      {/* Gradient orbs behind content */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-neon-blue/8 blur-[150px] animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-neon-purple/8 blur-[150px] animate-float" style={{ animationDelay: "2s" }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-neon-pink/5 blur-[120px] animate-pulse-glow" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, type: "spring" }}
          className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-full glass text-xs font-mono text-neon-blue"
        >
          <Sparkles size={12} className="animate-pulse" />
          Available for freelance work
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-sm font-mono text-neon-blue mb-4 tracking-[0.3em] uppercase">Welcome to my portfolio</p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-4 leading-tight">
            <motion.span
              className="inline-block text-foreground"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Bhavya
            </motion.span>{" "}
            <motion.span
              className="inline-block gradient-text text-glow"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Gupta
            </motion.span>
          </h1>
          <div className="h-14 flex items-center justify-center mb-8">
            <span className="text-xl md:text-2xl lg:text-3xl text-muted-foreground font-mono">
              {"{ "}
              <span className="text-foreground">{text}</span>
              <span className="animate-pulse text-neon-blue">|</span>
              {" }"}
            </span>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-muted-foreground max-w-2xl mx-auto mb-12 text-lg md:text-xl leading-relaxed"
          >
            Crafting <span className="text-neon-blue">pixel-perfect</span> digital experiences with clean code,
            modern technologies, and a passion for <span className="text-neon-purple">innovation</span>.
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple text-primary-foreground font-medium transition-all duration-300 glow-blue hover:shadow-[0_0_40px_hsl(217_91%_60%/0.4)]"
          >
            <ExternalLink size={18} /> View Projects
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl glass-hover font-medium text-foreground"
          >
            <Mail size={18} /> Contact Me
          </motion.a>
          <motion.a
            href="/BhavyaGupta0802.pdf"
            download
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl border border-neon-pink/30 font-medium text-neon-pink hover:bg-neon-pink/10 transition-all duration-300 hover:shadow-[0_0_30px_hsl(330_80%_60%/0.2)]"
          >
            <Download size={18} /> Resume
          </motion.a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs font-mono text-muted-foreground tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ArrowDown size={20} className="text-neon-blue" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
