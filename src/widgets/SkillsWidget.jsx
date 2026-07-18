import { useState } from "react";
import { useCanvas } from "../components/CanvasContext";
import { motion, useTransform, AnimatePresence } from "framer-motion";
import SkillsGalaxy from "./SkillsGalaxy";
import { skillsData } from "../data/skillsData";
import { Award, Code, Check, Copy, Zap, ArrowLeft, Terminal, Layers } from "lucide-react";
import { playAudioBlip } from "../utils/audio";
import DraggablePanel from "../components/DraggablePanel";

export default function SkillsWidget() {
  const { mouseX, mouseY } = useCanvas();
  const [selectedSkill, setSelectedSkill] = useState(null);
  const [copied, setCopied] = useState(false);
  const [pulseEffect, setPulseEffect] = useState(false);

  // Mouse parallax
  const shiftX = useTransform(mouseX, [-1, 1], [-20, 20]);
  const shiftY = useTransform(mouseY, [-1, 1], [-10, 10]);
  const galaxyX = useTransform(mouseX, [-1, 1], [15, -15]);
  const galaxyY = useTransform(mouseY, [-1, 1], [15, -15]);

  const handleCopyCode = (codeText) => {
    playAudioBlip(850, "sine", 0.05);
    navigator.clipboard?.writeText(codeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleTriggerPulse = () => {
    playAudioBlip(950, "sawtooth", 0.15);
    setPulseEffect(true);
    setTimeout(() => setPulseEffect(false), 800);
  };

  return (
    <div id="skills" className="absolute top-[160vh] right-[5vw] md:right-[8vw] flex flex-col xl:flex-row items-center gap-12 z-20 select-none pointer-events-none">
      
      {/* Description / Holographic Inspector Panel (Draggable!) */}
      <DraggablePanel
        headerTitle="INSPECTOR // TECH_STACK"
        badge="SKILLS_MOD"
        style={{ x: shiftX, y: shiftY }}
        className="glass-panel rounded-3xl p-6 md:p-8 w-[90vw] max-w-md pointer-events-auto shadow-2xl relative overflow-hidden border border-white/15 bg-gray-950/85 backdrop-blur-2xl"
      >
        {pulseEffect && (
          <div className="absolute inset-0 bg-cyan-400/20 animate-pulse pointer-events-none z-0" />
        )}

        <AnimatePresence mode="wait">
          {!selectedSkill ? (
            /* Default Overview State */
            <motion.div
              key="overview"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.3 }}
              className="relative z-10"
            >
              <div className="text-purple-400 text-xs font-bold uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                <Award className="w-4 h-4" />
                <span>Konstelasi Keahlian Interaktif</span>
              </div>

              <h3 className="text-2xl md:text-3xl font-bold font-display text-white mb-4 leading-tight">
                Teknologi <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">SMKN 2 Solo</span>
              </h3>

              <p className="text-gray-300 text-sm font-light leading-relaxed mb-5">
                Silakan <strong className="text-cyan-300 font-semibold">klik/pencet tombol teknologi mana saja</strong> pada orbit galaksi di kanan (atau tombol <strong className="text-purple-300">Core</strong> di tengah) untuk melihat tingkat kemahiran, proyek yang menggunakan teknologi tersebut, serta cuplikan kode nyata.
              </p>

              {/* Quick interactive chips */}
              <div className="pt-3 border-t border-white/10">
                <div className="text-[11px] font-mono text-gray-400 mb-2.5 flex items-center gap-1.5">
                  <Layers className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Coba klik cepat salah satu node:</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skillsData.slice(0, 4).map((item, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        playAudioBlip(750, "sine", 0.05);
                        setSelectedSkill(item);
                      }}
                      className="px-3 py-1 rounded-full bg-white/5 hover:bg-cyan-500/20 border border-white/10 hover:border-cyan-400/40 text-xs text-cyan-300 transition-all cursor-none"
                    >
                      {item.name}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            /* Holographic Skill Details State */
            <motion.div
              key="details"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="relative z-10"
            >
              {/* Top Navigation / Close Bar */}
              <div className="flex items-center justify-between pb-3 border-b border-white/10 mb-4">
                <button
                  type="button"
                  onClick={() => {
                    playAudioBlip(550, "sine", 0.05);
                    setSelectedSkill(null);
                  }}
                  className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-cyan-300 font-mono transition-colors cursor-none group"
                >
                  <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
                  <span>Kembali ke Galaksi</span>
                </button>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-purple-500/20 text-purple-300 border border-purple-500/30 font-bold uppercase">
                  {selectedSkill.category}
                </span>
              </div>

              {/* Skill Header */}
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-2xl md:text-3xl font-black font-display text-white tracking-tight">
                  {selectedSkill.name}
                </h4>
                <div className="text-right">
                  <span className="text-lg font-bold font-mono text-cyan-300">{selectedSkill.level}%</span>
                  <div className="text-[10px] font-mono text-gray-400 uppercase">Mastery Level</div>
                </div>
              </div>

              {/* Animated Progress Gauge */}
              <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden mb-4 p-0.5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${selectedSkill.level}%` }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 shadow-[0_0_12px_rgba(34,211,238,0.8)]"
                />
              </div>

              {/* Description */}
              <p className="text-gray-300 text-xs md:text-sm font-light leading-relaxed mb-4">
                {selectedSkill.desc}
              </p>

              {/* Projects Used In */}
              <div className="bg-white/5 rounded-xl p-3 border border-white/10 mb-4 font-mono text-xs">
                <div className="text-cyan-400 text-[10px] uppercase font-bold mb-1 flex items-center gap-1">
                  <Terminal className="w-3 h-3" />
                  <span>Penerapan Proyek:</span>
                </div>
                <div className="text-gray-200">{selectedSkill.projects}</div>
              </div>

              {/* Interactive Code Snippet Box */}
              {selectedSkill.code && (
                <div className="relative bg-gray-900/90 rounded-xl p-3 border border-cyan-500/30 mb-4 font-mono text-[11px] text-cyan-200 overflow-x-auto shadow-inner group">
                  <div className="flex items-center justify-between text-[10px] text-gray-500 mb-1 border-b border-white/5 pb-1">
                    <span className="flex items-center gap-1 text-gray-400"><Code className="w-3 h-3 text-purple-400" /> SNIPPET CONSOLE</span>
                    <button
                      type="button"
                      onClick={() => handleCopyCode(selectedSkill.code)}
                      className="text-gray-400 hover:text-cyan-300 flex items-center gap-1 transition-colors cursor-none"
                    >
                      {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      <span>{copied ? "Tersalin" : "Salin"}</span>
                    </button>
                  </div>
                  <code>{selectedSkill.code}</code>
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex items-center gap-3 mt-4 pt-2 border-t border-white/10">
                <button
                  type="button"
                  onClick={handleTriggerPulse}
                  className="flex-1 py-2 px-3 rounded-xl bg-gradient-to-r from-cyan-500/20 to-purple-500/20 hover:from-cyan-500/30 hover:to-purple-500/30 border border-cyan-500/40 text-cyan-300 text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-none group"
                >
                  <Zap className="w-3.5 h-3.5 text-yellow-300 group-hover:scale-125 transition-transform" />
                  <span>Simulasi Sinyal Node</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    playAudioBlip(500, "sine", 0.05);
                    setSelectedSkill(null);
                  }}
                  className="py-2 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 text-xs font-medium transition-colors cursor-none"
                >
                  Tutup
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </DraggablePanel>

      {/* Orbiting Galaxy Component (Also Draggable!) */}
      <DraggablePanel
        headerTitle="ORBIT // CONSTELLATION"
        badge="GALAXY_CORE"
        style={{ x: galaxyX, y: galaxyY }}
        className="glass-panel rounded-3xl p-4 md:p-6 shadow-2xl bg-gray-950/70 border border-white/10 flex items-center justify-center pointer-events-auto"
      >
        <SkillsGalaxy 
          selectedSkill={selectedSkill} 
          onSelectSkill={setSelectedSkill} 
        />
      </DraggablePanel>
      
    </div>
  );
}
