import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export type NavPage = "home" | "cocktails" | "story" | "sessions" | "find-us";

interface Props {
  currentPage?: NavPage;
  onOpenMenu: () => void;
  onNavigateHome: () => void;
  onNavigate?: (page: NavPage) => void;
}

const DESKTOP_LINKS: { label: string; id: NavPage }[] = [
  { label: "Home", id: "home" },
  { label: "Cocktails", id: "cocktails" },
  { label: "Our Story", id: "story" },
  { label: "Sessions", id: "sessions" },
  { label: "Find Us", id: "find-us" },
];

export const MonkeyHeader: React.FC<Props> = ({
  currentPage = "home",
  onOpenMenu,
  onNavigateHome,
  onNavigate,
}) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLinkClick = (page: NavPage) => {
    if (onNavigate) onNavigate(page);
    else if (page === "home") onNavigateHome();
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 pointer-events-none transition-all duration-300 ${
        scrolled ? "py-2 sm:py-2.5" : "py-2.5 sm:py-3.5 md:py-4"
      }`}
    >
      <div className="relative w-full max-w-[1680px] mx-auto px-2.5 sm:px-4 md:px-5 lg:px-6 flex items-center justify-between gap-2">
        {/* Left: Brand Pill + Mobile/Tablet Hamburger */}
        <div className="flex items-center gap-2 sm:gap-2.5 pointer-events-auto">
          <button
            onClick={onNavigateHome}
            className={`h-10 sm:h-11 px-2.5 sm:px-4 rounded-full text-white border backdrop-blur-xl flex items-center gap-2 sm:gap-2.5 shadow-2xl transition-all duration-300 hover:scale-[1.03] cursor-pointer group ${
              scrolled
                ? "bg-[#020818]/90 border-[#CBD5E1]/45"
                : "bg-black/70 hover:bg-black/88 border-[#CBD5E1]/35"
            }`}
            aria-label="Patiyala Palace Home"
          >
            <img
              src="/assets/logo/pp_logo_silver_clean.png"
              alt="Patiyala Palace Crest"
              className="w-6 h-6 sm:w-7 sm:h-7 object-contain filter drop-shadow group-hover:rotate-6 transition-transform duration-300"
            />
            <span className="font-serif tracking-[0.14em] sm:tracking-[0.2em] font-bold text-xs sm:text-sm text-[#E2E8F0] uppercase whitespace-nowrap">
              PATIYALA PALACE
            </span>
          </button>

          {/* Hamburger Menu Button (always visible on mobile/tablet, compact on desktop) */}
          <button
            onClick={onOpenMenu}
            aria-label="Open Navigation Menu"
            className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full text-white border backdrop-blur-xl flex flex-col items-center justify-center gap-[5px] transition-all duration-300 hover:scale-[1.05] cursor-pointer shadow-xl lg:hidden ${
              scrolled
                ? "bg-[#020818]/90 border-[#CBD5E1]/45"
                : "bg-black/75 hover:bg-black/92 border-[#CBD5E1]/35"
            }`}
          >
            <span className="w-4 h-[1.5px] bg-[#E2E8F0] rounded-full" />
            <span className="w-4 h-[1.5px] bg-[#E2E8F0] rounded-full" />
            <span className="w-4 h-[1.5px] bg-[#CBD5E1] rounded-full" />
          </button>
        </div>

        {/* Center: Refined Glass Navigation Bar (true centered on Laptop & PC) */}
        <nav
          aria-label="Primary Navigation"
          className={`hidden lg:flex lg:absolute lg:left-1/2 lg:-translate-x-1/2 pointer-events-auto items-center gap-1 p-1 rounded-full border backdrop-blur-xl shadow-2xl transition-all duration-300 ${
            scrolled
              ? "bg-[#020818]/90 border-[#CBD5E1]/45"
              : "bg-black/65 border-[#CBD5E1]/30"
          }`}
        >
          {DESKTOP_LINKS.map((link) => {
            const isActive = currentPage === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`relative px-4 xl:px-5 py-2 rounded-full font-sans text-xs font-semibold tracking-[0.14em] uppercase transition-colors duration-200 cursor-pointer whitespace-nowrap ${
                  isActive ? "text-[#020818]" : "text-[#CBD5E1]/85 hover:text-white"
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                {isActive && (
                  <motion.span
                    layoutId="header-active-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-[#E2E8F0] shadow-md -z-10"
                  />
                )}
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Right: Royal Seal & Desktop Quick Menu */}
        <div className="pointer-events-auto flex items-center gap-2 sm:gap-2.5">
          <button
            onClick={onOpenMenu}
            aria-label="Open Full Navigation Menu"
            className={`hidden lg:flex h-11 px-4 rounded-full text-[#E2E8F0] hover:text-white border backdrop-blur-xl items-center gap-2 transition-all duration-300 hover:scale-[1.03] cursor-pointer shadow-xl font-sans text-[11px] font-semibold tracking-[0.18em] uppercase ${
              scrolled
                ? "bg-[#020818]/90 border-[#CBD5E1]/45"
                : "bg-black/65 hover:bg-black/88 border-[#CBD5E1]/30"
            }`}
          >
            <span>Menu</span>
            <span className="flex flex-col gap-[3.5px]">
              <span className="w-3.5 h-[1.5px] bg-current rounded-full" />
              <span className="w-3.5 h-[1.5px] bg-current rounded-full" />
            </span>
          </button>

          <button
            onClick={onNavigateHome}
            className={`relative w-10 h-10 sm:w-11 sm:h-11 rounded-full p-1.5 border backdrop-blur-xl flex items-center justify-center cursor-pointer group shadow-2xl transition-all duration-300 hover:scale-[1.05] ${
              scrolled
                ? "bg-[#020818]/90 border-[#CBD5E1]/45"
                : "bg-black/70 hover:bg-black/90 border-[#CBD5E1]/35"
            }`}
            aria-label="Patiyala Palace Seal"
          >
            <img
              src="/assets/logo/pp_logo_silver_clean.png"
              alt="Patiyala Palace Royal Seal"
              className="w-full h-full object-contain filter drop-shadow group-hover:rotate-12 transition-transform duration-500"
            />
          </button>
        </div>
      </div>
    </header>
  );
};
