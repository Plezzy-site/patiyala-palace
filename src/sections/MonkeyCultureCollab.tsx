import React from "react";
import { motion } from "framer-motion";

interface Props {
  onExploreSessions?: () => void;
}

export const MonkeyCultureCollab: React.FC<Props> = ({ onExploreSessions }) => {
  return (
    <section className="relative w-full py-2 sm:py-3 select-none">
      <div className="palace-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75 }}
          className="relative w-full h-[54svh] sm:h-[68vh] lg:h-[clamp(500px,72vh,760px)] min-h-[380px] rounded-2xl sm:rounded-3xl overflow-hidden bg-black group shadow-2xl border border-[#CBD5E1]/25 flex flex-col justify-end sm:justify-start p-4 sm:p-8 lg:p-12"
        >
          <img
            src="/assets/editorial/patiyala_sessions_live.jpg"
            alt="Patiyala Palace Sessions - Modern Indian Artistry and Royal Culture"
            className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-black/25 pointer-events-none" />

          {/* Floating Interactive Card (bottom on mobile for thumb reach, top-left on desktop) */}
          <button
            onClick={onExploreSessions}
            className="relative z-10 w-full sm:w-auto sm:max-w-sm p-4 sm:p-6 rounded-2xl sm:rounded-3xl bg-[#061b4c]/90 hover:bg-[#061b4c] backdrop-blur-xl text-white text-left shadow-2xl border border-[#CBD5E1]/40 hover:border-[#E2E8F0] transition-all duration-300 hover:-translate-y-0.5 cursor-pointer group/card"
          >
            <div className="flex items-center justify-between gap-4 mb-1.5">
              <span className="font-sans text-[10px] font-semibold tracking-[0.26em] text-[#CBD5E1]/80 uppercase">
                Live Culture
              </span>
              <span className="w-8 h-8 rounded-full bg-white/10 group-hover/card:bg-[#E2E8F0] group-hover/card:text-[#020818] flex items-center justify-center text-sm transition-all">
                ↗
              </span>
            </div>
            <h3 className="font-serif font-normal text-2xl sm:text-3xl text-white tracking-wide leading-tight">
              Palace Sessions
            </h3>
            <p className="font-sans text-xs text-[#CBD5E1]/85 mt-1.5">
              Acoustic Ghazals, vinyl nights & Indian crafted malt
            </p>
          </button>
        </motion.div>
      </div>
    </section>
  );
};
