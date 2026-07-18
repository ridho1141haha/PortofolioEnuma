import { motion } from "framer-motion";
import { Cpu, Sparkles } from "lucide-react";
import { playAudioBlip } from "../utils/audio";
import { skillsData, coreSkillData } from "../data/skillsData";

export default function SkillsGalaxy({ selectedSkill, onSelectSkill }) {
  const handleNodeClick = (skill) => {
    playAudioBlip(750 + skill.level * 3, "sine", 0.08);
    onSelectSkill(skill);
  };

  const handleCoreClick = () => {
    playAudioBlip(600, "triangle", 0.12);
    onSelectSkill(coreSkillData);
  };

  return (
    <div className="relative w-[320px] h-[320px] md:w-[540px] md:h-[540px] flex items-center justify-center pointer-events-auto">
      
      {/* Galaxy Core Button (Clickable!) */}
      <motion.button
        type="button"
        onClick={handleCoreClick}
        whileHover={{ scale: 1.15 }}
        whileTap={{ scale: 0.95 }}
        animate={{ scale: selectedSkill?.ring === 0 ? [1, 1.12, 1] : [1, 1.05, 1] }}
        transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
        className={`w-20 h-20 md:w-28 md:h-28 rounded-full bg-gradient-to-tr from-cyan-500 via-purple-500 to-pink-500 flex flex-col items-center justify-center text-white border-2 ${
          selectedSkill?.ring === 0 ? "border-yellow-300 ring-4 ring-yellow-400/50 shadow-[0_0_60px_rgba(250,204,21,0.6)]" : "border-white/20 shadow-[0_0_50px_rgba(192,132,252,0.4)]"
        } z-20 cursor-none transition-all duration-300 focus:outline-none`}
      >
        <Cpu className="w-6 md:w-8 md:h-8 animate-pulse text-cyan-200" />
        <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest mt-1 text-cyan-100 font-display">
          Core
        </span>
        {selectedSkill?.ring === 0 && (
          <Sparkles className="w-4 h-4 text-yellow-300 absolute -top-1 -right-1 animate-spin" />
        )}
      </motion.button>

      {/* Orbit Rings Lines for depth */}
      <div className={`absolute w-[210px] h-[210px] rounded-full border transition-colors duration-300 ${selectedSkill?.ring === 1 ? "border-cyan-400/50 shadow-[0_0_20px_rgba(34,211,238,0.2)]" : "border-white/10"} pointer-events-none`} />
      <div className={`absolute w-[350px] h-[350px] rounded-full border transition-colors duration-300 ${selectedSkill?.ring === 2 ? "border-purple-400/50 shadow-[0_0_20px_rgba(192,132,252,0.2)]" : "border-white/10"} pointer-events-none`} />
      <div className={`absolute w-[490px] h-[490px] rounded-full border transition-colors duration-300 ${selectedSkill?.ring === 3 ? "border-pink-400/50 shadow-[0_0_20px_rgba(244,114,182,0.2)]" : "border-white/10"} pointer-events-none`} />

      {/* Orbiting Satellite Skills (All Clickable!) */}
      {skillsData.map((skill, index) => {
        const isSelected = selectedSkill?.name === skill.name;

        return (
          <div
            key={index}
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            style={{
              animation: `orbit ${skill.speed} linear infinite`,
              animationDelay: skill.delay,
              animationPlayState: isSelected ? "paused" : "running",
              "--orbit-radius": `${skill.radius}px`,
            }}
          >
            <motion.button
              type="button"
              onClick={() => handleNodeClick(skill)}
              whileHover={{ scale: 1.25, zIndex: 40 }}
              whileTap={{ scale: 0.9 }}
              className={`pointer-events-auto cursor-none flex items-center justify-center px-3.5 py-1.5 rounded-full bg-gradient-to-r ${skill.color} text-white font-semibold text-xs md:text-sm border ${
                isSelected 
                  ? "border-yellow-300 ring-2 ring-yellow-400 scale-125 shadow-[0_0_25px_rgba(250,204,21,0.8)] z-30" 
                  : "border-white/10 shadow-lg"
              } ${skill.glow} transition-all duration-300 font-display focus:outline-none`}
            >
              <span>{skill.name}</span>
              {isSelected && <span className="ml-1.5 w-2 h-2 rounded-full bg-yellow-300 animate-ping inline-block" />}
            </motion.button>
          </div>
        );
      })}
      
    </div>
  );
}
