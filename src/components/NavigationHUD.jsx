import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Home, 
  User, 
  Cpu, 
  Layers, 
  Music, 
  Clock, 
  Terminal as TerminalIcon, 
  Mail, 
  Volume2, 
  VolumeX,
  Sparkles
} from "lucide-react";

const navItems = [
  { id: "hero", label: "Hero", icon: Home, targetPos: 0 },
  { id: "about", label: "Bio", icon: User, targetPos: 1.0 },
  { id: "skills", label: "Stack", icon: Cpu, targetPos: 1.6 },
  { id: "projects", label: "Creations", icon: Layers, targetPos: 1.9 },
  { id: "audio", label: "Soundboard", icon: Music, targetPos: 2.35 },
  { id: "timeline", label: "Chronology", icon: Clock, targetPos: 2.8 },
  { id: "terminal", label: "Terminal", icon: TerminalIcon, targetPos: 3.65 },
  { id: "contact", label: "Contact", icon: Mail, targetPos: 4.3 }
];

import { playAudioBlip } from "../utils/audio";

export default function NavigationHUD({ isSoundEnabled, setIsSoundEnabled }) {
  const [activeId, setActiveId] = useState("hero");

  // Track scroll position to update active anchor
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      const currentVh = scrollY / vh;

      // Find closest section
      let closest = navItems[0].id;
      let minDiff = Infinity;

      navItems.forEach((item) => {
        const diff = Math.abs(currentVh - item.targetPos);
        if (diff < minDiff) {
          minDiff = diff;
          closest = item.id;
        }
      });

      setActiveId(closest);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (item) => {
    if (isSoundEnabled) playAudioBlip(800, "triangle", 0.08);
    
    const targetY = item.targetPos * window.innerHeight;
    window.scrollTo({
      top: targetY,
      behavior: "smooth"
    });
    setActiveId(item.id);
  };

  const toggleSound = () => {
    if (!isSoundEnabled) {
      playAudioBlip(520, "sine", 0.1);
    }
    setIsSoundEnabled(!isSoundEnabled);
  };

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.5, type: "spring", stiffness: 120 }}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 select-none pointer-events-auto"
    >
      <div className="glass-panel rounded-full px-3 py-2 md:px-5 md:py-2.5 flex items-center gap-1 md:gap-2 shadow-[0_10px_40px_rgba(0,0,0,0.8)] border border-white/15 bg-gray-950/80 backdrop-blur-xl">
        
        {/* Navigation items */}
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeId === item.id;

          return (
            <button
              key={item.id}
              onClick={() => handleNavClick(item)}
              title={item.label}
              className={`relative px-2.5 py-2 md:px-3.5 md:py-2 rounded-full flex items-center gap-1.5 transition-all duration-300 text-xs font-semibold ${
                isActive
                  ? "text-cyan-300 bg-white/10 shadow-[0_0_15px_rgba(34,211,238,0.2)]"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? "text-cyan-400 scale-110" : ""}`} />
              <span className="hidden lg:inline font-display tracking-wide">{item.label}</span>

              {/* Active dot */}
              {isActive && (
                <motion.div
                  layoutId="activeDockIndicator"
                  className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          );
        })}

        {/* Separator */}
        <div className="w-[1px] h-6 bg-white/10 mx-1 md:mx-2" />

        {/* Audio Feedback Toggle */}
        <button
          onClick={toggleSound}
          title={isSoundEnabled ? "Disable SFX" : "Enable SFX"}
          className={`p-2 rounded-full transition-all duration-300 border ${
            isSoundEnabled
              ? "bg-purple-500/15 text-purple-300 border-purple-400/30 shadow-[0_0_12px_rgba(192,132,252,0.3)]"
              : "bg-white/5 text-gray-500 border-transparent hover:text-gray-300"
          }`}
        >
          {isSoundEnabled ? <Volume2 className="w-4 h-4 animate-pulse" /> : <VolumeX className="w-4 h-4" />}
        </button>

        {/* Status indicator badge hidden on mobile */}
        <div className="hidden xl:flex items-center gap-1.5 pl-2 text-[10px] font-mono text-emerald-400 border-l border-white/10">
          <Sparkles className="w-3 h-3 text-emerald-400 animate-spin" style={{ animationDuration: "8s" }} />
          <span>V1.1_ONLINE</span>
        </div>
      </div>
    </motion.div>
  );
}
