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
          className="relative w-full rounded-2xl sm:rounded-3xl overflow-hidden bg-[#061229] group shadow-2xl border border-[#CBD5E1]/25 flex flex-col sm:h-[68vh] lg:h-[clamp(500px,72vh,760px)] sm:justify-end sm:items-end sm:p-8 lg:p-10"
        >
          <div className="relative w-full aspect-[1144/750] sm:aspect-auto sm:absolute sm:inset-0 sm:h-full overflow-hidden">
            <img
              src="/assets/editorial/patiyala_sessions_live.jpg"
              alt="Patiyala Palace Sessions — A Royal Spirit, A Timeless Rhythm"
              className="w-full h-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
            />
            <div className="hidden sm:block absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-black/5 pointer-events-none" />
          </div>

          {/* Floating Interactive Card (compact below image on mobile, bottom-right on desktop to keep crest, mic, and headline unobstructed) */}
          <div className="p-3 sm:p-0 bg-[#040d24] sm:bg-transparent w-full sm:w-auto sm:max-w-xs md:max-w-sm">
            <button
              onClick={onExploreSessions}
              className="relative z-10 w-full p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-[#061b4c]/92 hover:bg-[#061b4c] backdrop-blur-xl text-white text-left shadow-2xl border border-[#CBD5E1]/40 hover:border-[#E2E8F0] transition-all duration-300 hover:-translate-y-0.5 cursor-pointer group/card"
            >
              <div className="flex items-center justify-between gap-4 mb-1">
                <span className="font-sans text-[10px] font-semibold tracking-[0.26em] text-[#CBD5E1]/80 uppercase">
                  Live Culture
                </span>
                <span className="w-8 h-8 rounded-full bg-white/10 group-hover/card:bg-[#E2E8F0] group-hover/card:text-[#020818] flex items-center justify-center text-sm transition-all">
                  ↗
                </span>
              </div>
              <h3 className="font-serif font-normal text-xl sm:text-2xl md:text-3xl text-white tracking-wide leading-tight">
                Palace Sessions
              </h3>
              <p className="font-sans text-xs text-[#CBD5E1]/85 mt-1">
                Acoustic Ghazals, vinyl nights &amp; Indian crafted malt
              </p>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
