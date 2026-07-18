import { useCanvas } from "../components/CanvasContext";
import { motion, useTransform } from "framer-motion";
import { ArrowDown, Sparkles } from "lucide-react";

export default function HeroWidget() {
  const { mouseX, mouseY } = useCanvas();

  // Create subtle movement offsets for text elements (parallax)
  const nameX = useTransform(mouseX, [-1, 1], [-30, 30]);
  const nameY = useTransform(mouseY, [-1, 1], [-30, 30]);
  
  const titleX = useTransform(mouseX, [-1, 1], [-15, 15]);
  const titleY = useTransform(mouseY, [-1, 1], [-15, 15]);

  const bgTextX = useTransform(mouseX, [-1, 1], [-50, 50]);
  const bgTextY = useTransform(mouseY, [-1, 1], [-50, 50]);

  return (
    <section id="hero" className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden z-10 pointer-events-none">
      
      {/* Huge Background Backdrop Text */}
      <motion.div
        style={{ x: bgTextX, y: bgTextY }}
        className="absolute select-none pointer-events-none text-[18vw] font-extrabold font-display text-gray-900/5 leading-none tracking-tighter text-center z-0"
      >
        RIDHO
      </motion.div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-4 flex flex-col items-center">
        {/* Glow badge */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel border border-cyan-500/20 text-xs font-semibold text-cyan-400 mb-6 pointer-events-auto"
        >
          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          <span>Siswa XII PPLG A // SMKN 2 Surakarta</span>
        </motion.div>

        {/* Dynamic Name */}
        <motion.h1
          style={{ x: nameX, y: nameY }}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-6xl md:text-8xl lg:text-9xl font-black font-display tracking-tight leading-none text-white select-none pointer-events-auto"
        >
          Ridho <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent text-glow-cyan">Alhasan</span>
        </motion.h1>

        {/* Dynamic Subtitle */}
        <motion.p
          style={{ x: titleX, y: titleY }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mt-6 text-lg md:text-2xl font-light text-gray-400 max-w-2xl select-none leading-relaxed pointer-events-auto"
        >
          Siswa <span className="text-cyan-300 font-medium">XII PPLG A di SMKN 2 Surakarta</span> yang antusias menciptakan <span className="text-purple-300 font-medium">antarmuka web interaktif</span> berteknologi masa depan.
        </motion.p>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.8 }}
        className="absolute bottom-10 flex flex-col items-center gap-2 text-gray-500 text-xs font-semibold uppercase tracking-widest pointer-events-auto cursor-pointer"
        onClick={() => {
          window.scrollTo({
            top: window.innerHeight * 0.9,
            behavior: "smooth",
          });
        }}
      >
        <span>Explore Canvas</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ArrowDown className="w-4 h-4 text-cyan-400" />
        </motion.div>
      </motion.div>
    </section>
  );
}
