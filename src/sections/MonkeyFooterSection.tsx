import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  onOpenAgeGate?: () => void;
  onNavigateHome?: () => void;
}

type PolicyKey = "terms" | "privacy" | "cookie" | "ugc";

const POLICY_CONTENT: Record<PolicyKey, { title: string; body: string }> = {
  terms: {
    title: "Terms & Conditions",
    body: "Access to Patiyala Palace digital experiences is strictly reserved for individuals of legal drinking age (25+ in applicable jurisdictions). All brand assets, marks, photography, and formulations are the property of Saksham Spirits Pvt. Ltd. Please enjoy Patiyala Palace responsibly.",
  },
  privacy: {
    title: "Privacy Notice",
    body: "Information voluntarily shared via The Royal Circle or outlet notification requests (such as your email or preferred area) is used solely to communicate launch updates, tasting invitations, and availability. We never sell personal contact information to third parties.",
  },
  cookie: {
    title: "Cookie Policy",
    body: "This website stores minimal local preferences (such as your 25+ age verification status in browser storage) so you are not repeatedly prompted on every visit. You can clear this preference anytime using 'Reset Age Gate' in the footer.",
  },
  ugc: {
    title: "UGC Policy",
    body: "We celebrate responsible enjoyment shared by our community. Content depicting excessive consumption, underage individuals, or unsafe behavior will not be featured or reposted on official Patiyala Palace channels.",
  },
};

