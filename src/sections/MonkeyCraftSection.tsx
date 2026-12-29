import React from "react";
import { motion } from "framer-motion";

interface Props {
  onExploreCraft: () => void;
}

export const MonkeyCraftSection: React.FC<Props> = ({ onExploreCraft }) => {
  return (
    <section className="relative w-full py-2 sm:py-3">
      <div className="palace-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75 }}
          className="relative w-full h-[58svh] sm:h-[68vh] lg:h-[clamp(520px,74vh,780px)] min-h-[420px] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-[#CBD5E1]/30 group select-none flex flex-col justify-between p-5 sm:p-10 md:p-14 lg:p-16"
        >
          {/* Full-Bleed Craft Bottle Image */}
          <picture className="absolute inset-0 w-full h-full block">
            <source
              media="(max-width: 768px)"
              srcSet="/assets/product/patiyala_macro_gold_label_original.jpg"
            />
            <img
              src="/assets/product/patiyala_craft_full_widescreen.jpg"
              alt="From The Roots Of Patiala - Indian Crafted Malt Whisky"
              className="w-full h-full object-cover object-[70%_center] sm:object-right filter brightness-[0.95] contrast-[1.05] transition-transform duration-1000 ease-out group-hover:scale-[1.04]"
            />
          </picture>

          {/* Cinematic Vignette Gradients for Text Contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/88 via-black/45 to-transparent pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none" />

          {/* Top Minimalist Badges */}
          <div className="relative z-10 w-full flex items-center justify-between gap-3">
            <div className="palace-eyebrow">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E2E8F0]" />
              <span className="font-bold">DISTILLED PATRIMONY</span>
            </div>
            <span className="palace-eyebrow hidden sm:inline-flex text-white/75 border-white/15 bg-black/45">
              INDIAN CRAFTED MALT
            </span>
          </div>

          {/* Bottom Left: Heading & Action Link */}
          <div className="relative z-10 max-w-2xl text-left">
            <span className="font-sans text-[10px] sm:text-xs font-semibold tracking-[0.28em] uppercase text-[#CBD5E1]/85 mb-2 sm:mb-3 block drop-shadow">
              The House of Patiyala
            </span>
            <h2 className="font-serif font-normal text-[clamp(2.25rem,6.5vw,5.75rem)] tracking-[-0.01em] text-white leading-[0.98] mb-5 sm:mb-7 drop-shadow-[0_4px_30px_rgba(0,0,0,0.95)]">
              From The Roots <br />
              <span className="italic font-light text-[#E2E8F0]">Of Patiala.</span>
            </h2>

            <button
              onClick={onExploreCraft}
              className="group/btn inline-flex items-center gap-3 font-sans text-xs sm:text-sm font-semibold uppercase tracking-[0.22em] text-[#020818] bg-[#E2E8F0] hover:bg-white transition-all cursor-pointer px-6 sm:px-7 py-3 sm:py-3.5 rounded-full shadow-xl hover:-translate-y-0.5"
            >
              <span>Explore The Craft</span>
              <span className="text-sm transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5">
                ↗
              </span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
