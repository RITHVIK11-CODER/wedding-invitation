import { motion } from "motion/react";
import OrnamentalDivider from "../components/OrnamentalDivider";

export default function SpecialBlessings() {
  return (
    <section
      aria-label="Special Blessings"
      className="px-4 py-10 sm:py-14 bg-[#fffaf2]"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.7 }}
        className="relative mx-auto max-w-3xl overflow-hidden rounded-3xl border border-[#dfbe78]/50 px-6 py-8 sm:px-10 sm:py-10 text-center text-[#fffaf2] shadow-[0_22px_50px_-20px_rgba(67,17,32,0.45)]"
        style={{
          background:
            "linear-gradient(145deg, #6b1d33 0%, #4b1223 58%, #380b18 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 rounded-2xl border border-[#dfbe78]/30"
        />

        <div className="relative z-10">
          <OrnamentalDivider light className="mt-0 mb-5" />

          <p className="font-display text-lg sm:text-2xl font-semibold leading-relaxed text-[#f7e3b7]">
            || శ్రీమతి, శ్రీ ఈటల జమున- రాజేందర్ గార్ల ఆశీస్సులతో...
          </p>

          <p className="mt-3 text-base sm:text-xl font-medium tracking-wide text-[#fffaf2]">
            మాజీ మంత్రి వర్యులు, M.P. మల్కాజిగిరి
          </p>

          <OrnamentalDivider light className="mt-5 mb-0" />
        </div>
      </motion.div>
    </section>
  );
}
