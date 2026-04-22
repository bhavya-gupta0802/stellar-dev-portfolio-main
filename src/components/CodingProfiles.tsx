import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Trophy, Zap, Target, Code2, Award } from "lucide-react";

const profiles = [
  {
    name: "LeetCode",
    handle: "@Bhavya_08022006",
    url: "https://leetcode.com/u/Bhavya_08022006/",
    icon: Code2,
    rank: "Intermediate",
    level: 42,
    xp: 78,
    stats: [
      { label: "SOLVED", value: "300+" },
      { label: "RATING", value: "1520" },
      { label: "STREAK", value: "104" },
    ],
    color: "from-yellow-500 to-orange-500",
    glow: "shadow-[0_0_30px_rgba(234,179,8,0.4)]",
    accent: "text-yellow-400",
    border: "border-yellow-500/40",
  },
  {
    name: "GeeksforGeeks",
    handle: "@guptabhamlmc",
    url: "https://www.geeksforgeeks.org/profile/guptabhamlmc",
    icon: Trophy,
    rank: "Intermediate",
    level: 28,
    xp: 65,
    stats: [
      { label: "SOLVED", value: "379" },
      { label: "SCORE", value: "1173" },
      { label: "INSTITUTE RANK", value: "131" },
    ],
    color: "from-green-500 to-emerald-500",
    glow: "shadow-[0_0_30px_rgba(34,197,94,0.4)]",
    accent: "text-green-400",
    border: "border-green-500/40",
  },
  {
    name: "Codeforces",
    handle: "@guptabhavya0802",
    url: "https://codeforces.com/profile/guptabhavya0802",
    icon: Zap,
    rank: "Specialist",
    level: 35,
    xp: 82,
    stats: [
      { label: "RATING", value: "1496" },
      { label: "CONTESTS", value: "7" },
      { label: "BEST", value: "1504" },
    ],
    color: "from-blue-500 to-cyan-500",
    glow: "shadow-[0_0_30px_rgba(59,130,246,0.4)]",
    accent: "text-blue-400",
    border: "border-blue-500/40",
  },
 
];

const CodingProfiles = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="profiles" className="py-32 px-6 relative overflow-hidden" ref={ref}>
      {/* Arcade grid background */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--neon-blue)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--neon-blue)) 1px, transparent 1px)",
          backgroundSize: "40px 40px",
          maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
        }}
      />
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] rounded-full bg-neon-purple/10 blur-[150px]" />
      <div className="absolute bottom-1/3 right-0 w-[500px] h-[500px] rounded-full bg-neon-pink/10 blur-[150px]" />

      <div className="container mx-auto max-w-6xl relative z-10">
        {/* Header — arcade style */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.p
            animate={{ opacity: [1, 0.4, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="text-sm font-mono text-neon-pink mb-3 tracking-[0.4em] uppercase"
          >
            ▸ PLAYER STATS ◂
          </motion.p>
          <h2 className="text-4xl md:text-6xl font-bold gradient-text mb-3 tracking-tight">
            Coding Profiles
          </h2>
          <p className="text-muted-foreground font-mono text-sm">
            &gt; Battle-tested across the toughest arenas
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {profiles.map((p, i) => (
            <motion.a
              key={p.name}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 40, rotateX: -15 }}
              animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -10, scale: 1.02, rotateZ: -1 }}
              className={`group relative glass rounded-2xl p-6 border-2 ${p.border} hover:${p.glow} transition-all duration-300 overflow-hidden cursor-pointer`}
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* Animated gradient backdrop */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${p.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
              />

              {/* Scanline effect on hover */}
              <motion.div
                initial={{ y: "-100%" }}
                whileHover={{ y: "100%" }}
                transition={{ duration: 1.2, ease: "linear" }}
                className={`absolute inset-x-0 h-1 bg-gradient-to-r ${p.color} opacity-50`}
              />

              {/* Top: icon + level badge */}
              <div className="relative flex items-start justify-between mb-4">
                <motion.div
                  whileHover={{ rotate: [0, -15, 15, 0], scale: 1.15 }}
                  transition={{ duration: 0.5 }}
                  className={`w-14 h-14 rounded-xl bg-gradient-to-br ${p.color} flex items-center justify-center shadow-lg`}
                >
                  <p.icon className="text-white" size={26} />
                </motion.div>

                <div className="text-right">
                  <div className={`text-[10px] font-mono ${p.accent} tracking-widest`}>LVL</div>
                  <div className="text-2xl font-bold font-mono text-foreground leading-none">
                    {p.level}
                  </div>
                </div>
              </div>

              {/* Name + handle */}
              <div className="relative mb-4">
                <h3 className="text-xl font-bold text-foreground mb-0.5 flex items-center gap-2">
                  {p.name}
                  <ExternalLink
                    size={14}
                    className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all"
                  />
                </h3>
                <p className="text-xs font-mono text-muted-foreground">{p.handle}</p>
              </div>

              {/* Rank badge */}
              <div
                className={`relative inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r ${p.color} bg-opacity-20 mb-4`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                <span className="text-xs font-mono font-bold text-white tracking-wider uppercase">
                  {p.rank}
                </span>
              </div>

              {/* XP Bar */}
              <div className="relative mb-4">
                <div className="flex justify-between text-[10px] font-mono text-muted-foreground mb-1.5">
                  <span>XP</span>
                  <span className={p.accent}>{p.xp}/100</span>
                </div>
                <div className="h-2 rounded-full bg-muted/50 overflow-hidden relative">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={isInView ? { width: `${p.xp}%` } : {}}
                    transition={{ duration: 1.2, delay: 0.4 + i * 0.1, ease: "easeOut" }}
                    className={`h-full bg-gradient-to-r ${p.color} relative`}
                  >
                    <motion.div
                      animate={{ x: ["-100%", "200%"] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear", delay: 1.5 }}
                      className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                    />
                  </motion.div>
                </div>
              </div>

              {/* Stats grid */}
              <div className="relative grid grid-cols-3 gap-2 pt-3 border-t border-glass-border">
                {p.stats.map((s) => (
                  <div key={s.label} className="text-center">
                    <div className={`text-sm font-bold font-mono ${p.accent}`}>{s.value}</div>
                    <div className="text-[9px] font-mono text-muted-foreground tracking-wider mt-0.5">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* Corner decorations — arcade style */}
              <div className={`absolute top-2 left-2 w-3 h-3 border-l-2 border-t-2 ${p.border}`} />
              <div className={`absolute top-2 right-2 w-3 h-3 border-r-2 border-t-2 ${p.border}`} />
              <div className={`absolute bottom-2 left-2 w-3 h-3 border-l-2 border-b-2 ${p.border}`} />
              <div className={`absolute bottom-2 right-2 w-3 h-3 border-r-2 border-b-2 ${p.border}`} />
            </motion.a>
          ))}

          
        </div>
      </div>
    </section>
  );
};

export default CodingProfiles;
