import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";

export const MonkeyEditorialSection: React.FC = () => {
  const mainVideoRef = useRef<HTMLVideoElement | null>(null);
  const ambientVideoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const main = mainVideoRef.current;
    const ambient = ambientVideoRef.current;
    if (!main || !ambient) return;

    const syncTime = () => {
      if (Math.abs(ambient.currentTime - main.currentTime) > 0.15) {
        ambient.currentTime = main.currentTime;
      }
    };
    const handlePlay = () => {
      syncTime();
      ambient.play().catch(() => {});
    };
    const handlePause = () => ambient.pause();

    main.addEventListener("timeupdate", syncTime);
    main.addEventListener("play", handlePlay);
    main.addEventListener("pause", handlePause);
    main.addEventListener("seeked", syncTime);

    return () => {
      main.removeEventListener("timeupdate", syncTime);
      main.removeEventListener("play", handlePlay);
      main.removeEventListener("pause", handlePause);
      main.removeEventListener("seeked", syncTime);
    };
  }, []);

  return (
    <section id="editorial-showcase" className="relative w-full py-2 sm:py-3">
      <div className="palace-container">
      {/* 5-col / 7-col Inverted Asymmetrical Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 lg:h-[clamp(520px,74vh,760px)]">
        
        {/* Left Column (5 cols): Patiyala Palace Lifestyle Editorial Shoot */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75 }}
          className="relative lg:col-span-5 h-[56svh] sm:h-[60vh] lg:h-full min-h-[340px] max-h-[560px] lg:max-h-none rounded-2xl sm:rounded-3xl overflow-hidden bg-[#041235] group select-none shadow-2xl border border-[#CBD5E1]/35 flex flex-col justify-between p-5 sm:p-8"
        >
          {/* Background Image */}
          <img
            src="/assets/product/patiyala_lifestyle_shoot.jpg"
            alt="Patiyala Palace Crafted Indian Malt Whisky Lifestyle"
            className="absolute inset-0 w-full h-full object-cover object-top sm:object-center transition-transform duration-1000 ease-out group-hover:scale-105"
          />

          {/* Vignette Gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#020818]/95 via-black/30 to-[#020818]/50 pointer-events-none" />

          {/* Top Pill Badge */}
          <div className="relative z-10 w-full flex items-center justify-between">
            <span className="font-mono text-[9px] sm:text-[10px] tracking-[0.25em] uppercase text-[#E2E8F0] bg-black/70 backdrop-blur-md px-3 sm:px-3.5 py-1.5 rounded-full border border-[#CBD5E1]/40 shadow-lg">
              THE RITUAL
            </span>
            <div className="w-2 h-2 rounded-full bg-[#E2E8F0] shadow-[0_0_10px_#E2E8F0]" />
          </div>

        </motion.div>

        {/* Right Column (7 cols): Cinematic Video & The 3 Sensory Pillars */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="relative lg:col-span-7 h-[58svh] sm:h-[62vh] lg:h-full min-h-[380px] max-h-[580px] lg:max-h-none rounded-2xl sm:rounded-3xl overflow-hidden bg-[#050811] group select-none shadow-2xl border border-[#CBD5E1]/30 flex flex-col justify-between p-5 sm:p-10 md:p-12"
        >
          {/* Layer 1: Full-bleed ambient extended video background (eliminates blank side bars) */}
          <video
            ref={ambientVideoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover object-center scale-125 blur-3xl opacity-85 brightness-110 saturate-125 pointer-events-none"
          >
            <source src="/assets/video/C0205_1.mp4" type="video/mp4" />
          </video>

          {/* Layer 2: Crisp uncropped foreground video with seamless feathered side edges */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div
              className="relative h-full aspect-[9/16] max-w-full max-h-full"
              style={{
                maskImage:
                  "linear-gradient(to right, transparent 0%, black 22%, black 78%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0%, black 22%, black 78%, transparent 100%)",
              }}
            >
              <video
                ref={mainVideoRef}
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                className="w-full h-full object-contain object-center"
              >
                <source src="/assets/video/C0205_1.mp4" type="video/mp4" />
              </video>
            </div>
          </div>

          {/* Balanced soft overlays for text readability & seamless bottom edge */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#050811]/90 via-transparent via-35% to-[#050811]/35 pointer-events-none" />
          <div className="hidden sm:block absolute inset-0 bg-gradient-to-r from-[#050811]/45 via-transparent to-[#050811]/20 pointer-events-none" />

          {/* Top Eyebrow Tag */}
          <div className="relative z-10 flex items-center justify-between">
            <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-black/60 backdrop-blur-md border border-[#CBD5E1]/30 text-[#E2E8F0]">
              <span className="font-mono text-[8px] sm:text-[10px] tracking-[0.25em] uppercase">
                SENSORY ESSENCE
              </span>
            </div>
          </div>

          {/* Overlaid Editorial Headline */}
          <div className="relative z-10 max-w-xl my-auto py-4 sm:py-8">
            <span className="font-mono text-[9px] sm:text-xs tracking-[0.3em] uppercase text-[#CBD5E1]/70 block mb-2 sm:mb-3 drop-shadow">
              Distilled Balance
            </span>
            <h2 className="font-serif font-normal text-2xl sm:text-5xl md:text-6xl tracking-tight leading-[1.05] text-white drop-shadow-[0_4px_30px_rgba(0,0,0,0.95)]">
              Smooth. <br />
              Rich. <br />
              <span className="italic font-light text-[#E2E8F0]">Vibrant.</span>
            </h2>
          </div>

          {/* Clean Minimal Meta Bar */}
          <div className="relative z-10 flex items-center justify-between">
            <span className="font-mono text-[9px] sm:text-[10px] tracking-[0.25em] text-[#CBD5E1]/80 uppercase">
              Oak Cask Matured
            </span>
            <span className="font-mono text-[9px] sm:text-[10px] tracking-[0.25em] text-[#CBD5E1]/60 uppercase hidden sm:inline-block">
              Reserve Edition
            </span>
          </div>
        </motion.div>

      </div>
      </div>
    </section>
  );
};
