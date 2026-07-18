import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import DraggablePanel from "../components/DraggablePanel";

// Project Data
const projects = [
  {
    id: 1,
    title: "Neo-City Grid",
    category: "Generative Environment",
    description: "An interactive, procedurally generated 3D cyberpunk grid simulating city traffic and network routing algorithms in real-time.",
    image: "/project1.png",
    color: "from-cyan-500/20 to-blue-500/10",
    borderColor: "group-hover:border-cyan-400/50",
    glowColor: "rgba(34, 211, 238, 0.4)",
    tagColor: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
    pos: "top-[10vh] left-[5vw] md:left-[10vw] z-20",
    driftY: [-10, 10, -10],
    duration: 6,
  },
  {
    id: 2,
    title: "Neuro-Link Core",
    category: "Neural Interactive UI",
    description: "An experimental audio-reactive interface connected to artificial synapses, exploring how AI systems can visualize thought vectors.",
    image: "/project2.png",
    color: "from-purple-500/20 to-indigo-500/10",
    borderColor: "group-hover:border-purple-400/50",
    glowColor: "rgba(192, 132, 252, 0.4)",
    tagColor: "bg-purple-500/10 text-purple-400 border-purple-500/20",
    pos: "top-[35vh] right-[5vw] md:right-[12vw] z-10",
    driftY: [15, -15, 15],
    duration: 8,
  },
  {
    id: 3,
    title: "Aura Prism",
    category: "Raymarched Audio Visuals",
    description: "A GPU-driven audio visualizer rendering refracting glass materials and light prisms dynamically changing based on ambient inputs.",
    image: "/project3.png",
    color: "from-pink-500/20 to-rose-500/10",
    borderColor: "group-hover:border-pink-400/50",
    glowColor: "rgba(244, 114, 182, 0.4)",
    tagColor: "bg-pink-500/10 text-pink-400 border-pink-500/20",
    pos: "top-[70vh] left-[10vw] md:left-[25vw] z-20",
    driftY: [-20, 20, -20],
    duration: 7,
  },
];

// Interactive 3D Tilt & Draggable Card Component
function ProjectCard({ project }) {
  const cardRef = useRef(null);
  
  // Motion values for tilt angles
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Springs for smooth tilt transitions
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [15, -15]), { damping: 25, stiffness: 200 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-15, 15]), { damping: 25, stiffness: 200 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    
    const normalizedX = (e.clientX - rect.left) / rect.width - 0.5;
    const normalizedY = (e.clientY - rect.top) / rect.height - 0.5;
    
    x.set(normalizedX);
    y.set(normalizedY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ y: project.driftY }}
      transition={{
        y: {
          duration: project.duration,
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut",
        }
      }}
      className={`absolute ${project.pos} max-w-sm md:max-w-md w-[85vw] md:w-96 pointer-events-auto`}
    >
      <DraggablePanel
        headerTitle={`CREATION // 0${project.id}`}
        badge={project.category}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="rounded-2xl glass-panel p-5 cursor-none group select-none overflow-hidden bg-gray-950/80 border border-white/15 shadow-2xl"
      >
        {/* 3D Depth Card Content */}
        <div style={{ transform: "translateZ(30px)" }} className="relative flex flex-col h-full">
          {/* Glow effect behind image */}
          <div 
            className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-40 transition-opacity duration-500 blur-xl z-0"
            style={{ backgroundColor: project.glowColor }}
          />

          {/* Project Image */}
          <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-white/5 z-10 mb-4 bg-gray-950">
            <img 
              src={project.image} 
              alt={project.title} 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-90 contrast-105"
            />
            <div className={`absolute top-3 left-3 px-3 py-1 text-[10px] font-bold rounded-full border bg-black/60 backdrop-blur-md uppercase tracking-wider ${project.tagColor}`}>
              {project.category}
            </div>
          </div>

          {/* Card Title & Info */}
          <div className="z-10 mt-2">
            <h3 className="text-xl md:text-2xl font-bold font-display text-white group-hover:text-cyan-300 transition-colors">
              {project.title}
            </h3>
            
            {/* Expanded detail section on hover */}
            <div className="h-0 group-hover:h-auto overflow-hidden opacity-0 group-hover:opacity-100 transition-all duration-500 ease-out">
              <p className="mt-3 text-sm font-light text-gray-400 leading-relaxed">
                {project.description}
              </p>
              
              <div className="mt-5 flex items-center gap-4 border-t border-white/5 pt-4">
                <a 
                  href="https://github.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-gray-300 hover:text-white transition-colors"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>Codebase</span>
                </a>
                
                <a 
                  href="https://demo.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="ml-auto inline-flex items-center gap-1 text-xs text-cyan-400 hover:text-cyan-300 font-semibold"
                >
                  <span>Live Experiment</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </DraggablePanel>
    </motion.div>
  );
}

export default function ProjectsWidget() {
  return (
    <div id="projects" className="absolute top-[180vh] left-0 w-full h-[150vh] z-10 pointer-events-none select-none">
      
      {/* Section Backdrop Label */}
      <div className="sticky top-12 left-0 w-full flex justify-between px-6 md:px-12 pointer-events-none z-0">
        <h2 className="text-gray-800/10 text-6xl md:text-[8vw] font-black font-display uppercase tracking-widest leading-none">
          CREATIONS
        </h2>
        <div className="text-right text-[10px] md:text-xs font-semibold tracking-[0.2em] text-cyan-500/20 uppercase mt-4">
          Interactive Canvas // Hover to Expand
        </div>
      </div>

      {/* Scattered Floating Cards */}
      <div className="relative w-full h-full">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
      
    </div>
  );
}