export const MonkeyFooterSection: React.FC<Props> = ({
  onOpenAgeGate,
  onNavigateHome,
}) => {
  const currentYear = new Date().getFullYear();
  const [activePolicy, setActivePolicy] = useState<PolicyKey | null>(null);

  useEffect(() => {
    if (!activePolicy) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActivePolicy(null);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activePolicy]);

  return (
    <footer className="relative w-full pt-2 sm:pt-3 pb-5 sm:pb-6 select-none">
      <div className="palace-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4">
          {/* Left Card (8 cols): Deep Royal Card with Embossed Watermark */}
          <div className="lg:col-span-8 rounded-2xl sm:rounded-3xl p-6 sm:p-10 md:p-12 lg:p-14 bg-[#061b4c] text-white relative overflow-hidden flex flex-col justify-between shadow-2xl min-h-[340px] sm:min-h-[420px] lg:min-h-[480px] border border-[#CBD5E1]/30">
            {/* Whole Embossed Watermark */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-[0.11] px-4 sm:px-8">
              <svg
                viewBox="0 0 1200 180"
                className="w-full h-auto max-h-[160px]"
                preserveAspectRatio="xMidYMid meet"
              >
                <text
                  x="50%"
                  y="55%"
                  dominantBaseline="middle"
                  textAnchor="middle"
                  className="fill-[#E2E8F0] font-serif font-black"
                  style={{
                    fontSize: "105px",
                    letterSpacing: "0.16em",
                    fontWeight: 900,
                  }}
                >
                  PATIYALA PALACE
                </text>
              </svg>
            </div>

            {/* Links Grid */}
            <div className="relative z-10 pt-1">
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-2.5 sm:gap-y-3.5 gap-x-4 sm:gap-x-6 text-[11px] font-sans font-medium tracking-[0.16em] uppercase text-[#CBD5E1]/85">
                <button
                  onClick={() => setActivePolicy("terms")}
                  className="text-left py-1 hover:text-white transition-colors cursor-pointer uppercase"
                >
                  Terms & Conditions
                </button>
                <span className="py-1 flex items-center gap-1.5 text-[#E2E8F0]">
                  <span aria-hidden="true">🌐</span> India (Origin)
                </span>
                <button
                  onClick={() => setActivePolicy("privacy")}
                  className="text-left py-1 hover:text-white transition-colors cursor-pointer uppercase"
                >
                  Privacy Notice
                </button>
                <a
                  href="mailto:info@sakshamspirits.com"
                  className="py-1 hover:text-white transition-colors"
                >
                  Contact Us
                </a>
                <button
                  onClick={() => setActivePolicy("cookie")}
                  className="text-left py-1 hover:text-white transition-colors cursor-pointer uppercase"
                >
                  Cookie Policy
                </button>
                <button
                  onClick={onOpenAgeGate}
                  className="text-left py-1 text-[#CBD5E1]/85 hover:text-white hover:underline cursor-pointer uppercase"
                >
                  Reset Age Gate
                </button>
                <button
                  onClick={() => setActivePolicy("ugc")}
                  className="text-left py-1 hover:text-white transition-colors cursor-pointer uppercase"
                >
                  UGC Policy
                </button>
              </div>
            </div>

            {/* Bottom Compliance & Copyright */}
            <div className="relative z-10 pt-6 sm:pt-8 border-t border-white/15 mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-6 text-[11px] font-sans text-white/65">
              {/* Social Links */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
                {[
                  { name: "Instagram", url: "https://www.instagram.com/patiyalapalace/" },
                  { name: "Facebook", url: "https://facebook.com" },
                  { name: "YouTube", url: "https://youtube.com" },
                ].map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-1.5 rounded-full bg-black/40 hover:bg-[#E2E8F0] hover:text-[#020818] border border-white/20 text-[10px] font-sans font-semibold tracking-[0.14em] uppercase transition-all"
                  >
                    {s.name}
                  </a>
                ))}
              </div>

              {/* Drink Responsibly Statement */}
              <div className="text-left sm:text-right">
                <p className="font-semibold text-[#E2E8F0] uppercase text-[10px] sm:text-[11px] tracking-[0.12em] mb-1">
                  Sip with Royal Elegance. Please drink responsibly.
                </p>
                <p className="text-[10px] text-white/55">
                  © {currentYear} Saksham Spirits Pvt. Ltd. All rights reserved. Strictly 25+.
                </p>
              </div>
            </div>
          </div>

          {/* Right Card (4 cols): Royal Seal Showcase Card */}
          <div className="lg:col-span-4 rounded-2xl sm:rounded-3xl overflow-hidden bg-[#03102B] relative shadow-2xl min-h-[280px] sm:min-h-[360px] lg:min-h-[480px] group border border-[#CBD5E1]/35 flex flex-col items-center justify-center p-6 sm:p-8 text-center">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(226,232,240,0.18)_0%,transparent_70%)] pointer-events-none" />

            <button
              onClick={onNavigateHome}
              aria-label="Back to top / home"
              className="relative z-10 w-40 h-40 sm:w-52 sm:h-52 my-auto flex items-center justify-center cursor-pointer"
            >
              <img
                src="/assets/logo/pp_logo_silver_clean.png"
                alt="Patiyala Palace Official Crest"
                className="w-full h-full object-contain filter drop-shadow-[0_4px_30px_rgba(226,232,240,0.6)] group-hover:scale-105 group-hover:rotate-6 transition-transform duration-700"
              />
            </button>

            <div className="relative z-10 pt-4 border-t border-[#CBD5E1]/25 w-full text-center">
              <button
                onClick={onNavigateHome}
                className="font-serif font-bold text-base sm:text-lg uppercase tracking-[0.2em] text-[#E2E8F0] cursor-pointer hover:text-white transition-colors"
              >
                PATIYALA PALACE
              </button>
              <span className="font-sans text-[10px] font-medium uppercase tracking-[0.24em] text-white/75 block mt-1">
                Where Royalty Meets The Barrel
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Policy Info Modal (replaces dead hash links) */}
      <AnimatePresence>
        {activePolicy && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="policy-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[140] bg-black/85 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={() => setActivePolicy(null)}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 12 }}
              className="relative w-full max-w-md rounded-2xl bg-[#041235] border border-[#CBD5E1]/50 p-6 sm:p-8 text-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 id="policy-modal-title" className="font-serif text-2xl text-white">
                  {POLICY_CONTENT[activePolicy].title}
                </h3>
                <button
                  onClick={() => setActivePolicy(null)}
                  aria-label="Close Policy Notice"
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#E2E8F0] hover:text-[#020818] flex items-center justify-center text-xs font-bold transition-colors cursor-pointer"
                >
                  ✕
                </button>
              </div>
              <p className="font-sans text-sm text-[#CBD5E1]/90 leading-relaxed mb-6">
                {POLICY_CONTENT[activePolicy].body}
              </p>
              <button
                onClick={() => setActivePolicy(null)}
                className="w-full py-2.5 rounded-full bg-[#E2E8F0] hover:bg-white text-[#020818] font-sans font-bold text-xs uppercase tracking-[0.2em] cursor-pointer transition-colors"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
};
