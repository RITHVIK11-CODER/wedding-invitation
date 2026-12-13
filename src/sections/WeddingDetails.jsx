import { motion } from "motion/react";
import { Calendar, Clock, MapPin } from "lucide-react";
import OrnamentalDivider from "../components/OrnamentalDivider";

export default function WeddingDetails({ t }) {
  const detailCards = [
    {
      icon: Calendar,
      label: t.dateLabel,
      value: t.dateValue,
    },
    {
      icon: Clock,
      label: t.timeLabel,
      value: t.timeValue,
    },
    {
      icon: MapPin,
      label: t.venueLabel,
      value: t.venueName,
    },
  ];

  return (
    <section
      id="details"
      className="px-4 py-16 sm:py-20 bg-[#f6ecdb]/80 border-y border-[#b4853b]/20"
    >
      <div className="mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs sm:text-sm font-medium tracking-[0.26em] uppercase text-[#8e6422]">
            {t.detailsTag}
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#4d172b]">
            {t.detailsTitle}
          </h2>
          <OrnamentalDivider />
        </motion.div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {detailCards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, delay: index * 0.1 }}
                className="royal-card rounded-3xl p-7 flex flex-col items-center text-center"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-[#b4853b]/40 bg-[#f6ecdb] text-[#6b1d33]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#8e6422]">
                  {card.label}
                </p>
                <p className="mt-2 font-display text-xl sm:text-2xl font-semibold text-[#431120]">
                  {card.value}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
