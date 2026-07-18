import { useCanvas } from "../components/CanvasContext";
import { motion, useTransform } from "framer-motion";
import { Award, Zap, Code, ShieldCheck } from "lucide-react";
import DraggablePanel from "../components/DraggablePanel";

const stats = [
  {
    id: 1,
    label: "Core Frameworks",
    value: "React 19 / Vite",
    sub: "Next.js & Electron",
    icon: Code,
    color: "text-cyan-400",
    glow: "rgba(34, 211, 238, 0.2)",
    pos: "top-0 left-0",
  },
  {
    id: 2,
    label: "Animations Engine",
    value: "Framer Motion",
    sub: "3D Spline / Three.js",
    icon: Zap,
    color: "text-purple-400",
    glow: "rgba(192, 132, 252, 0.2)",
    pos: "top-[150px] md:top-[120px] left-[150px] md:left-[240px]",
  },
  {
    id: 3,
    label: "Git Commits",
    value: "1,200+",
    sub: "Open-source projects",
    icon: Award,
    color: "text-pink-400",
    glow: "rgba(244, 114, 182, 0.2)",
    pos: "top-[280px] md:top-[240px] left-[20px] md:left-[40px]",
  },
  {
    id: 4,
    label: "Performance Audit",
    value: "100%",
    sub: "Perfect Lighthouse score",
    icon: ShieldCheck,
    color: "text-emerald-400",
    glow: "rgba(52, 211, 153, 0.2)",
    pos: "top-[400px] md:top-[360px] left-[180px] md:left-[280px]",
  },
];

export default function StatsWidget() {
  const { mouseX, mouseY } = useCanvas();

  // Create subtle mouse shift values
  const shiftX = useTransform(mouseX, [-1, 1], [-15, 15]);
  const shiftY = useTransform(mouseY, [-1, 1], [-15, 15]);

  return (
    <div id="metrics" className="absolute top-[310vh] left-[5vw] md:left-[10vw] w-[90vw] md:w-[600px] h-[550px] z-10 pointer-events-none select-none">
      
      {/* Background Stats Tagline */}
      <div className="absolute -top-12 left-0 text-cyan-400/20 text-sm font-semibold tracking-wider font-mono">
        SYSTEM_METRICS // CORE_TELEMETRY
      </div>

      {/* Floating scattered stats nodes */}
      <motion.div style={{ x: shiftX, y: shiftY }} className="relative w-full h-full">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={stat.id} className={`absolute ${stat.pos} pointer-events-auto`}>
              <DraggablePanel
                headerTitle={`METRIC // 0${stat.id}`}
                badge="SYS_LOG"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="glass-panel rounded-2xl p-5 w-64 cursor-none group bg-gray-950/80 border border-white/15 shadow-xl"
              >
                {/* Glow effect */}
                <div 
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-40 transition-opacity duration-300 blur-lg"
                  style={{ backgroundColor: stat.glow }}
                />

                <div className="relative z-10 flex items-start gap-4">
                  <div className={`p-2 rounded-lg bg-white/5 border border-white/5 ${stat.color} group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-gray-500 font-bold uppercase tracking-wider">
                      {stat.label}
                    </span>
                    <span className="block text-xl font-extrabold text-white mt-1 font-display">
                      {stat.value}
                    </span>
                    <span className="block text-xs text-gray-400 font-light mt-0.5">
                      {stat.sub}
                    </span>
                  </div>
                </div>
              </DraggablePanel>
            </div>
          );
        })}
      </motion.div>
      
    </div>
  );
}
