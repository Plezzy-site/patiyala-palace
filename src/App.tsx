import { useEffect, useState, useRef } from "react";
import Lenis from "@studio-freight/lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence } from "framer-motion";

// Core Components
import { CustomCursor } from "./components/CustomCursor";
import { DynamicSilkBackground } from "./components/DynamicSilkBackground";
import { AgeGate } from "./components/AgeGate";
import { MenuOverlay } from "./components/MenuOverlay";
import { MonkeyHeader } from "./components/MonkeyHeader";

// Monkey Shoulder Exact Video Sections
import { MonkeyHeroSection } from "./sections/MonkeyHeroSection";
import { MonkeyEditorialSection } from "./sections/MonkeyEditorialSection";
import { MonkeyCraftSection } from "./sections/MonkeyCraftSection";
import { MonkeyCocktailsCarousel } from "./sections/MonkeyCocktailsCarousel";
import { MonkeyCultureCollab } from "./sections/MonkeyCultureCollab";
import { MonkeyMarquee } from "./sections/MonkeyMarquee";
import { MonkeyNewsGrid } from "./sections/MonkeyNewsGrid";
import { MonkeyClubSection } from "./sections/MonkeyClubSection";
import { MonkeyFooterSection } from "./sections/MonkeyFooterSection";

// Dedicated Sub-Pages
import { OurCocktailsPage } from "./sections/OurCocktailsPage";
import { OurStoryPage } from "./sections/OurStoryPage";
import { PalaceSessionsPage } from "./sections/PalaceSessionsPage";
import { FindUsPage } from "./sections/FindUsPage";
import { ComingSoonPage } from "./components/ComingSoonPage";

// Global launch gate: set to true to display the luxury Coming Soon page to all visitors
const COMING_SOON_ACTIVE = false;

gsap.registerPlugin(ScrollTrigger);

type Page = "home" | "cocktails" | "story" | "sessions" | "find-us";

