import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { submitRoyalCircleMember } from "../services/api";

export const MonkeyClubSection: React.FC = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);
  const [isOpenModal, setIsOpenModal] = useState(false);

  useEffect(() => {
    if (!isOpenModal) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    (window as any).__lenis?.stop();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpenModal(false);
    };
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      (window as any).__lenis?.start();
      window.removeEventListener("keydown", handleKey);
    };
  }, [isOpenModal]);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!cleanEmail || !emailRegex.test(cleanEmail)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setIsSubmitting(true);
    try {
      await submitRoyalCircleMember(cleanEmail);
      setIsRegistered(true);
      setTimeout(() => {
        setIsOpenModal(false);
        setIsRegistered(false);
        setEmail("");
      }, 2400);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative w-full py-2 sm:py-3 select-none">
      <div className="palace-container">
        <motion.div
          initial={{ opacity: 0, scale: 0.99 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75 }}
          className="relative w-full h-[58svh] sm:h-[68vh] lg:h-[clamp(500px,70vh,740px)] min-h-[420px] rounded-2xl sm:rounded-3xl overflow-hidden bg-black shadow-2xl border border-[#CBD5E1]/25 flex items-end sm:items-center justify-center sm:justify-end p-4 sm:p-10 lg:p-16"
        >
          {/* Background Image */}
          <img
            src="/assets/editorial/club_friends_toast.jpg"
            alt="The Royal Circle - Private Cellar Toasting"
            className="absolute inset-0 w-full h-full object-cover object-center filter brightness-[0.82] contrast-[1.06]"
          />

          <div className="absolute inset-0 bg-gradient-to-t sm:bg-gradient-to-r from-black/80 sm:from-black/35 via-black/25 to-black/70 pointer-events-none" />

          {/* Floating Dark Glass Card */}
          <div className="relative z-10 w-full sm:max-w-md p-5 sm:p-8 lg:p-9 rounded-2xl sm:rounded-3xl bg-[#061b4c]/92 backdrop-blur-xl border border-[#CBD5E1]/40 text-white shadow-2xl">
            <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.26em] text-[#CBD5E1]/85 block mb-2">
              Private Cellar
            </span>

            <h3 className="font-serif font-normal text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-none mb-2.5 sm:mb-3">
              The Royal Circle
            </h3>

            <p className="font-sans font-light text-xs sm:text-sm text-[#CBD5E1]/90 leading-relaxed mb-5 sm:mb-6">
              Ceremonial tastings, private batch reserves, and cellar access privileges.
            </p>

            <button
              onClick={() => {
                setError("");
                setIsOpenModal(true);
              }}
              className="w-full py-3.5 sm:py-4 rounded-full bg-[#E2E8F0] hover:bg-white text-[#020818] font-sans font-bold text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg hover:shadow-[0_0_25px_rgba(226,232,240,0.35)] hover:-translate-y-0.5"
            >
              <span>Request Access</span>
              <span>↗</span>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Membership Signup Modal */}
      <AnimatePresence>
        {isOpenModal && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="royal-circle-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[140] bg-black/88 backdrop-blur-xl flex items-center justify-center p-4"
            onClick={() => setIsOpenModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 12 }}
              className="relative w-full max-w-lg rounded-2xl sm:rounded-3xl bg-[#061b4c] border border-[#CBD5E1]/60 p-6 sm:p-9 text-center text-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setIsOpenModal(false)}
                aria-label="Close Royal Circle Modal"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 hover:bg-[#E2E8F0] hover:text-[#020818] text-white flex items-center justify-center font-bold text-sm transition-all cursor-pointer border border-white/15"
              >
                ✕
              </button>

              <div className="w-16 h-16 mx-auto mb-4 p-1.5 rounded-full border border-[#CBD5E1]/70 bg-black/40">
                <img
                  src="/assets/logo/pp_logo_silver_clean.png"
                  alt="Patiyala Palace Crest"
                  className="w-full h-full object-contain"
                />
              </div>

              <h3
                id="royal-circle-modal-title"
                className="font-serif font-normal text-3xl text-white tracking-tight mb-2"
              >
                The Royal Circle
              </h3>
              <p className="font-sans text-xs sm:text-sm text-[#CBD5E1]/85 mb-6 font-light">
                Invitations to ceremonial tastings and private reserve allocations.
              </p>

              {isRegistered ? (
                <div className="p-4 rounded-2xl bg-[#E2E8F0] text-[#020818] font-sans font-semibold text-sm tracking-wide shadow-lg">
                  Welcome to The Royal Circle. We look forward to connecting with you.
                </div>
              ) : (
                <form onSubmit={handleRegister} noValidate className="flex flex-col gap-3">
                  <label htmlFor="royal-circle-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="royal-circle-email"
                    type="email"
                    required
                    maxLength={100}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError("");
                    }}
                    placeholder="Enter your email address"
                    className="px-5 py-3.5 rounded-full bg-black/55 border border-white/25 text-white placeholder-white/45 text-sm font-sans focus:outline-none focus:border-[#E2E8F0]"
                  />
                  {error && (
                    <p role="alert" className="text-xs text-red-300 font-sans">
                      {error}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="py-3.5 rounded-full bg-[#E2E8F0] hover:bg-white disabled:opacity-70 text-[#020818] font-sans font-bold text-xs uppercase tracking-[0.2em] cursor-pointer shadow-lg transition-all"
                  >
                    {isSubmitting ? "Submitting..." : "Request Invitation"}
                  </button>
                  <span className="text-[10px] text-white/55 uppercase mt-2 font-sans tracking-[0.18em]">
                    Strictly 25+ years of age. Please drink responsibly.
                  </span>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
