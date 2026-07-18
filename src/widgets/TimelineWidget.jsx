import { useState } from "react";
import { useCanvas } from "../components/CanvasContext";
import { motion, useTransform, AnimatePresence } from "framer-motion";
import { Clock, Briefcase, GraduationCap, Award, ChevronRight, CheckCircle2 } from "lucide-react";
import DraggablePanel from "../components/DraggablePanel";

const milestones = [
  {
    year: "2025 - SEKARANG",
    title: "Siswa Kelas XII PPLG A",
    org: "SMKN 2 Surakarta // Pengembangan Perangkat Lunak dan Gim",
    type: "Keahlian & Eksplorasi",
    icon: GraduationCap,
    color: "text-cyan-400 border-cyan-500/30 bg-cyan-500/10",
    badge: "Kelas Unggulan",
    desc: "Mendalami pengembangan aplikasi fullstack modern, arsitektur frontend dengan React & Tailwind CSS, serta perancangan antarmuka pengguna bergaya futuristik dengan performa tinggi."
  },
  {
    year: "2024 - 2025",
    title: "Pimpinan & Pengembang Proyek (PBL)",
    org: "SMKN 2 Surakarta // Praktikum PPLG",
    type: "Proyek Kolaboratif",
    icon: Award,
    color: "text-purple-400 border-purple-500/30 bg-purple-500/10",
    badge: "PBL Terbaik",
    desc: "Memimpin tim dalam merancang dan membangun sistem informasi sekolah berbasis web, integrasi API, serta optimasi UI/UX interaktif."
  },
  {
    year: "2023 - 2024",
    title: "Penguasaan Fondasi Rekayasa Perangkat Lunak",
    org: "SMKN 2 Surakarta // Lab PPLG",
    type: "Pemrograman Dasar",
    icon: Briefcase,
    color: "text-pink-400 border-pink-500/30 bg-pink-500/10",
    badge: "Struktur Data & OOP",
    desc: "Menguasai fundamental algoritma, pemrograman berorientasi objek, pengelolaan basis data relasional, dan kontrol versi dengan Git."
  },
  {
    year: "2023",
    title: "Masuk SMKN 2 Surakarta",
    org: "Surakarta, Jawa Tengah",
    type: "Awal Perjalanan",
    icon: GraduationCap,
    color: "text-emerald-400 border-emerald-500/30 bg-emerald-500/10",
    badge: "PPLG A",
    desc: "Terpilih masuk ke jurusan unggulan Pengembangan Perangkat Lunak dan Gim (PPLG A) di SMKN 2 Surakarta dengan ambisi tinggi menjadi Software Engineer profesional."
  }
];

export default function TimelineWidget() {
  const { mouseX, mouseY } = useCanvas();
  const [selectedIdx, setSelectedIdx] = useState(0);

  // Parallax offsets
  const shiftX = useTransform(mouseX, [-1, 1], [-12, 12]);
  const shiftY = useTransform(mouseY, [-1, 1], [-12, 12]);

  return (
    <div id="timeline" className="absolute top-[280vh] left-[5vw] md:left-[8vw] w-[90vw] md:w-[84vw] max-w-5xl z-20 select-none pointer-events-none">
      
      {/* Background Tagline */}
      <div className="absolute -top-12 left-0 text-purple-400/20 text-sm font-semibold tracking-wider font-mono">
        CHRONOLOGY // CAREER_TRAJECTORY
      </div>

      <DraggablePanel
        headerTitle="CHRONOLOGY // MATRIX"
        badge="CAREER_PATH"
        style={{ x: shiftX, y: shiftY }}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="glass-panel rounded-3xl p-6 md:p-10 pointer-events-auto shadow-2xl relative overflow-hidden bg-gray-950/85 border border-white/15"
      >
        {/* Glow accent behind */}
        <div className="absolute -bottom-20 -right-20 w-64 h-64 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 pb-6 border-b border-white/10">
          <div>
            <div className="text-cyan-400 text-xs font-bold uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Clock className="w-4 h-4" />
              <span>Timeline Matrix</span>
            </div>
            <h3 className="text-2xl md:text-4xl font-extrabold font-display text-white">
              Evolution of <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">Craft & Impact</span>
            </h3>
          </div>
          <div className="text-xs text-gray-400 font-mono">
            SELECT MILESTONE TO INSPECT LOGS
          </div>
        </div>

        {/* Chrono Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column: Interactive Year Selector List */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {milestones.map((item, index) => {
              const Icon = item.icon;
              const isSelected = selectedIdx === index;

              return (
                <motion.button
                  key={index}
                  onClick={() => setSelectedIdx(index)}
                  whileHover={{ x: 4 }}
                  className={`w-full text-left p-4 rounded-2xl border transition-all duration-300 flex items-center justify-between group cursor-pointer ${
                    isSelected
                      ? "bg-white/10 border-cyan-400/50 shadow-[0_0_25px_rgba(34,211,238,0.15)]"
                      : "bg-white/5 border-white/5 hover:border-white/20 hover:bg-white/10 opacity-70 hover:opacity-100"
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className={`p-2.5 rounded-xl border ${item.color} shrink-0`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-[11px] font-mono text-cyan-300/80 font-semibold">
                        {item.year}
                      </span>
                      <span className="block text-sm md:text-base font-bold text-white truncate font-display group-hover:text-cyan-300 transition-colors">
                        {item.title}
                      </span>
                    </div>
                  </div>
                  
                  <ChevronRight className={`w-4 h-4 transition-transform ${isSelected ? "text-cyan-400 translate-x-1" : "text-gray-600"}`} />
                </motion.button>
              );
            })}
          </div>

          {/* Right Column: Detailed Inspector Panel */}
          <div className="lg:col-span-7 bg-gray-950/60 border border-white/10 rounded-2xl p-6 md:p-8 min-h-[260px] flex flex-col justify-between relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedIdx}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="flex flex-col h-full justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-mono uppercase font-bold tracking-wider bg-white/10 text-gray-200 border border-white/10">
                      {milestones[selectedIdx].type}
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-mono uppercase font-bold tracking-wider text-cyan-300 bg-cyan-500/15 border border-cyan-500/30 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>{milestones[selectedIdx].badge}</span>
                    </span>
                  </div>

                  <h4 className="text-xl md:text-2xl font-bold font-display text-white mt-2">
                    {milestones[selectedIdx].title}
                  </h4>
                  <div className="text-xs font-mono text-purple-300 mt-1 mb-4">
                    {milestones[selectedIdx].org}
                  </div>

                  <p className="text-gray-300 text-sm md:text-base font-light leading-relaxed">
                    {milestones[selectedIdx].desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] font-mono text-gray-500">
                  <span>LOG_ENTRY #{selectedIdx + 101}</span>
                  <span>STATUS: VERIFIED // RIDHO_OS // SMKN 2 SURAKARTA</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </DraggablePanel>
      
    </div>
  );
}
