import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export const CustomCursor = () => {
  const [enabled, setEnabled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [cursorText, setCursorText] = useState("");
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const smoothX = useSpring(mouseX, { stiffness: 500, damping: 38, mass: 0.4 });
  const smoothY = useSpring(mouseY, { stiffness: 500, damping: 38, mass: 0.4 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setEnabled(finePointer.matches);
    update();
    finePointer.addEventListener("change", update);
    return () => finePointer.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setIsVisible(true);
    };

    const handleOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const clickable = target?.closest("button, a, [role='button'], [data-cursor]");
      if (clickable) {
        setIsHovered(true);
        setCursorText(clickable.getAttribute("data-cursor") || "");
      } else {
        setIsHovered(false);
        setCursorText("");
      }
    };

    const handleLeave = () => setIsVisible(false);

    window.addEventListener("mousemove", handleMove, { passive: true });
    window.addEventListener("mouseover", handleOver, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseover", handleOver);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled) return null;

  const size = isHovered ? (cursorText ? 76 : 38) : 10;

  return (
    <motion.div
      aria-hidden="true"
      className="custom-cursor fixed top-0 left-0 rounded-full pointer-events-none z-[9999] flex items-center justify-center text-[#E2E8F0] font-sans text-[10px] tracking-widest uppercase -translate-x-1/2 -translate-y-1/2"
      style={{
        x: smoothX,
        y: smoothY,
      }}
      animate={{
        width: size,
        height: size,
        opacity: isVisible ? 1 : 0,
        backgroundColor: isHovered ? "rgba(203, 213, 225, 0.14)" : "#CBD5E1",
        border: isHovered ? "1.5px solid #CBD5E1" : "1px solid transparent",
      }}
      transition={{ type: "spring", stiffness: 420, damping: 32 }}
    >
      {cursorText && (
        <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          {cursorText}
        </motion.span>
      )}
    </motion.div>
  );
};
