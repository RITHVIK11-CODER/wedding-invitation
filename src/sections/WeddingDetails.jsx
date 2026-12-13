import { useState } from "react";
import { motion } from "motion/react";
import { Calendar, CalendarPlus, Check, Clock, MapPin } from "lucide-react";
import { weddingData } from "../data/weddingData";
import { downloadEventICS } from "../utils/calendar";
import OrnamentalDivider from "../components/OrnamentalDivider";

export default function WeddingDetails({ language, t }) {
  const [downloaded, setDownloaded] = useState(false);

  const handleCalendarDownload = () => {
    const ok = downloadEventICS({
      id: "wedding-muhurtham",
      filename: "pilli-wedding-muhurtham",
      title:
        language === "te"
          ? "పిల్లి వారి పెళ్లి పిలుపు — నిఖిల & అజయ్ కుమార్ యాదవ్ వివాహం"
          : "Nikhila & Ajay Kumar Yadav Wedding Muhurtham",
      description: t.invitationMessage,
      date: weddingData.wedding.date,
      time: weddingData.wedding.time,
      endTime: weddingData.wedding.endTime,
    });

    if (ok) {
      setDownloaded(true);
      setTimeout(() => setDownloaded(false), 3000);
    }
  };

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
      subvalue: t.venueAddress,
    },
  ];

  return (
    <section
      id="details"
      className="scroll-mt-20 px-4 py-16 sm:py-22 bg-[#f6ecdb]/80 border-y border-[#b4853b]/20"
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
                {card.subvalue && (
                  <p className="mt-2 text-sm text-[#663d44] leading-relaxed">
                    {card.subvalue}
                  </p>
                )}
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={handleCalendarDownload}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#6b1d33] px-7 py-3.5 text-sm sm:text-base font-medium text-[#fffaf2] shadow-md transition-colors hover:bg-[#561527] cursor-pointer"
          >
            {downloaded ? (
              <>
                <Check className="h-4 w-4 text-[#dfbe78]" aria-hidden="true" />
                <span>{t.calendarAddedNotice}</span>
              </>
            ) : (
              <>
                <CalendarPlus className="h-4 w-4 text-[#dfbe78]" aria-hidden="true" />
                <span>{t.calendar}</span>
              </>
            )}
          </button>

          <a
            href={weddingData.venue.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#b4853b]/50 bg-[#fffaf2] px-7 py-3.5 text-sm sm:text-base font-medium text-[#4d172b] transition-colors hover:bg-[#efe0c6]"
          >
            <MapPin className="h-4 w-4 text-[#6b1d33]" aria-hidden="true" />
            <span>{t.directions}</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
