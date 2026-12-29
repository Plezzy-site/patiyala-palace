import React from "react";

export const MonkeyMarquee: React.FC = () => {
  const text = "PATIYALA PALACE • INDIAN CRAFTED MALT • BATCH NO. 01 • ";
  const fullText = text.repeat(8);

  return (
    <div
      className="relative w-full overflow-hidden py-5 sm:py-7 select-none my-4 sm:my-6 border-y border-[#CBD5E1]/15 bg-[#020818]/40 backdrop-blur-sm"
      style={{
        maskImage:
          "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)",
      }}
      aria-hidden="true"
    >
      <div className="animate-marquee flex items-center whitespace-nowrap text-[#CBD5E1]/75 font-serif font-light text-lg sm:text-2xl md:text-3xl tracking-[0.24em] uppercase">
        <span className="mx-4">{fullText}</span>
        <span className="mx-4">{fullText}</span>
      </div>
    </div>
  );
};
