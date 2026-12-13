import { motion } from "motion/react";
import { ExternalLink, MapPin, Navigation } from "lucide-react";
import { weddingData } from "../data/weddingData";
import OrnamentalDivider from "../components/OrnamentalDivider";
import WhatsAppShare from "../components/WhatsAppShare";

export default function Venue({ t }) {
  return (
    <section
      id="venue"
      className="scroll-mt-20 px-4 py-16 sm:py-22 bg-gradient-to-b from-[#fffaf2] to-[#f7ecdb]"
    >
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-xs sm:text-sm font-medium tracking-[0.26em] uppercase text-[#8e6422]">
            {t.venueSectionTag}
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#4d172b]">
            {t.venueSectionTitle}
          </h2>
          <OrnamentalDivider />
        </motion.div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Venue Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="royal-card rounded-3xl p-7 sm:p-9 flex flex-col justify-between text-center lg:text-left"
          >
            <div>
              <div className="mx-auto lg:mx-0 mb-5 flex h-12 w-12 items-center justify-center rounded-full border border-[#b4853b]/45 bg-[#f7ecdb] text-[#6b1d33]">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#431120]">
                {t.venueName}
              </h3>

              <p className="mt-3 text-base sm:text-lg text-[#5c2734] leading-relaxed">
                {t.venueAddress}
              </p>

              <p className="mt-3 inline-flex items-center gap-2 rounded-full border border-[#b4853b]/35 bg-[#fffaf2] px-4 py-1.5 text-xs sm:text-sm text-[#7a5019]">
                <Navigation className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{t.venueHighlight}</span>
              </p>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
              <a
                href={weddingData.venue.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#6b1d33] px-7 py-3.5 text-sm sm:text-base font-medium text-[#fffaf2] shadow-md transition-colors hover:bg-[#561527]"
              >
                <MapPin className="h-4 w-4 text-[#dfbe78]" aria-hidden="true" />
                <span>{t.openMaps}</span>
                <ExternalLink className="h-3.5 w-3.5 opacity-80" aria-hidden="true" />
              </a>
            </div>
          </motion.div>

          {/* WhatsApp Share Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex"
          >
            <div className="w-full flex flex-col justify-center">
              <WhatsAppShare t={t} />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
