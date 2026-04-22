import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Loader = ({ onComplete }: { onComplete: () => void }) => {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"loading" | "done">("loading");

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setPhase("done");
          setTimeout(onComplete, 600);
          return 100;
        }
        return prev + Math.random() * 3 + 1;
      });
    }, 30);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {phase !== "done" || progress < 100 ? null : null}
      <motion.div
        key="loader"
        exit={{ opacity: 0, scale: 1.1 }}
        transition={{ duration: 0.5 }}
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
      >
        {/* Animated background orbs */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{
              x: [0, 100, -50, 0],
              y: [0, -50, 100, 0],
            }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute top-1/3 left-1/3 w-64 h-64 rounded-full bg-neon-blue/10 blur-[100px]"
          />
          <motion.div
            animate={{
              x: [0, -100, 50, 0],
              y: [0, 50, -100, 0],
            }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute bottom-1/3 right-1/3 w-64 h-64 rounded-full bg-neon-purple/10 blur-[100px]"
          />
        </div>

        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, type: "spring" }}
          className="mb-8 text-4xl font-bold gradient-text font-mono"
        >
          {"<BG />"}
        </motion.div>

        <div className="w-64 h-1.5 rounded-full bg-muted overflow-hidden relative">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-neon-blue via-neon-purple to-neon-pink"
            style={{ width: `${Math.min(progress, 100)}%` }}
            transition={{ duration: 0.1 }}
          />
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-4 text-sm text-muted-foreground font-mono"
        >
          {progress < 30 && "Initializing..."}
          {progress >= 30 && progress < 60 && "Loading assets..."}
          {progress >= 60 && progress < 90 && "Almost there..."}
          {progress >= 90 && "Ready!"}
        </motion.p>
      </motion.div>
    </AnimatePresence>
  );
};

export default Loader;
