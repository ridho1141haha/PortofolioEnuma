import { useEffect } from "react";
import { useMotionValue } from "framer-motion";
import { CanvasContext } from "./CanvasContext";

export default function CanvasContainer({ children }) {
  // Motion values to track mouse coordinates globally for parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Normalize values relative to window size (-1 to 1)
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      mouseX.set(x);
      mouseY.set(y);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <CanvasContext.Provider value={{ mouseX, mouseY }}>
      {/* 
        Scrollable container. Because it's an interactive canvas, 
        we want it to scroll vertically, allowing widgets to float in space.
      */}
      <div className="relative min-h-[520vh] w-full bg-transparent overflow-y-auto selection:bg-cyan-500/30 selection:text-cyan-200">
        {children}
      </div>
    </CanvasContext.Provider>
  );
}
