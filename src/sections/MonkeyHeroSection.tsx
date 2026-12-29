import React from "react";
import { motion } from "framer-motion";

export const MonkeyHeroSection: React.FC = () => {
  const handleScrollDown = () => {
    const next = document.getElementById("editorial-showcase");
    if (next) {
      next.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="relative w-full pt-[4.5rem] sm:pt-[5rem] lg:pt-[5.5rem] pb-1 sm:pb-2">
      <div className="palace-container">
        <motion.div
          initial={{ opacity: 0, scale: 0.99 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full h-[76svh] sm:h-[calc(100svh-6rem)] lg:h-[clamp(540px,calc(100svh-6.75rem),820px)] min-h-[460px] rounded-2xl sm:rounded-3xl overflow-hidden bg-[#02050c] group select-none shadow-2xl border border-[#CBD5E1]/30 flex flex-col justify-between p-5 sm:p-8 md:p-10 lg:p-12"
        >
          {/* Hero Bottle Image - Responsive Landscape & Portrait */}
          <picture className="absolute inset-0 w-full h-full block">
            <source
              media="(max-width: 768px)"
              srcSet="/assets/product/patiyala_hero_bottle_mobile.jpg"
            />
            <img
              src="/assets/product/patiyala_hero_bottle_cinematic.jpg"
              alt="Patiyala Palace Indian Crafted Malt Whisky"
              className="w-full h-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
            />
          </picture>

          {/* Vignette & Shadows for Depth & Text Contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/40 pointer-events-none" />
          <div className="hidden sm:block absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-transparent pointer-events-none" />

          {/* Top Minimalist Badges Bar */}
          <div className="relative z-10 w-full flex items-center justify-between gap-3">
            <div className="palace-eyebrow">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E2E8F0]" />
              <span className="font-bold">42.8% ABV • CRAFTED MALT</span>
            </div>
            <span className="palace-eyebrow hidden sm:inline-flex text-white/75 border-[#CBD5E1]/20 bg-black/45">
              BATCH NO. 01
            </span>
          </div>

          {/* Bottom Row: Hero Title + Desktop Scroll Cue */}
          <div className="relative z-10 w-full flex items-end justify-between gap-6">
            <div className="max-w-xl lg:max-w-2xl text-left">
              <span className="font-display tracking-[0.26em] sm:tracking-[0.32em] uppercase text-[10px] sm:text-xs text-[#CBD5E1] font-semibold block mb-2 sm:mb-3 drop-shadow">
                Where Royalty Meets The Barrel
              </span>
              <h1 className="font-serif uppercase text-[clamp(2.5rem,7.2vw,6.25rem)] tracking-[-0.01em] leading-[0.9] text-white drop-shadow-[0_6px_30px_rgba(0,0,0,0.9)] font-bold">
                PATIYALA <br />
                <span className="italic font-light text-[#E2E8F0]">PALACE.</span>
              </h1>
            </div>

            {/* Subtle Scroll Cue on Laptop/PC */}
            <button
              onClick={handleScrollDown}
              aria-label="Scroll to explore"
              className="hidden md:flex flex-col items-center gap-2 text-[#CBD5E1]/80 hover:text-white transition-colors cursor-pointer pb-1"
            >
              <span className="font-sans text-[10px] tracking-[0.28em] uppercase font-medium">
                Scroll
              </span>
              <span className="w-7 h-10 rounded-full border border-[#CBD5E1]/40 flex items-start justify-center pt-2 bg-black/30 backdrop-blur-sm">
                <span className="w-1 h-2 rounded-full bg-[#E2E8F0] animate-gentle-bob" />
              </span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
