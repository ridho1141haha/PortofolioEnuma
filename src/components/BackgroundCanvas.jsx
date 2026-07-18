import { motion } from "framer-motion";

export default function BackgroundCanvas() {
  // Drift configurations for different background orbs
  const orbs = [
    {
      color: "bg-cyan-500/20",
      size: "w-[40vw] h-[40vw] md:w-[35rem] md:h-[35rem]",
      x: [0, 100, -50, 0],
      y: [0, -120, 80, 0],
      duration: 25,
      delay: 0,
      position: "-top-20 -left-20",
    },
    {
      color: "bg-purple-500/15",
      size: "w-[45vw] h-[45vw] md:w-[40rem] md:h-[40rem]",
      x: [0, -150, 100, 0],
      y: [0, 80, -150, 0],
      duration: 30,
      delay: 2,
      position: "-top-40 -right-40",
    },
    {
      color: "bg-pink-500/15",
      size: "w-[50vw] h-[50vw] md:w-[45rem] md:h-[45rem]",
      x: [0, 120, -100, 0],
      y: [0, 150, -80, 0],
      duration: 28,
      delay: 1,
      position: "bottom-10 left-1/4",
    },
    {
      color: "bg-emerald-500/10",
      size: "w-[38vw] h-[38vw] md:w-[32rem] md:h-[32rem]",
      x: [0, -80, 120, 0],
      y: [0, -100, 120, 0],
      duration: 32,
      delay: 3,
      position: "top-1/3 left-1/3",
    },
  ];

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0 bg-[#030712]">
      {/* Grid Pattern Accent */}
      <div className="absolute inset-0 bg-grid-pattern opacity-100" />

      {/* Radial Gradient overlay to vignette the background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#030712_95%)]" />

      {/* Slow Moving Glow Orbs */}
      <div className="absolute inset-0 filter blur-[90px] md:blur-[130px] opacity-80 mix-blend-screen">
        {orbs.map((orb, index) => (
          <motion.div
            key={index}
            className={`absolute rounded-full ${orb.color} ${orb.size} ${orb.position}`}
            animate={{
              x: orb.x,
              y: orb.y,
              scale: [1, 1.1, 0.95, 1],
            }}
            transition={{
              duration: orb.duration,
              delay: orb.delay,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </div>
  );
}
