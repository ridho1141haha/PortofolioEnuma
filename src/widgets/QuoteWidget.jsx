import { useState } from "react";
import { useCanvas } from "../components/CanvasContext";
import { motion, AnimatePresence, useTransform } from "framer-motion";
import { RefreshCw, MessageSquare } from "lucide-react";
import DraggablePanel from "../components/DraggablePanel";

const quotes = [
  {
    text: "The only way to predict the future is to build it.",
    author: "Alan Kay",
    desc: "Computer Scientist & Pioneer"
  },
  {
    text: "Design is not just what it looks like and feels like. Design is how it works.",
    author: "Steve Jobs",
    desc: "Apple Co-founder"
  },
  {
    text: "Simplicity is the ultimate sophistication.",
    author: "Leonardo da Vinci",
    desc: "Polymath & Artist"
  },
  {
    text: "Code is like humor. When you have to explain it, it’s bad.",
    author: "Cory House",
    desc: "Software Engineer"
  },
  {
    text: "Make it simple, but significant.",
    author: "Don Draper",
    desc: "Creative Director"
  }
];

export default function QuoteWidget() {
  const { mouseX, mouseY } = useCanvas();
  const [index, setIndex] = useState(0);
  const [isRotating, setIsRotating] = useState(false);

  // Parallax offsets
  const shiftX = useTransform(mouseX, [-1, 1], [15, -15]);
  const shiftY = useTransform(mouseY, [-1, 1], [-20, 20]);

  const handleNextQuote = () => {
    setIsRotating(true);
    setTimeout(() => setIsRotating(false), 500);
    setIndex((prev) => (prev + 1) % quotes.length);
  };

  const currentQuote = quotes[index];

  return (
    <div id="thoughts" className="absolute top-[315vh] right-[5vw] md:right-[12vw] z-20 select-none pointer-events-none">
      
      {/* Background Stats Tagline */}
      <div className="absolute -top-12 left-0 text-cyan-400/20 text-sm font-semibold tracking-wider font-mono">
        MIND_FILES // PHRASE_ENGINE
      </div>

      <DraggablePanel
        headerTitle="THOUGHT // STREAM"
        badge="AI_PHILOSOPHY"
        style={{ x: shiftX, y: shiftY }}
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="glass-panel rounded-3xl p-6 w-80 md:w-96 pointer-events-auto shadow-2xl relative bg-gray-950/85 border border-white/15"
      >
        <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold uppercase tracking-wider mb-4">
          <MessageSquare className="w-4 h-4" />
          <span>Thought Stream</span>
        </div>

        {/* Quote Content with transitions */}
        <div className="min-h-32 flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="flex-1"
            >
              <p className="text-gray-200 text-base font-light italic leading-relaxed">
                "{currentQuote.text}"
              </p>
              
              <div className="mt-4 border-l-2 border-cyan-400/30 pl-3">
                <span className="block text-sm font-semibold text-white font-display">
                  {currentQuote.author}
                </span>
                <span className="block text-[10px] text-gray-500 uppercase tracking-wider mt-0.5">
                  {currentQuote.desc}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Roll Button */}
          <div className="mt-5 flex justify-end">
            <button
              onClick={handleNextQuote}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/5 hover:border-cyan-400/30 hover:bg-cyan-500/10 text-gray-400 hover:text-cyan-400 text-xs font-semibold transition-all duration-300"
            >
              <motion.div
                animate={isRotating ? { rotate: 360 } : {}}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </motion.div>
              <span>Roll Thoughts</span>
            </button>
          </div>
        </div>
      </DraggablePanel>
      
    </div>
  );
}
