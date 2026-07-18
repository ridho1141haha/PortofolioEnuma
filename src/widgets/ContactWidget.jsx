import { useState } from "react";
import { useCanvas } from "../components/CanvasContext";
import { motion, useTransform, AnimatePresence } from "framer-motion";
import { Mail, Send, Copy, Check, Radio, ShieldCheck, Sparkles } from "lucide-react";
import { playAudioBlip } from "../utils/audio";
import DraggablePanel from "../components/DraggablePanel";

export default function ContactWidget() {
  const { mouseX, mouseY } = useCanvas();
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [transmitState, setTransmitState] = useState("idle"); // idle | encrypting | routing | success

  // Parallax shifts
  const shiftX = useTransform(mouseX, [-1, 1], [-15, 15]);
  const shiftY = useTransform(mouseY, [-1, 1], [-15, 15]);

  const handleCopyEmail = () => {
    playAudioBlip(850, "sine", 0.05);
    navigator.clipboard?.writeText("ridhoalhasan@smkn2-solo.sch.id");
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    playAudioBlip(600, "sawtooth", 0.1);
    setTransmitState("encrypting");

    setTimeout(() => {
      playAudioBlip(750, "sine", 0.08);
      setTransmitState("routing");
    }, 1200);

    setTimeout(() => {
      playAudioBlip(950, "triangle", 0.2);
      setTransmitState("success");
      setFormData({ name: "", email: "", message: "" });
    }, 2800);
  };

  return (
    <div id="contact" className="absolute top-[430vh] left-[5vw] md:left-[15vw] w-[90vw] md:w-[70vw] max-w-3xl z-20 select-none pointer-events-none pb-32">
      
      {/* Background Tagline */}
      <div className="absolute -top-12 left-0 text-pink-400/20 text-sm font-semibold tracking-wider font-mono">
        TRANSMISSION_MATRIX // COLLABORATION_LINK
      </div>

      <DraggablePanel
        headerTitle="TRANSMISSION // LINK"
        badge="CONNECT"
        style={{ x: shiftX, y: shiftY }}
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="glass-panel rounded-3xl p-6 md:p-12 pointer-events-auto shadow-2xl relative overflow-hidden bg-gray-950/85 border border-white/15"
      >
        {/* Glow backdrop */}
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-gradient-to-br from-pink-500/15 via-purple-500/10 to-transparent blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-8">
          <div>
            <div className="text-pink-400 text-xs font-bold uppercase tracking-wider mb-1 flex items-center gap-1.5">
              <Radio className="w-4 h-4 animate-pulse" />
              <span>Direct Link Protocol</span>
            </div>
            <h3 className="text-3xl md:text-5xl font-extrabold font-display text-white">
              Initiate <span className="bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent">Transmission</span>
            </h3>
          </div>

          {/* Quick Copy Box */}
          <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl px-4 py-3 shrink-0">
            <Mail className="w-4 h-4 text-cyan-400" />
            <span className="font-mono text-xs text-gray-300">ridhoalhasan@smkn2-solo.sch.id</span>
            <button
              onClick={handleCopyEmail}
              title="Copy to clipboard"
              className="p-1.5 rounded-lg bg-white/10 hover:bg-cyan-500/20 text-gray-300 hover:text-cyan-300 transition-colors"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>

        {/* Transmission Form / Status Display */}
        <AnimatePresence mode="wait">
          {transmitState === "success" ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="py-12 flex flex-col items-center justify-center text-center bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-8 my-4"
            >
              <div className="p-4 rounded-full bg-emerald-500/20 text-emerald-400 mb-4 animate-bounce">
                <ShieldCheck className="w-10 h-10" />
              </div>
              <h4 className="text-2xl font-bold font-display text-white">
                Signal Successfully Delivered
              </h4>
              <p className="text-gray-300 text-sm max-w-md mt-2 font-light leading-relaxed">
                Pesan transmisi Anda telah dienkripsi dan dikirim langsung ke sistem antarmuka Ridho Alhasan. Balasan akan dikirim dalam 24 jam.
              </p>
              <button
                onClick={() => setTransmitState("idle")}
                className="mt-6 px-6 py-2.5 rounded-full bg-white/10 hover:bg-emerald-500/20 text-emerald-300 font-semibold text-xs border border-emerald-500/40 transition-all"
              >
                Send Another Transmission
              </button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              onSubmit={handleSubmit}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] font-mono text-gray-400 uppercase tracking-wider mb-1.5">
                    Sender Identification // Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name or identity"
                    disabled={transmitState !== "idle"}
                    className="w-full bg-gray-950/70 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder:text-gray-600 focus:border-cyan-400/50 outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-mono text-gray-400 uppercase tracking-wider mb-1.5">
                    Frequency Endpoint // Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="your@email.com"
                    disabled={transmitState !== "idle"}
                    className="w-full bg-gray-950/70 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder:text-gray-600 focus:border-pink-400/50 outline-none transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono text-gray-400 uppercase tracking-wider mb-1.5">
                  Signal Payload // Message & Project Context
                </label>
                <textarea
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your vision, project goals, or experimental collaboration inquiry..."
                  disabled={transmitState !== "idle"}
                  className="w-full bg-gray-950/70 border border-white/10 rounded-xl px-4 py-3 text-white text-sm placeholder:text-gray-600 focus:border-purple-400/50 outline-none transition-colors resize-none"
                />
              </div>

              <div className="pt-2 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="text-[11px] font-mono text-gray-500 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                  <span>256-BIT QUANTUM ENCRYPTED CHANNEL</span>
                </div>

                <button
                  type="submit"
                  disabled={transmitState !== "idle"}
                  className={`w-full md:w-auto px-8 py-3.5 rounded-full font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-lg ${
                    transmitState !== "idle"
                      ? "bg-purple-600/50 text-purple-200 cursor-wait border border-purple-400/40 animate-pulse"
                      : "bg-gradient-to-r from-pink-500 via-purple-600 to-cyan-500 hover:from-pink-400 hover:via-purple-500 hover:to-cyan-400 text-white shadow-purple-500/20"
                  }`}
                >
                  {transmitState === "idle" && (
                    <>
                      <span>Dispatch Transmission</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                  {transmitState === "encrypting" && <span>ENCRYPTING SIGNAL...</span>}
                  {transmitState === "routing" && <span>ROUTING VIA SATELLITES...</span>}
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

      </DraggablePanel>
      
    </div>
  );
}
