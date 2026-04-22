import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const Footer = () => (
  <footer className="py-10 px-6 border-t border-border/50 relative overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-t from-neon-blue/3 to-transparent" />
    <div className="container mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-4 relative z-10">
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-sm text-muted-foreground flex items-center gap-1"
      >
        © {new Date().getFullYear()} <span className="gradient-text font-semibold">Bhavya Gupta</span>. Crafted with{" "}
        <Heart size={14} className="text-neon-pink inline animate-pulse" /> and lots of coffee.
      </motion.p>
      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="text-xs text-muted-foreground font-mono"
      >
        React · Three.js · Tailwind CSS · Framer Motion
      </motion.p>
    </div>
  </footer>
);

export default Footer;
