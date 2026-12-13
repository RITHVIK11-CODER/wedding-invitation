import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronDown } from "lucide-react";
import OrnamentalDivider from "../components/OrnamentalDivider";

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ t, onExplore }) {
  const sectionRef = useRef(null);
  const auraRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !sectionRef.current || !auraRef.current) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.to(auraRef.current, {
        y: 60,
        scale: 1.06,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[86vh] items-center justify-center overflow-hidden px-4 py-16 sm:py-24 text-center"
      style={{
        background:
          "radial-gradient(circle at 50% 24%, #fffdf8 0%, #faf0de 52%, #f4e4cb 100%)",
      }}
    >
      {/* Subtle Parallax Golden Ambient Glow */}
      <div
        ref={auraRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 42%, rgba(212, 175, 100, 0.24) 0%, rgba(107, 29, 51, 0.04) 42%, transparent 72%)",
        }}
      />

      {/* Corner Floral Filigree Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-4 sm:left-8 sm:top-8 h-16 w-16 sm:h-24 sm:w-24 border-l-2 border-t-2 border-[#b4853b]/35 rounded-tl-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-4 top-4 sm:right-8 sm:top-8 h-16 w-16 sm:h-24 sm:w-24 border-r-2 border-t-2 border-[#b4853b]/35 rounded-tr-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-4 bottom-4 sm:left-8 sm:bottom-8 h-16 w-16 sm:h-24 sm:w-24 border-l-2 border-b-2 border-[#b4853b]/35 rounded-bl-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-4 bottom-4 sm:right-8 sm:bottom-8 h-16 w-16 sm:h-24 sm:w-24 border-r-2 border-b-2 border-[#b4853b]/35 rounded-br-3xl"
      />

      <div className="relative z-10 mx-auto max-w-3xl">
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65 }}
          className="text-xs sm:text-sm font-semibold tracking-[0.26em] uppercase text-[#8e6422]"
        >
          {t.ganesha}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08 }}
          className="mt-3 text-sm sm:text-base font-medium text-[#6b1d33]"
        >
          {t.brandTitle}
        </motion.p>

        <OrnamentalDivider className="my-5" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.14 }}
          className="space-y-3"
        >
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-[#431120] leading-[1.18]">
            <span className="block">{t.bride}</span>
            <span className="my-2 block text-2xl sm:text-3xl font-normal text-[#b4853b]">
              &amp;
            </span>
            <span className="block">{t.groom}</span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.24 }}
          className="mx-auto mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-[#5e3239]"
        >
          {t.invitationMessage}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.34 }}
          className="mt-8 flex justify-center"
        >
          <button
            type="button"
            onClick={onExplore}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#6b1d33] px-7 py-3.5 text-sm sm:text-base font-medium text-[#fffaf2] shadow-[0_12px_28px_-10px_rgba(107,29,51,0.55)] transition-colors hover:bg-[#561527] cursor-pointer"
          >
            <span>{t.scrollToDetails}</span>
            <ChevronDown className="h-4 w-4 text-[#dfbe78]" aria-hidden="true" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
