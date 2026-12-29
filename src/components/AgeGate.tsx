import { useState } from "react";
import { motion } from "framer-motion";
import { sound } from "../utils/audio";

interface Props {
  onVerify: () => void;
}

export const AgeGate = ({ onVerify }: Props) => {
  const [selectedAge, setSelectedAge] = useState<"yes" | "no">("yes");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAge) {
      setErrorMessage("Please select an option to continue.");
      return;
    }
    if (selectedAge === "yes") {
      sound.playChime(660, 0.2);
      onVerify();
    } else {
      window.location.href = "https://www.google.com";
    }
  };

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-labelledby="age-gate-title"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } }}
      transition={{ duration: 0.65, ease: "easeOut" }}
      className="fixed inset-0 z-[140] bg-[#020B1F] flex flex-col justify-between min-h-[100dvh] px-4 py-4 sm:px-8 sm:py-5 overflow-y-auto selection:bg-[#CBD5E1]/30 text-white"
    >
      {/* Textured Royal Damask & Gold Fleck Background */}
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat pointer-events-none"
        style={{ backgroundImage: `url('/assets/backgrounds/age_gate_royal_textured_bg.jpg')` }}
      />
      <div className="fixed inset-0 bg-gradient-to-b from-[#03102B]/55 via-transparent to-[#020B1F]/75 pointer-events-none" />
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,rgba(2,11,31,0.68)_100%)] pointer-events-none" />

      {/* Top Brand Header (never overlaps dialog on short screens) */}
      <div className="relative z-10 w-full max-w-[1680px] mx-auto flex flex-col sm:flex-row justify-between items-center gap-1 text-[10px] tracking-[0.28em] uppercase text-[#CBD5E1]/90 font-display pointer-events-none font-bold drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)] text-center sm:text-left">
        <span>PATIYALA PALACE</span>
        <span className="text-[#CBD5E1]/70">WHERE ROYALTY MEETS THE BARREL</span>
      </div>

      {/* Main Centered Dialog Card */}
      <motion.div
        initial={{ y: 20, opacity: 0, scale: 0.97 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-md sm:max-w-lg w-full mx-auto bg-[#03102B]/88 backdrop-blur-2xl border border-[#CBD5E1]/45 shadow-[0_30px_90px_rgba(0,0,0,0.9)] rounded-2xl sm:rounded-3xl p-5 sm:p-8 text-center my-3 sm:my-4 text-white"
      >
        {/* Royal Seal */}
        <div className="relative mx-auto mb-3.5 sm:mb-4 w-16 h-16 sm:w-20 sm:h-20">
          <div className="absolute -inset-2 rounded-full bg-[#CBD5E1]/20 blur-xl" />
          <div className="relative w-full h-full rounded-full border border-[#CBD5E1]/90 p-2 flex items-center justify-center bg-[#04153B] shadow-[0_4px_25px_rgba(226,232,240,0.3)]">
            <img
              src="/assets/logo/pp_logo_silver_clean.png"
              alt="Patiyala Palace Official Seal"
              className="w-full h-full object-contain filter drop-shadow-[0_2px_8px_rgba(226,232,240,0.45)]"
            />
          </div>
        </div>

        {/* Brand Name */}
        <div className="mb-3 sm:mb-4">
          <span className="font-display text-[10px] sm:text-[11px] text-[#CBD5E1] tracking-[0.32em] uppercase font-bold block mb-1">
            ROYAL HOUSE OF
          </span>
          <h1
            id="age-gate-title"
            className="font-display text-2xl sm:text-3xl md:text-4xl text-white tracking-[0.12em] font-black uppercase"
          >
            PATIYALA PALACE
          </h1>
        </div>

        {/* Legal Drinking Age Heading */}
        <h2 className="font-display text-sm sm:text-base text-white/95 font-bold leading-snug tracking-wide uppercase mb-4 sm:mb-5 max-w-sm mx-auto">
          YOU MUST BE OF LEGAL DRINKING AGE (25+) TO ENTER.
        </h2>

        {/* Accessible Radio Selector Form */}
        <form onSubmit={handleSubmit} className="w-full max-w-sm sm:max-w-md mx-auto flex flex-col items-center">
          <fieldset className="w-full flex flex-col gap-2.5 mb-4 sm:mb-5">
            <legend className="sr-only">Age verification</legend>

            <label
              className={`flex items-center justify-between px-4 sm:px-5 py-3 rounded-xl border transition-all cursor-pointer select-none ${
                selectedAge === "yes"
                  ? "border-[#CBD5E1] bg-[#CBD5E1]/15 shadow-md text-white"
                  : "border-white/15 hover:border-[#CBD5E1]/40 text-white/75"
              }`}
            >
              <input
                type="radio"
                name="age-verify"
                value="yes"
                checked={selectedAge === "yes"}
                onChange={() => {
                  setSelectedAge("yes");
                  setErrorMessage("");
                }}
                className="sr-only"
              />
              <span className="font-sans text-xs sm:text-sm tracking-wide font-medium text-left">
                I am of legal drinking age (25+)
              </span>
              <span
                className={`flex-shrink-0 ml-3 w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${
                  selectedAge === "yes" ? "border-[#CBD5E1] bg-[#CBD5E1]" : "border-white/35"
                }`}
              >
                {selectedAge === "yes" && <span className="w-1.5 h-1.5 rounded-full bg-[#04153B]" />}
              </span>
            </label>

            <label
              className={`flex items-center justify-between px-4 sm:px-5 py-3 rounded-xl border transition-all cursor-pointer select-none ${
                selectedAge === "no"
                  ? "border-[#CBD5E1] bg-[#CBD5E1]/15 shadow-md text-white"
                  : "border-white/15 hover:border-[#CBD5E1]/40 text-white/75"
              }`}
            >
              <input
                type="radio"
                name="age-verify"
                value="no"
                checked={selectedAge === "no"}
                onChange={() => {
                  setSelectedAge("no");
                  setErrorMessage("");
                }}
                className="sr-only"
              />
              <span className="font-sans text-xs sm:text-sm tracking-wide font-medium text-left">
                I am not of legal age
              </span>
              <span
                className={`flex-shrink-0 ml-3 w-4 h-4 rounded-full border flex items-center justify-center transition-colors ${
                  selectedAge === "no" ? "border-[#CBD5E1] bg-[#CBD5E1]" : "border-white/35"
                }`}
              >
                {selectedAge === "no" && <span className="w-1.5 h-1.5 rounded-full bg-[#04153B]" />}
              </span>
            </label>
          </fieldset>

          {errorMessage && (
            <p role="alert" className="font-sans text-xs text-red-400 mb-3 tracking-wide">
              {errorMessage}
            </p>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3.5 px-8 gold-cta-btn font-display text-xs tracking-[0.25em] uppercase font-extrabold rounded-full shadow-2xl mb-4 cursor-pointer"
          >
            ENTER THE SITE
          </button>

          {/* Terms & Compliance */}
          <div className="space-y-1.5 text-center">
            <p className="font-sans text-[11px] text-white/60 leading-relaxed">
              By accessing this website you agree that you are of legal drinking age in your jurisdiction and accept our terms and conditions.
            </p>
            <p className="font-sans text-[10px] text-[#F8FAFC] font-bold tracking-wide">
              STRICTLY 25+ • SAKSHAM SPIRITS PVT. LTD. • DRINK RESPONSIBLY
            </p>
          </div>
        </form>
      </motion.div>

      {/* Bottom Footer Note */}
      <div className="relative z-10 w-full text-center">
        <p className="font-sans text-[10px] text-white/45 tracking-[0.22em] uppercase">
          SAKSHAM SPIRITS PVT. LTD. • INDIAN CRAFTED MALT WHISKY
        </p>
      </div>
    </motion.div>
  );
};
