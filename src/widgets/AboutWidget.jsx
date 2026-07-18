import { useCanvas } from "../components/CanvasContext";
import { useTransform } from "framer-motion";
import { Github, Twitter, Linkedin, Mail, ExternalLink } from "lucide-react";
import DraggablePanel from "../components/DraggablePanel";

export default function AboutWidget() {
  const { mouseX, mouseY } = useCanvas();

  // Create parallax offsets
  const cardX = useTransform(mouseX, [-1, 1], [-20, 20]);
  const cardY = useTransform(mouseY, [-1, 1], [-15, 15]);

  const imgX = useTransform(mouseX, [-1, 1], [30, -30]);
  const imgY = useTransform(mouseY, [-1, 1], [25, -25]);

  return (
    <div id="about" className="absolute top-[100vh] left-0 w-full min-h-screen flex items-center justify-center px-4 md:px-12 py-20 z-10 select-none">
      <div className="relative max-w-5xl w-full flex flex-col md:flex-row items-center justify-between gap-12 md:gap-16">
        
        {/* Floating Abstract Avatar (Left) */}
        <DraggablePanel
          headerTitle="AVATAR // ID"
          badge="XII_PPLG_A"
          style={{ x: imgX, y: imgY }}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, type: "spring" }}
          className="relative w-72 h-72 md:w-96 md:h-96 z-20 pointer-events-auto cursor-none group rounded-[30%_70%_70%_30%_/_30%_30%_70%_70%] overflow-hidden glass-panel bg-gray-900/50 border border-white/10"
        >
          {/* Glowing Aura Behind Avatar */}
          <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500 to-purple-600 rounded-[30%_70%_70%_30%_/_30%_30%_70%_70%] blur-2xl opacity-40 group-hover:opacity-60 transition-opacity duration-500 animate-[pulse_6s_infinite]" />
          
          {/* Avatar frame */}
          <div className="w-full h-full rounded-[30%_70%_70%_30%_/_30%_30%_70%_70%] overflow-hidden border-2 border-white/10 group-hover:border-cyan-400/40 transition-colors duration-500 shadow-2xl bg-gray-900/40 backdrop-blur-md">
            <img 
              src="/about-avatar.png" 
              alt="Ridho Alhasan Digital Identity" 
              className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-700 filter brightness-95 contrast-105 mix-blend-screen md:mix-blend-normal"
            />
          </div>
        </DraggablePanel>

        {/* Bio Text Card (Right, overlaps background) */}
        <DraggablePanel
          headerTitle="BIO_MATRIX // PROFILE"
          badge="SMKN_2_SOLO"
          style={{ x: cardX, y: cardY }}
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative glass-panel rounded-3xl p-8 md:p-12 max-w-xl z-10 pointer-events-auto bg-gray-950/85 border border-white/15"
        >
          {/* Floating badge */}
          <div className="text-cyan-400 text-xs font-bold uppercase tracking-wider mb-3 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span>Siswa PPLG A // SMKN 2 Surakarta</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-extrabold font-display text-white mb-6 leading-tight">
            Membangun <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Masa Depan Web</span>
          </h2>

          <p className="text-gray-300 text-base md:text-lg font-light leading-relaxed mb-6">
            Halo, saya <strong className="text-white font-medium">Ridho Alhasan</strong>, siswa kelas <strong className="text-cyan-300 font-medium">XII PPLG A</strong> (Pengembangan Perangkat Lunak dan Gim) di <strong className="text-purple-300 font-medium">SMKN 2 Surakarta</strong>. Saya berfokus pada pengembangan web modern, arsitektur frontend berkinerja tinggi, dan desain interaktif bergaya masa depan.
          </p>

          <p className="text-gray-400 text-sm md:text-base font-light leading-relaxed mb-8">
            Bagi saya, kode bukan sekadar alat untuk menampilkan tata letak, melainkan kuas digital untuk menciptakan pengalaman visual yang dinamis, responsif, dan hidup.
          </p>

          {/* Social Icons Grid */}
          <div className="flex flex-wrap items-center gap-4">
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3.5 rounded-full bg-white/5 border border-white/10 hover:border-cyan-400/40 hover:bg-cyan-500/10 text-gray-300 hover:text-cyan-400 transition-all duration-300 group"
            >
              <Github className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </a>
            <a 
              href="https://twitter.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3.5 rounded-full bg-white/5 border border-white/10 hover:border-purple-400/40 hover:bg-purple-500/10 text-gray-300 hover:text-purple-400 transition-all duration-300 group"
            >
              <Twitter className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </a>
            <a 
              href="https://linkedin.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3.5 rounded-full bg-white/5 border border-white/10 hover:border-pink-400/40 hover:bg-pink-500/10 text-gray-300 hover:text-pink-400 transition-all duration-300 group"
            >
              <Linkedin className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </a>
            <a 
              href="mailto:ridhoalhasan@smkn2-solo.sch.id"
              className="p-3.5 rounded-full bg-white/5 border border-white/10 hover:border-emerald-400/40 hover:bg-emerald-500/10 text-gray-300 hover:text-emerald-400 transition-all duration-300 group"
            >
              <Mail className="w-5 h-5 group-hover:scale-110 transition-transform" />
            </a>
            
            <a 
              href="#projects" 
              className="ml-auto inline-flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-semibold text-sm shadow-lg hover:shadow-cyan-500/20 transition-all duration-300"
            >
              <span>View Projects</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </DraggablePanel>
        
      </div>
    </div>
  );
}