function App() {
  const [currentPage, setCurrentPage] = useState<Page>(() => {
    if (typeof window === "undefined") return "home";
    const params = new URLSearchParams(window.location.search);
    const hash = window.location.hash;
    if (
      params.get("page") === "find-us" ||
      hash === "#find-us" ||
      hash === "#outlets" ||
      hash === "#locations"
    ) {
      return "find-us";
    }
    if (
      params.get("page") === "cocktails" ||
      hash === "#cocktails" ||
      hash === "#our-cocktails"
    ) {
      return "cocktails";
    }
    if (
      params.get("page") === "story" ||
      hash === "#story" ||
      hash === "#our-story" ||
      hash === "#story-page"
    ) {
      return "story";
    }
    if (
      params.get("page") === "sessions" ||
      hash === "#sessions" ||
      hash === "#palace-sessions" ||
      hash === "#ghazals"
    ) {
      return "sessions";
    }
    return "home";
  });

  const [isAgeVerified, setIsAgeVerified] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    try {
      return (
        localStorage.getItem("patiala_age_verified") === "true" ||
        (import.meta.env.DEV &&
          new URLSearchParams(window.location.search).get("verified") === "true")
      );
    } catch {
      return false;
    }
  });

  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      const hash = window.location.hash;
      if (
        params.get("page") === "find-us" ||
        hash === "#find-us" ||
        hash === "#outlets"
      ) {
        setCurrentPage("find-us");
      } else if (params.get("page") === "cocktails" || hash === "#cocktails") {
        setCurrentPage("cocktails");
      } else if (
        params.get("page") === "story" ||
        hash === "#story" ||
        hash === "#our-story"
      ) {
        setCurrentPage("story");
      } else if (
        params.get("page") === "sessions" ||
        hash === "#sessions" ||
        hash === "#palace-sessions"
      ) {
        setCurrentPage("sessions");
      } else {
        setCurrentPage("home");
      }
    };
    window.addEventListener("popstate", handlePopState);

    // Smooth scrolling with Lenis (optimized for desktop, laptop, and mobile touch)
    const isTouch =
      typeof window !== "undefined" &&
      ("ontouchstart" in window || navigator.maxTouchPoints > 0);
    const lenis = new Lenis({
      duration: isTouch ? 0.85 : 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.0,
    });
    lenisRef.current = lenis;
    (window as any).__lenis = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    document.body.style.backgroundColor = "#030D26";
    document.body.style.color = "#ffffff";

    return () => {
      window.removeEventListener("popstate", handlePopState);
      gsap.ticker.remove(raf);
      (window as any).__lenis = null;
      lenis.destroy();
    };
  }, []);

  const handleAgeVerification = () => {
    try {
      localStorage.setItem("patiala_age_verified", "true");
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
    setIsAgeVerified(true);
  };

  const handleResetAgeGate = () => {
    try {
      localStorage.removeItem("patiala_age_verified");
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
    setIsAgeVerified(false);
  };

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
    if (page === "home") {
      window.history.pushState({}, "", "/");
    } else {
      window.history.pushState({}, "", `?page=${page}`);
    }
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  };

  if (COMING_SOON_ACTIVE) {
    return <ComingSoonPage />;
  }

  return (
    <div className="relative w-full min-h-screen bg-[#020818] text-white overflow-x-clip selection:bg-[#CBD5E1] selection:text-black font-sans">
      {/* Enlarged Dynamic Liquid Silk Background (Scroll-Driven Parallax) */}
      <DynamicSilkBackground />

      {/* Luxury Custom Cursor (desktop fine-pointer devices only) */}
      <CustomCursor />

      {/* 25+ Age Verification Gate */}
      <AnimatePresence>
        {!isAgeVerified && <AgeGate onVerify={handleAgeVerification} />}
      </AnimatePresence>

      {/* Responsive Floating Navigation Header */}
      <MonkeyHeader
        currentPage={currentPage}
        onOpenMenu={() => setIsMenuOpen(true)}
        onNavigateHome={() => navigateTo("home")}
        onNavigate={navigateTo}
      />

      {/* Slide-out Menu Overlay */}
      <MenuOverlay
        isOpen={isMenuOpen}
        currentPage={currentPage}
        onClose={() => setIsMenuOpen(false)}
        onNavigate={(sectionId) => {
          if (sectionId === "find-us") navigateTo("find-us");
          else if (sectionId === "story") navigateTo("story");
          else if (sectionId === "cocktails") navigateTo("cocktails");
          else if (sectionId === "sessions") navigateTo("sessions");
          else navigateTo("home");
        }}
      />

      {/* Main Pages Flow */}
      {currentPage === "find-us" ? (
        <main className="relative z-10 w-full pt-16 sm:pt-20 lg:pt-24">
          <FindUsPage
            onBackToHome={() => navigateTo("home")}
            onExploreCocktails={() => navigateTo("cocktails")}
          />
        </main>
      ) : currentPage === "cocktails" ? (
        <main className="relative z-10 w-full pt-16 sm:pt-20 lg:pt-24">
          <OurCocktailsPage
            onBackToHome={() => navigateTo("home")}
            onNavigateToDecanter={() => navigateTo("home")}
          />
        </main>
      ) : currentPage === "story" ? (
        <main className="relative z-10 w-full">
          <OurStoryPage
            onBackToHome={() => navigateTo("home")}
            onExploreCocktails={() => navigateTo("cocktails")}
            onExploreSessions={() => navigateTo("sessions")}
            onNavigateFindUs={() => navigateTo("find-us")}
          />
        </main>
      ) : currentPage === "sessions" ? (
        <main className="relative z-10 w-full">
          <PalaceSessionsPage
            onBackToHome={() => navigateTo("home")}
            onExploreCocktails={() => navigateTo("cocktails")}
            onExploreStory={() => navigateTo("story")}
          />
        </main>
      ) : (
        <main className="relative z-10 w-full flex flex-col">
          {/* 1. HERO BANNER */}
          <MonkeyHeroSection />

          {/* 2. EDITORIAL SPLIT: THE RITUAL & SENSORY ESSENCE */}
          <MonkeyEditorialSection />

          {/* 3. FROM THE ROOTS OF PATIALA / OUR CRAFT */}
          <MonkeyCraftSection onExploreCraft={() => navigateTo("story")} />

          {/* 4. PALACE COCKTAILS MOSAIC */}
          <MonkeyCocktailsCarousel onSeeAllRecipes={() => navigateTo("cocktails")} />

          {/* 5. PALACE SESSIONS */}
          <MonkeyCultureCollab onExploreSessions={() => navigateTo("sessions")} />

          {/* 6. CONTINUOUS MARQUEE TICKER */}
          <MonkeyMarquee />

          {/* 7. THE DISPATCHES (HERITAGE & CHRONICLES) */}
          <MonkeyNewsGrid />

          {/* 8. THE ROYAL CIRCLE */}
          <MonkeyClubSection />

          {/* 9. FOOTER */}
          <MonkeyFooterSection
            onOpenAgeGate={handleResetAgeGate}
            onNavigateHome={() => navigateTo("home")}
          />
        </main>
      )}
    </div>
  );
}

export default App;
