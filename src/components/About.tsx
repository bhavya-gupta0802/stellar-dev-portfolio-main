import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect, ChangeEvent } from "react";
import { Code, Cpu, Globe, Lightbulb, Zap, Heart, Sparkles, Upload, X } from "lucide-react";
import defaultPortrait from "@/assets/bhavya-portrait.jpg";

const STORAGE_KEY = "about_portrait_v1";

const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [portrait, setPortrait] = useState<string>(defaultPortrait);
  const [isCustom, setIsCustom] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setPortrait(saved);
      setIsCustom(true);
    }
  }, []);

  const handleUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      alert("Please upload an image under 5MB");
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result as string;
      setPortrait(result);
      setIsCustom(true);
      try {
        localStorage.setItem(STORAGE_KEY, result);
      } catch {
        // quota exceeded — ignore silently
      }
    };
    reader.readAsDataURL(file);
  };

  const handleReset = () => {
    localStorage.removeItem(STORAGE_KEY);
    setPortrait(defaultPortrait);
    setIsCustom(false);
  };

  const items = [
    { icon: Code, title: "Clean Code", desc: "Maintainable, scalable solutions", color: "text-neon-blue" },
    { icon: Globe, title: "Full Stack", desc: "End-to-end web development", color: "text-neon-purple" },
    { icon: Cpu, title: "AI & ML", desc: "Intelligent integrations", color: "text-neon-pink" },
    { icon: Zap, title: "Performance", desc: "Optimized for speed", color: "text-neon-blue" },
  ];

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.9 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const } },
  };

  return (
    <section id="about" className="py-32 px-6 relative overflow-hidden" ref={ref}>
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full bg-neon-purple/5 blur-[150px]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-neon-blue/5 blur-[150px]" />

      <div className="container mx-auto max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-mono text-neon-blue mb-2 tracking-[0.3em] uppercase">Get to know me</p>
          <h2 className="text-4xl md:text-5xl font-bold gradient-text">About Me</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
          {/* Photo with upload */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, rotateY: -15 }}
            animate={isInView ? { opacity: 1, scale: 1, rotateY: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto"
            style={{ perspective: 1000 }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -inset-2 rounded-3xl bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink opacity-60 blur-md"
            />

            <motion.div
              whileHover={{ scale: 1.03, rotate: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="relative overflow-hidden rounded-3xl glass p-1.5 group"
            >
              <motion.img
                key={portrait}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                src={portrait}
                alt="Bhavya Gupta — Full Stack Developer"
                width={1024}
                height={1024}
                loading="lazy"
                className="rounded-2xl w-full max-w-sm h-auto aspect-square object-cover"
              />

              {/* Hover overlay with upload */}
              <div className="absolute inset-1.5 rounded-2xl bg-background/70 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-3">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple text-white font-medium hover:scale-105 transition-transform shadow-lg"
                >
                  <Upload size={16} />
                  Upload Photo
                </button>
                {isCustom && (
                  <button
                    onClick={handleReset}
                    className="flex items-center gap-2 px-4 py-1.5 rounded-full glass text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <X size={14} />
                    Reset
                  </button>
                )}
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleUpload}
                className="hidden"
              />

              {/* Sparkle badge */}
              <motion.div
                animate={{ y: [0, -8, 0], rotate: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="absolute -top-3 -right-3 glass rounded-full p-3 glow-blue pointer-events-none"
              >
                <Sparkles className="text-neon-blue" size={20} />
              </motion.div>
              <motion.div
                animate={{ y: [0, 8, 0], rotate: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -bottom-3 -left-3 glass rounded-2xl px-4 py-2 glow-purple pointer-events-none"
              >
                <span className="text-xs font-mono text-neon-purple">&lt;dev/&gt;</span>
              </motion.div>
            </motion.div>

            <p className="text-center text-xs font-mono text-muted-foreground mt-6 tracking-wider">
              HOVER & UPLOAD YOUR PHOTO
            </p>
          </motion.div>

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          >
            <p className="text-muted-foreground leading-relaxed mb-6 text-lg">
              Hi, I'm <span className="text-foreground font-semibold">Bhavya Gupta</span> — a passionate Full Stack Developer
              who loves building elegant, performant web applications and turning complex problems into beautiful solutions.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              I work across the modern JavaScript ecosystem and I'm especially excited about AI integration and the future
              of intelligent user experiences.
            </p>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              className="grid grid-cols-2 gap-4 mt-10"
            >
              {items.map((item) => (
                <motion.div
                  key={item.title}
                  variants={itemVariants}
                  whileHover={{ y: -6, scale: 1.03 }}
                  className="glass-hover rounded-xl p-5 group cursor-default"
                >
                  <motion.div whileHover={{ rotate: [0, -10, 10, 0], scale: 1.2 }} transition={{ duration: 0.5 }}>
                    <item.icon
                      className={`mb-2 ${item.color} group-hover:drop-shadow-[0_0_8px_currentColor] transition-all duration-300`}
                      size={26}
                    />
                  </motion.div>
                  <h3 className="font-semibold text-foreground text-sm mb-1">{item.title}</h3>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
