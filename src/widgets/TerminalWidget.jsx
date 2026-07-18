import { useState, useRef, useEffect } from "react";
import { useCanvas } from "../components/CanvasContext";
import { useTransform } from "framer-motion";
import { Terminal as TerminalIcon, CornerDownLeft, Sparkles, Shield, Cpu } from "lucide-react";
import { playAudioBlip } from "../utils/audio";
import DraggablePanel from "../components/DraggablePanel";

const initialLogs = [
  { type: "system", text: "RIDHO_OS v2026.4 // INITIALIZING COMMAND CONSOLE..." },
  { type: "system", text: "SECURITY CLEARANCE: LEVEL 5 // SMKN 2 SURAKARTA PROTOCOL ACTIVE." },
  { type: "info", text: "Ketik 'help' dan tekan ENTER untuk melihat daftar perintah interaktif." }
];

export default function TerminalWidget() {
  const { mouseX, mouseY } = useCanvas();
  const [inputVal, setInputVal] = useState("");
  const [logs, setLogs] = useState(initialLogs);
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  // Parallax shift
  const shiftX = useTransform(mouseX, [-1, 1], [-15, 15]);
  const shiftY = useTransform(mouseY, [-1, 1], [-15, 15]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  const handleCommand = (e) => {
    e.preventDefault();
    const cmd = inputVal.trim().toLowerCase();
    if (!cmd) return;

    playAudioBlip(750, "sine", 0.05);

    const newLogs = [...logs, { type: "user", text: `> ${inputVal}` }];
    setInputVal("");

    switch (cmd) {
      case "help":
        newLogs.push({
          type: "output",
          text: `DAFTAR PERINTAH TERSEDIA:
  help      - Menampilkan matriks perintah ini
  whoami    - Menampilkan identitas dan asal sekolah
  skills    - Melihat keahlian & teknologi yang dikuasai
  projects  - Daftar proyek dan eksperimen aktif
  secret    - Membuka pesan Easter Egg rahasia
  matrix    - Memicu simulasi aliran data digital
  clear     - Membersihkan riwayat terminal`
        });
        break;
      case "whoami":
        newLogs.push({
          type: "output",
          text: `IDENTITAS: Ridho Alhasan // Siswa Kelas XII PPLG A di SMKN 2 Surakarta.
KEAHLIAN: Pengembangan Perangkat Lunak dan Gim, Frontend Web Modern (React & Tailwind), dan Desain Interaktif.
LOKASI: Surakarta, Jawa Tengah, Indonesia.`
        });
        break;
      case "skills":
        newLogs.push({
          type: "output",
          text: `CORE STACK: React 19, Tailwind CSS v4, Framer Motion, JavaScript/TypeScript, Node.js.
3D / GRAPHICS: WebGL, Framer Motion Springs, Custom Canvas UI.
ALAT & SISTEM: Git, Vite, Oxlint, Figma, Web Audio API.`
        });
        break;
      case "projects":
        newLogs.push({
          type: "output",
          text: `PROYEK AKTIF:
  [01] Neo-City Grid    - Simulasi lalu lintas dan jaringan digital 3D interaktif.
  [02] Neuro-Link Core  - Antarmuka audio-reaktif bergaya cyberpunk.
  [03] Aura Prism       - Visualisasi cahaya dan kaca dinamis dengan GPU shaders.`
        });
        break;
      case "secret":
        playAudioBlip(900, "square", 0.15);
        newLogs.push({
          type: "secret",
          text: `★★ ACCESS GRANTED: CONFIDENTIAL KEY DISCOVERED ★★
SYSTEM FLAG: [RIDHO_ALHASAN_XII_PPLG_A_SMKN2_SOLO_2026]
Selamat! Kamu telah menemukan kode rahasia sistem Ridho.`
        });
        break;
      case "matrix":
        newLogs.push({
          type: "matrix",
          text: `01010010 01001001 01000100 01001000 01001111 // SMKN 2 SURAKARTA CONNECTED
[DECRYPTING STREAM...] -> SYNAPSE COHERENCE 99.9% -> ALL NODES ONLINE.`
        });
        break;
      case "clear":
        setLogs([
          { type: "system", text: "CONSOLE BUFFER WIPED // RIDHO_OS READY." }
        ]);
        return;
      default:
        newLogs.push({
          type: "error",
          text: `Perintah tidak dikenali: '${cmd}'. Ketik 'help' untuk melihat daftar perintah yang valid.`
        });
    }

    setLogs(newLogs);
  };

  return (
    <div id="terminal" className="absolute top-[365vh] left-[5vw] md:left-[10vw] w-[90vw] md:w-[80vw] max-w-4xl z-20 select-none pointer-events-none">
      
      {/* Background Tagline */}
      <div className="absolute -top-12 left-0 text-cyan-400/20 text-sm font-semibold tracking-wider font-mono">
        COMMAND_CENTER // INTERACTIVE_CONSOLE
      </div>

      <DraggablePanel
        headerTitle="RIDHO_OS // CONSOLE"
        badge="TERMINAL_v1"
        style={{ x: shiftX, y: shiftY }}
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        onClick={() => inputRef.current?.focus()}
        className="glass-panel rounded-3xl p-6 md:p-8 pointer-events-auto shadow-2xl border border-white/15 bg-gray-950/85 backdrop-blur-2xl cursor-text relative overflow-hidden"
      >
        {/* Terminal Header Bar */}
        <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 mr-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80" />
              <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
            </div>
            <TerminalIcon className="w-4 h-4 text-cyan-400" />
            <span className="text-xs font-mono font-bold text-gray-300">
              ridho@console: ~ (interactive)
            </span>
          </div>
          <div className="flex items-center gap-3 text-[11px] font-mono text-gray-500">
            <span className="hidden sm:inline flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-purple-400 inline animate-pulse" />
              <Shield className="w-3 h-3 text-emerald-400 inline" /> SECURE_BASH
            </span>
            <span className="text-cyan-400/80">UTF-8</span>
          </div>
        </div>

        {/* Console Log Buffer */}
        <div className="font-mono text-xs md:text-sm max-h-[260px] overflow-y-auto pr-2 space-y-2 selection:bg-cyan-500/30 selection:text-cyan-100">
          {logs.map((log, idx) => {
            let style = "text-gray-300";
            if (log.type === "system") style = "text-gray-500 italic";
            if (log.type === "info") style = "text-cyan-300/90";
            if (log.type === "user") style = "text-purple-300 font-bold";
            if (log.type === "output") style = "text-emerald-300/90 whitespace-pre-wrap";
            if (log.type === "error") style = "text-rose-400 font-semibold";
            if (log.type === "secret") style = "text-amber-300 font-bold bg-amber-500/10 p-2 rounded border border-amber-500/30 whitespace-pre-wrap";
            if (log.type === "matrix") style = "text-cyan-400 font-bold bg-cyan-500/10 p-2 rounded border border-cyan-500/30";

            return (
              <div key={idx} className={`${style} leading-relaxed break-words`}>
                {log.text}
              </div>
            );
          })}
          <div ref={bottomRef} />
        </div>

        {/* Input Prompt Form */}
        <form onSubmit={handleCommand} className="mt-4 pt-3 border-t border-white/10 flex items-center gap-2 font-mono">
          <span className="text-cyan-400 font-bold flex items-center gap-1 shrink-0">
            <Cpu className="w-3.5 h-3.5 text-purple-400" />
            <span>ridho:$</span>
          </span>
          <input
            ref={inputRef}
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Type 'help' or 'secret'..."
            className="flex-1 bg-transparent border-none outline-none text-white font-mono text-xs md:text-sm placeholder:text-gray-600 cursor-text"
          />
          <button
            type="submit"
            className="px-3 py-1 rounded bg-white/5 hover:bg-cyan-500/20 text-gray-400 hover:text-cyan-300 text-xs font-semibold border border-white/10 transition-colors flex items-center gap-1 shrink-0"
          >
            <span>EXEC</span>
            <CornerDownLeft className="w-3 h-3" />
          </button>
        </form>

      </DraggablePanel>
      
    </div>
  );
}
