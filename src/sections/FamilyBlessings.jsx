import { motion } from "motion/react";
import { HeartHandshake } from "lucide-react";
import OrnamentalDivider from "../components/OrnamentalDivider";

export default function FamilyBlessings({ t }) {
  return (
    <section
      id="family"
      className="relative scroll-mt-20 overflow-hidden px-4 py-18 sm:py-24 text-center text-[#fffaf2]"
      style={{
        background:
          "linear-gradient(155deg, #5e172c 0%, #481021 55%, #370b18 100%)",
      }}
    >
      {/* Ambient gold glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 50% 30%, rgba(223, 190, 120, 0.14) 0%, transparent 62%)",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.75 }}
        className="relative z-10 mx-auto max-w-3xl rounded-3xl border border-[#dfbe78]/35 bg-[#3e0e1c]/55 p-8 sm:p-12 backdrop-blur-sm shadow-2xl"
      >
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#dfbe78]/45 bg-[#5e172c] text-[#dfbe78]">
          <HeartHandshake className="h-5 w-5" aria-hidden="true" />
        </div>

        <p className="text-xs sm:text-sm font-medium tracking-[0.26em] uppercase text-[#dfbe78]">
          {t.familyTag}
        </p>

        <p className="mt-3 text-sm sm:text-base text-[#f7e7c8]/90">
          {t.hostsLabel}
        </p>

        <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#fffaf2]">
          {t.familyHosts}
        </h2>

        <OrnamentalDivider light className="my-6" />

        <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#dfbe78]">
          {t.blessingsTitle}
        </p>

        <p className="mx-auto mt-3 max-w-xl text-base sm:text-lg leading-relaxed text-[#fff5e4]/95">
          {t.blessings}
        </p>

        <p className="mt-7 font-editorial text-lg italic text-[#dfbe78]">
          {t.withLove}
        </p>
      </motion.div>
    </section>
  );
}
