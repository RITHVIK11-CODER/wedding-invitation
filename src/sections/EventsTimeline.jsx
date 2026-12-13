import { useState } from "react";
import { motion } from "motion/react";
import { CalendarPlus, Check, Clock, Sparkles, Sun } from "lucide-react";
import { weddingData } from "../data/weddingData";
import { downloadEventICS } from "../utils/calendar";
import OrnamentalDivider from "../components/OrnamentalDivider";

const EVENT_ICONS = {
  mehendi: Sparkles,
  haldi: Sun,
  wedding: CalendarPlus,
};

export default function EventsTimeline({ language, t }) {
  const [downloadedId, setDownloadedId] = useState(null);

  const handleEventCalendar = (eventItem, localized) => {
    const ok = downloadEventICS({
      id: `pilli-${eventItem.id}`,
      filename: `pilli-${eventItem.id}`,
      title:
        language === "te"
          ? `${localized.name} — ${t.brideShort} & ${t.groomShort}`
          : `${localized.name} — ${t.brideShort} & ${t.groomShort}`,
      description: localized.description,
      date: eventItem.date,
      time: eventItem.time,
      endTime: eventItem.endTime,
      allDay: eventItem.allDay,
    });

    if (ok) {
      setDownloadedId(eventItem.id);
      setTimeout(() => setDownloadedId(null), 2600);
    }
  };

  return (
    <section id="events" className="px-4 py-16 sm:py-22 bg-[#fffaf2]">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-xs sm:text-sm font-medium tracking-[0.26em] uppercase text-[#8e6422]">
            {t.eventsTag}
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#4d172b]">
            {t.eventsTitle}
          </h2>
          <OrnamentalDivider />
          <p className="mx-auto max-w-xl text-sm sm:text-base text-[#663d44]">
            {t.eventsSubtitle}
          </p>
        </motion.div>

        <div className="relative mt-12">
          {/* Vertical Spine on desktop */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[#b4853b]/55 to-transparent"
          />

          <div className="space-y-8">
            {weddingData.events.map((eventItem, index) => {
              const Icon = EVENT_ICONS[eventItem.id] || Sparkles;
              const localized = t.eventItems[eventItem.id];
              const isMainCeremony = eventItem.id === "wedding";
              const isLeft = index % 2 === 0;
              const isDownloaded = downloadedId === eventItem.id;

              return (
                <motion.div
                  key={eventItem.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.65, delay: index * 0.08 }}
                  className={`relative flex flex-col md:flex-row ${
                    isLeft ? "md:justify-start" : "md:justify-end"
                  }`}
                >
                  {/* Center Dot */}
                  <div
                    aria-hidden="true"
                    className="hidden md:flex absolute left-1/2 top-7 z-10 h-9 w-9 -translate-x-1/2 items-center justify-center rounded-full border border-[#b4853b] bg-[#fffaf2] text-[#6b1d33] shadow-sm"
                  >
                    <Icon className="h-4 w-4" />
                  </div>

                  <div className="w-full md:w-[calc(50%-2.25rem)] royal-card rounded-3xl p-6 sm:p-7 text-left">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.18em] uppercase text-[#8e6422]">
                        <Icon className="h-4 w-4 md:hidden" aria-hidden="true" />
                        <span>
                          {isMainCeremony
                            ? t.mainCeremonyLabel
                            : t.preWeddingLabel}
                        </span>
                      </span>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          isMainCeremony
                            ? "bg-[#6b1d33] text-[#fffaf2]"
                            : "border border-[#b4853b]/35 bg-[#f7ecdb] text-[#7c5319]"
                        }`}
                      >
                        {localized.badge}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-semibold text-[#431120]">
                      {localized.name}
                    </h3>

                    <p className="mt-2 text-sm sm:text-base text-[#663d44] leading-relaxed">
                      {localized.description}
                    </p>

                    <div className="mt-4 flex items-center gap-2 text-sm font-medium text-[#5c2734]">
                      <Clock className="h-4 w-4 text-[#8e6422] shrink-0" aria-hidden="true" />
                      <span>{localized.dateDisplay}</span>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#b4853b]/20">
                      <button
                        type="button"
                        onClick={() => handleEventCalendar(eventItem, localized)}
                        className="inline-flex items-center gap-2 rounded-full bg-[#6b1d33] px-5 py-2.5 text-xs sm:text-sm font-medium text-[#fffaf2] transition-colors hover:bg-[#561527] cursor-pointer"
                      >
                        {isDownloaded ? (
                          <>
                            <Check className="h-4 w-4 text-[#dfbe78]" aria-hidden="true" />
                            <span>{t.calendarAddedNotice}</span>
                          </>
                        ) : (
                          <>
                            <CalendarPlus className="h-4 w-4 text-[#dfbe78]" aria-hidden="true" />
                            <span>
                              {eventItem.allDay ? t.calendarAllDay : t.calendar}
                            </span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
