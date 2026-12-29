import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  isOpen: boolean;
  currentPage?: string;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
}

export const MenuOverlay: React.FC<Props> = ({
  isOpen,
  currentPage = "home",
  onClose,
  onNavigate,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    (window as any).__lenis?.stop();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      (window as any).__lenis?.start();
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpen, onClose]);

  const handleSelect = (id: string) => {
    onNavigate(id);
    onClose();
  };

  const navLinks = [
    { label: "Home", id: "home", tag: "The Royal Entry" },
    { label: "Palace Cocktails", id: "cocktails", tag: "Signature Mixology" },
    { label: "Our Story", id: "story", tag: "Patrimony & Craft" },
    { label: "Palace Sessions", id: "sessions", tag: "Ghazal & Culture" },
    { label: "Find Us", id: "find-us", tag: "Store Locator & Outlets" },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Site Navigation"
          initial={{ opacity: 0, x: "100%" }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: "100%" }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[120] bg-[#02091c]/98 backdrop-blur-3xl text-white flex flex-col justify-between overflow-y-auto"
        >
          {/* Header Row */}
          <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-4 sm:py-6 flex items-center justify-between border-b border-[#CBD5E1]/20">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#CBD5E1]/50 p-1 flex items-center justify-center bg-black/60 shadow-lg">
                <img
                  src="/assets/logo/pp_logo_silver_clean.png"
                  alt="Patiyala Palace Royal Seal"
                  className="w-full h-full object-contain filter drop-shadow"
                />
              </div>
              <span className="font-serif font-bold text-base sm:text-lg uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#E2E8F0]">
                PATIYALA PALACE
              </span>
            </div>

            <button
              onClick={onClose}
              aria-label="Close Menu"
              className="flex items-center gap-2 group px-3 py-2 rounded-full border border-white/15 hover:border-[#CBD5E1]/60 bg-white/5 hover:bg-white/10 text-white hover:text-[#E2E8F0] transition-all cursor-pointer"
            >
              <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] hidden sm:inline">
                Close
              </span>
              <span className="w-6 h-6 flex items-center justify-center text-sm leading-none">
                ✕
              </span>
            </button>
          </div>

          {/* Clean Navigation Links */}
          <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-12 lg:px-16 py-8 sm:py-12 flex-1 flex flex-col justify-center">
            <ul className="flex flex-col divide-y divide-white/10">
              {navLinks.map((link, idx) => {
                const isActive = currentPage === link.id;
                return (
                  <motion.li
                    key={link.id}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * idx, duration: 0.35 }}
                  >
                    <button
                      onClick={() => handleSelect(link.id)}
                      className="group flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-8 text-left cursor-pointer w-full py-4 sm:py-6 transition-colors"
                      aria-current={isActive ? "page" : undefined}
                    >
                      <span className="font-mono text-xs sm:text-sm text-[#CBD5E1]/50 font-medium tabular-nums">
                        0{idx + 1}
                      </span>
                      <span
                        className={`font-serif font-light text-3xl sm:text-5xl lg:text-6xl transition-all duration-300 group-hover:translate-x-2 ${
                          isActive
                            ? "text-[#E2E8F0] italic"
                            : "text-white group-hover:text-[#E2E8F0] group-hover:italic"
                        }`}
                      >
                        {link.label}
                      </span>
                      <span className="text-[10px] sm:text-xs font-sans font-medium tracking-[0.2em] uppercase text-[#CBD5E1]/55 group-hover:text-[#E2E8F0] transition-colors sm:ml-auto flex items-center gap-3">
                        {isActive && (
                          <span className="px-2.5 py-0.5 rounded-full bg-[#E2E8F0] text-[#020818] text-[9px] font-bold tracking-[0.18em]">
                            Active
                          </span>
                        )}
                        <span>{link.tag}</span>
                        <span className="hidden sm:inline opacity-50 group-hover:opacity-100 group-hover:translate-x-1 transition-all">
                          ↗
                        </span>
                      </span>
                    </button>
                  </motion.li>
                );
              })}
            </ul>
          </div>

          {/* Footer inside Menu */}
          <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-12 lg:px-16 py-6 sm:py-7 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-white/60">
            <span className="font-sans tracking-[0.18em] text-[#CBD5E1]/85 uppercase text-[10px] font-semibold">
              Saksham Spirits Pvt. Ltd. • Strictly 25+ • Enjoy Responsibly
            </span>
            <div className="flex flex-wrap items-center gap-5 font-sans text-xs uppercase tracking-[0.16em]">
              <a
                href="https://www.instagram.com/patiyalapalace/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#E2E8F0] transition-colors flex items-center gap-1.5 font-semibold"
              >
                <span>Instagram</span>
                <span className="text-[10px] text-[#CBD5E1]/70">(@patiyalapalace)</span>
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#E2E8F0] transition-colors font-semibold"
              >
                Facebook
              </a>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
