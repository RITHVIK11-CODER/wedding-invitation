import { motion } from "motion/react";
import { Sparkles } from "lucide-react";
import LanguageToggle from "./LanguageToggle";
import OrnamentalDivider from "./OrnamentalDivider";

export default function IntroScreen({ language, setLanguage, t, onOpen }) {
  return (
    <motion.div
      key="intro-screen"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center overflow-y-auto px-4 py-6 sm:py-8"
      style={{
        background:
          "radial-gradient(circle at 50% 25%, #fffdf8 0%, #f8ebd6 52%, #efe0c6 100%)",
      }}
    >
      {/* Subtle ambient glow */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(212, 175, 100, 0.22) 0%, transparent 60%)",
        }}
      />

      {/* Top Language Toggle */}
      <div className="relative z-20 mb-4 flex w-full max-w-xl justify-end shrink-0">
        <LanguageToggle language={language} setLanguage={setLanguage} compact />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 my-auto w-full max-w-xl rounded-3xl border border-[#b4853b]/45 bg-[#fffcf6]/95 p-6 sm:p-11 text-center shadow-[0_28px_80px_-20px_rgba(67,17,32,0.28)]"
      >
        {/* Inner gold hairline frame */}
        <div
          className="pointer-events-none absolute inset-3 rounded-2xl border border-[#b4853b]/25"
          aria-hidden="true"
        />

        {/* Top Crest */}
        <div className="relative flex flex-col items-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#b4853b]/45 bg-[#f7ecdb] text-[#6b1d33] shadow-inner">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <path
                d="M14 4C16.2 8.2 19.8 11.8 24 14C19.8 16.2 16.2 19.8 14 24C11.8 19.8 8.2 16.2 4 14C8.2 11.8 11.8 8.2 14 4Z"
                stroke="#b4853b"
                strokeWidth="1.4"
                fill="rgba(107, 29, 51, 0.08)"
              />
              <circle cx="14" cy="14" r="2.6" fill="#6b1d33" />
            </svg>
          </div>

          <p className="text-xs sm:text-sm font-medium tracking-[0.22em] uppercase text-[#8e6422]">
            {t.ganesha}
          </p>

          <h1 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#6b1d33] leading-snug">
            {t.brandTitle}
          </h1>

          <p className="mt-2 text-sm text-[#6d454c]">{t.welcomeSubtitle}</p>

          <OrnamentalDivider className="my-5" />

          <div className="space-y-1.5">
            <p className="font-display text-2xl sm:text-3xl font-semibold text-[#431120]">
              {t.brideShort}
            </p>
            <p className="text-sm tracking-[0.25em] uppercase text-[#b4853b]">&amp;</p>
            <p className="font-display text-2xl sm:text-3xl font-semibold text-[#431120]">
              {t.groomShort}
            </p>
          </div>

          <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#b4853b]/35 bg-[#f8eedc] px-4 py-1.5 text-xs sm:text-sm font-medium text-[#6b1d33]">
            <span>{t.dateValue}</span>
            <span aria-hidden="true">•</span>
            <span>{t.timeValue}</span>
          </p>

          <motion.button
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onOpen}
            className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#6b1d33] via-[#7b233c] to-[#5a162a] px-8 py-3.5 text-sm sm:text-base font-medium text-[#fffaf2] shadow-[0_14px_30px_-10px_rgba(107,29,51,0.55)] transition-shadow hover:shadow-[0_18px_36px_-8px_rgba(107,29,51,0.65)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6b1d33]"
          >
            <Sparkles className="h-4 w-4 text-[#dfbe78]" aria-hidden="true" />
            <span>{t.openInvitation}</span>
          </motion.button>

          <p className="mt-3 text-xs text-[#8b6a55]">{t.tapToEnter}</p>
        </div>
      </motion.div>
    </motion.div>
  );
}
