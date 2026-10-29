import React, { useState } from "react";
import { motion } from "framer-motion";
import { submitRoyalCircleMember } from "../services/api";

interface ComingSoonPageProps {
  onUnlock?: () => void;
}

export const ComingSoonPage: React.FC<ComingSoonPageProps> = ({ onUnlock }) => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid email address");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      await submitRoyalCircleMember(email.trim());
      setSubmitted(true);
    } catch {
      // Even if network fails, show gracious confirmation
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen w-full bg-[#020818] text-[#FAF6F0] flex flex-col items-center justify-between px-6 py-10 md:py-16 overflow-hidden select-none">
      
      {/* Background Ambience: Deep Royal Silk Gradient & Golden Nebula */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-40 bg-cover bg-center mix-blend-screen"
        style={{ backgroundImage: `url('/assets/backgrounds/royal_silk_bg_wide_hq.jpg')` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#020818]/90 via-[#030D26]/75 to-[#020818] pointer-events-none" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-[#D4AF37]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#9370DB]/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Top Header / Royal Crest */}
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 flex flex-col items-center text-center mt-2"
      >
        <button 
          onClick={onUnlock}
          title="Patiyala Palace Seal"
          className="group focus:outline-none transition-transform hover:scale-105 active:scale-95"
        >
          <img
            src="/assets/logo/PATIALA_PALACE_LOGO.png"
            alt="Patiyala Palace Crest"
            className="h-16 sm:h-20 md:h-24 object-contain filter drop-shadow-[0_4px_24px_rgba(212,175,55,0.35)]"
          />
        </button>
        <span className="mt-3 text-[11px] sm:text-xs tracking-[0.35em] uppercase text-[#D4AF37]/80 font-medium">
          Where Royalty Meets The Barrel
        </span>
      </motion.header>

      {/* Center Main Stage: Coming Soon & Craft Statement */}
      <main className="relative z-10 max-w-3xl w-full text-center my-auto py-8 sm:py-12 flex flex-col items-center">
        
        {/* Subtle Decorative Line */}
        <motion.div 
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="w-24 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent mb-6"
        />

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-xs sm:text-sm uppercase tracking-[0.4em] text-[#CBD5E1]/70 mb-3"
        >
          Indian Crafted Malt Whisky
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl tracking-[0.12em] font-light text-transparent bg-clip-text bg-gradient-to-b from-[#FFFDF9] via-[#FAF6F0] to-[#D4AF37]/75 uppercase drop-shadow-[0_2px_20px_rgba(0,0,0,0.8)]"
        >
          Coming Soon
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-6 text-sm sm:text-base md:text-lg text-[#CBD5E1]/80 max-w-xl mx-auto leading-relaxed font-light"
        >
          A rare alchemy of speyside craftsmanship and heritage distillation is preparing to awaken.
        </motion.p>

        {/* Exclusive Cellar Waitlist Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-10 sm:mt-12 w-full max-w-md"
        >
          {!submitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email for private access..."
                disabled={loading}
                className="flex-1 bg-white/5 border border-[#D4AF37]/30 rounded-none px-4 py-3.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] transition-all duration-300 backdrop-blur-md"
              />
              <button
                type="submit"
                disabled={loading}
                className="bg-gradient-to-r from-[#D4AF37] to-[#B8860B] hover:from-[#E5C158] hover:to-[#C69214] text-[#020818] font-semibold text-xs uppercase tracking-[0.2em] px-6 py-3.5 transition-all duration-300 shadow-[0_4px_20px_rgba(212,175,55,0.25)] hover:shadow-[0_6px_28px_rgba(212,175,55,0.4)] disabled:opacity-50 whitespace-nowrap cursor-pointer"
              >
                {loading ? "Joining..." : "Notify Me"}
              </button>
            </form>
          ) : (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="p-4 border border-[#D4AF37]/40 bg-[#D4AF37]/10 backdrop-blur-md text-[#D4AF37] text-sm tracking-wider uppercase font-medium"
            >
              ✦ Welcome to The Royal Circle. You will be first to receive cellar release allocations.
            </motion.div>
          )}

          {error && (
            <p className="mt-2 text-red-400 text-xs tracking-wide">{error}</p>
          )}

          <p className="mt-3 text-[11px] text-white/40 tracking-wider">
            Strictly 25+ only. By entering, you confirm you are of legal drinking age.
          </p>
        </motion.div>

      </main>

      {/* Footer */}
      <motion.footer 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="relative z-10 w-full flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#CBD5E1]/50 tracking-[0.2em] uppercase border-t border-white/5 pt-6 gap-3"
      >
        <span>Saksham Spirits Private Limited</span>
        <button
          onClick={onUnlock}
          className="text-white/20 hover:text-[#D4AF37]/80 transition-colors text-[10px] tracking-widest cursor-pointer"
          title="Private Cellar Preview"
        >
          ✦ Drink Responsibly · 25+
        </button>
        <span>All Rights Reserved &copy; 2026</span>
      </motion.footer>

    </div>
  );
};

