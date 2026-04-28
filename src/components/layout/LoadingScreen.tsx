import { motion } from "motion/react";

export default function LoadingScreen() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="fixed inset-0 z-[1000] bg-black flex items-center justify-center"
    >
      <div className="text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-display font-bold tracking-tighter mb-4"
        >
          MOIZ<span className="text-accent">.</span>
        </motion.h1>
        <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden relative mx-auto">
          <motion.div
            initial={{ left: "-100%" }}
            animate={{ left: "100%" }}
            transition={{ 
              repeat: Infinity, 
              duration: 1.5, 
              ease: "linear" 
            }}
            className="absolute top-0 bottom-0 w-1/2 bg-accent shadow-[0_0_15px_rgba(59,130,246,0.5)]"
          />
        </div>
      </div>
    </motion.div>
  );
}
