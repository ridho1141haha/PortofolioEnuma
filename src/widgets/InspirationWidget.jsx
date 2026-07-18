import { useState, useEffect } from "react";
import { useCanvas } from "../components/CanvasContext";
import { motion, useTransform } from "framer-motion";
import { Play, Pause, SkipForward, Volume2, Music, Disc } from "lucide-react";
import DraggablePanel from "../components/DraggablePanel";

const tracks = [
  { id: 1, title: "Neon Drive", artist: "Synthwave Horizon", duration: "3:42" },
  { id: 2, title: "Cyber Rain", artist: "Lo-Fi Network", duration: "4:15" },
  { id: 3, title: "Solar Winds", artist: "Ambient Aether", duration: "5:04" },
];

export default function InspirationWidget() {
  const { mouseX, mouseY } = useCanvas();
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [progress, setProgress] = useState(30);
  const [volume, setVolume] = useState(70);

  // Parallax offsets
  const shiftX = useTransform(mouseX, [-1, 1], [-15, 15]);
  const shiftY = useTransform(mouseY, [-1, 1], [-20, 20]);

  const currentTrack = tracks[currentTrackIndex];

  // Progress Bar simulation
  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            handleNextTrack();
            return 0;
          }
          return prev + 0.5;
        });
      }, 500);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleNextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % tracks.length);
    setProgress(0);
  };

  return (
    <div id="audio" className="absolute top-[235vh] left-[5vw] md:left-[8vw] z-20 select-none pointer-events-none">
      
      {/* Background Stats Tagline */}
      <div className="absolute -top-12 left-0 text-purple-400/20 text-sm font-semibold tracking-wider font-mono">
        INSPIRATION_DECK // AMBIENT_MIX
      </div>

      <DraggablePanel
        headerTitle="SOUNDBOARD // DECK"
        badge="AUDIO_MIX"
        style={{ x: shiftX, y: shiftY }}
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="glass-panel rounded-3xl p-6 w-80 md:w-96 pointer-events-auto shadow-2xl relative overflow-hidden bg-gray-950/85 border border-white/15"
      >
        {/* Glow effect */}
        <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-purple-500/10 blur-3xl pointer-events-none" />

        <div className="flex items-center gap-5">
          {/* Album Art / Rotating Disc */}
          <div className="relative w-20 h-20 rounded-2xl bg-gray-950/80 border border-white/5 flex items-center justify-center overflow-hidden group">
            {isPlaying ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
                className="text-cyan-400"
              >
                <Disc className="w-10 h-10" />
              </motion.div>
            ) : (
              <Music className="w-8 h-8 text-gray-500" />
            )}
            
            {/* Ambient soundwave pulses */}
            {isPlaying && (
              <div className="absolute bottom-2 flex items-end justify-center gap-0.5 w-full h-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <motion.div
                    key={i}
                    animate={{ height: ["20%", "100%", "20%"] }}
                    transition={{
                      repeat: Infinity,
                      duration: 0.5 + i * 0.1,
                      ease: "easeInOut",
                    }}
                    className="w-1 bg-cyan-400 rounded-full"
                  />
                ))}
              </div>
            )}
          </div>

          {/* Track Info */}
          <div className="flex-1 min-w-0">
            <span className="block text-[10px] text-purple-400 font-bold uppercase tracking-wider">
              Soundboard
            </span>
            <span className="block text-lg font-bold text-white mt-0.5 truncate font-display">
              {currentTrack.title}
            </span>
            <span className="block text-xs text-gray-400 truncate">
              {currentTrack.artist}
            </span>
          </div>
        </div>

        {/* Custom Progress Bar */}
        <div className="mt-6">
          <div className="relative w-full h-1 bg-white/5 rounded-full overflow-hidden">
            <div 
              className="absolute left-0 top-0 h-full bg-gradient-to-r from-cyan-400 to-purple-500 transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between items-center text-[10px] text-gray-500 font-mono mt-2">
            <span>0:45</span>
            <span>{currentTrack.duration}</span>
          </div>
        </div>

        {/* Player Controls */}
        <div className="mt-5 flex items-center justify-between gap-4">
          {/* Volumne Slider */}
          <div className="flex items-center gap-2 text-gray-400 w-28 md:w-36">
            <Volume2 className="w-4 h-4 text-gray-500" />
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              className="w-full h-1 bg-white/5 rounded-full appearance-none cursor-none accent-cyan-400"
              style={{
                background: `linear-gradient(to right, #22d3ee ${volume}%, rgba(255,255,255,0.05) ${volume}%)`
              }}
            />
          </div>

          {/* Playback Buttons */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-3 rounded-full bg-white/5 border border-white/5 hover:border-cyan-400/30 hover:bg-cyan-500/10 text-white transition-all duration-300"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 text-cyan-400 fill-cyan-400/10" />
              ) : (
                <Play className="w-4 h-4 text-gray-200 fill-white/10" />
              )}
            </button>
            
            <button 
              onClick={handleNextTrack}
              className="p-3 rounded-full bg-white/5 border border-white/5 hover:border-purple-400/30 hover:bg-purple-500/10 text-gray-400 hover:text-white transition-all duration-300"
            >
              <SkipForward className="w-4 h-4" />
            </button>
          </div>
        </div>
      </DraggablePanel>
      
    </div>
  );
}
