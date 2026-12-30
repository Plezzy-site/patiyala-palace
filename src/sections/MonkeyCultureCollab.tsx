import React from "react";
import { motion } from "framer-motion";

interface Props {
  onExploreSessions?: () => void;
}

export const MonkeyCultureCollab: React.FC<Props> = ({ onExploreSessions }) => {
  return (
    <section className="relative w-full py-2 sm:py-3 select-none">
      <div className="palace-container">
        <motion.button
          type="button"
          onClick={onExploreSessions}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75 }}
          className="relative w-full rounded-2xl sm:rounded-3xl overflow-hidden bg-[#040e24] group shadow-2xl border border-[#CBD5E1]/25 hover:border-[#E2E8F0]/60 transition-colors duration-300 grid grid-cols-1 lg:grid-cols-12 items-stretch text-left cursor-pointer"
        >
          {/* Full uncropped Enjoy artwork (exact 1144:750 aspect ratio — zero cropping, zero overlap) */}
          <div className="relative lg:col-span-8 w-full aspect-[1144/750] overflow-hidden bg-[#5d718d]">
            <img
              src="/assets/editorial/patiyala_sessions_live.jpg"
              alt="Patiyala Palace Sessions — A Royal Spirit, A Timeless Rhythm"
              className="w-full h-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
            />
          </div>

          {/* Dedicated Palace Sessions CTA Panel (below artwork on mobile, beside it on desktop) */}
          <div className="lg:col-span-4 flex flex-col justify-between p-5 sm:p-7 lg:p-10 bg-gradient-to-br from-[#061b4c] via-[#041233] to-[#020818] border-t lg:border-t-0 lg:border-l border-[#CBD5E1]/20">
            <div className="flex items-center justify-between gap-4 mb-4 lg:mb-0">
              <span className="font-sans text-[10px] sm:text-xs font-semibold tracking-[0.26em] text-[#CBD5E1]/80 uppercase">
                Live Culture
              </span>
              <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white/10 group-hover:bg-[#E2E8F0] group-hover:text-[#020818] flex items-center justify-center text-sm sm:text-base transition-all duration-300 flex-shrink-0">
                ↗
              </span>
            </div>

            <div className="mt-auto">
              <h3 className="font-serif font-normal text-2xl sm:text-3xl lg:text-4xl xl:text-5xl text-white tracking-wide leading-[1.08]">
                Palace <span className="italic font-light text-[#E2E8F0]">Sessions</span>
              </h3>
              <p className="font-sans text-xs sm:text-sm text-[#CBD5E1]/85 mt-2 sm:mt-3 leading-relaxed max-w-sm">
                Acoustic Ghazals, vinyl nights &amp; Indian crafted malt
              </p>
              <span className="inline-flex items-center gap-2 mt-4 sm:mt-6 font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E2E8F0] group-hover:text-white transition-colors">
                <span>Explore Sessions</span>
                <span className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </span>
            </div>
          </div>
        </motion.button>
      </div>
    </section>
  );
};
