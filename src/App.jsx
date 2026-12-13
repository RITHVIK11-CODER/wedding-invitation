import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, MotionConfig } from "motion/react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useLanguage } from "./hooks/useLanguage";
import IntroScreen from "./components/IntroScreen";
import LanguageToggle from "./components/LanguageToggle";
import Petals from "./components/Petals";
import Countdown from "./components/Countdown";
import Hero from "./sections/Hero";
import SpecialBlessings from "./sections/SpecialBlessings";
import CoupleGallery from "./sections/CoupleGallery";
import WeddingDetails from "./sections/WeddingDetails";
import EventsTimeline from "./sections/EventsTimeline";
import FamilyBlessings from "./sections/FamilyBlessings";
import Venue from "./sections/Venue";
import Footer from "./sections/Footer";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const { language, setLanguage, t } = useLanguage();
  const [opened, setOpened] = useState(false);
  const lenisRef = useRef(null);

  useEffect(() => {
    if (!opened) {
      return undefined;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      return undefined;
    }

    const lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    let rafId = 0;
    const onRaf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(onRaf);
    };
    rafId = requestAnimationFrame(onRaf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [opened]);

  const scrollToSection = useCallback((sectionId) => {
    const target = document.getElementById(sectionId);
    if (!target) {
      return;
    }

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target);
      return;
    }

    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const scrollToTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0);
      return;
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#fffaf2] text-[#4d172b]">
        <AnimatePresence mode="wait">
          {!opened && (
            <IntroScreen
              language={language}
              setLanguage={setLanguage}
              t={t}
              onOpen={() => setOpened(true)}
            />
          )}
        </AnimatePresence>

        {opened && (
          <>
            <Petals />

            <div className="fixed right-4 top-4 z-40">
              <LanguageToggle
                language={language}
                setLanguage={setLanguage}
                compact
              />
            </div>

            <main className="relative z-10 overflow-x-clip">
              <Hero
                t={t}
                onExplore={() => scrollToSection("details")}
              />
              <SpecialBlessings />
              <Countdown t={t} />
              <CoupleGallery language={language} t={t} />
              <WeddingDetails language={language} t={t} />
              <EventsTimeline language={language} t={t} />
              <FamilyBlessings t={t} />
              <Venue t={t} />
            </main>

            <Footer t={t} onBackToTop={scrollToTop} />
          </>
        )}
      </div>
    </MotionConfig>
  );
}
