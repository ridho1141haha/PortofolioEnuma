import { useState } from "react";
import { motion, useDragControls } from "framer-motion";
import { GripHorizontal, Move } from "lucide-react";
import { playAudioBlip } from "../utils/audio";

export default function DraggablePanel({ 
  children, 
  className = "", 
  style = {}, 
  headerTitle = "DRAG PANEL",
  badge = "GRID_OS",
  dragConstraints = false,
  initial,
  whileInView,
  viewport,
  transition,
  onClick
}) {
  const [isDragging, setIsDragging] = useState(false);
  const dragControls = useDragControls();

  const handleDragStart = () => {
    setIsDragging(true);
    playAudioBlip(340, "sawtooth", 0.05);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
    playAudioBlip(240, "triangle", 0.06);
  };

  return (
    <motion.div
      initial={initial}
      whileInView={whileInView}
      viewport={viewport}
      transition={transition}
      style={style}
      className="pointer-events-auto select-none relative"
    >
      <motion.div
        drag={dragConstraints ? dragConstraints : true}
        dragListener={false}
        dragControls={dragControls}
        dragMomentum={false}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onClick={onClick}
        whileDrag={{ 
          scale: 1.02, 
          zIndex: 9999,
          boxShadow: "0 0 50px rgba(34, 211, 238, 0.6)",
        }}
        whileHover={{ zIndex: 100 }}
        className={`relative transition-colors duration-300 ${
          isDragging ? "border-cyan-400/80 bg-gray-950/95 shadow-2xl ring-2 ring-cyan-400/50" : ""
        } ${className}`}
      >
        {/* Cyberpunk Drag Handle Header Bar */}
        <div 
          onPointerDown={(e) => dragControls.start(e)}
          style={{ touchAction: "none" }}
          title="Tahan & geser header ini untuk memindahkan panel ke mana saja"
          className="flex items-center justify-between px-4 py-2.5 bg-white/10 hover:bg-cyan-500/20 active:bg-cyan-500/30 border-b border-white/15 text-[11px] font-mono text-gray-300 select-none cursor-grab active:cursor-grabbing transition-colors group"
        >
          <div className="flex items-center gap-2 text-cyan-300 font-bold tracking-wider uppercase">
            <GripHorizontal className={`w-4 h-4 transition-transform group-hover:scale-110 ${isDragging ? "animate-pulse text-yellow-300" : "text-cyan-400"}`} />
            <span>{headerTitle}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="text-[10px] text-cyan-300 font-semibold uppercase tracking-wider flex items-center gap-1 bg-cyan-500/15 px-2 py-0.5 rounded border border-cyan-500/30 group-hover:border-cyan-400/60 shadow-sm">
              <Move className="w-3 h-3 animate-bounce" />
              <span>GESER DI SINI</span>
            </span>
            <span className="px-1.5 py-0.5 rounded bg-purple-500/20 text-purple-300 text-[10px] border border-purple-500/30 uppercase font-semibold">
              {badge}
            </span>
            <span className={`w-2 h-2 rounded-full inline-block ${isDragging ? "bg-yellow-300 animate-ping" : "bg-cyan-400"}`} />
          </div>
        </div>

        {/* Panel Body Content */}
        <div className="relative z-10 cursor-default">
          {children}
        </div>
      </motion.div>
    </motion.div>
  );
}
