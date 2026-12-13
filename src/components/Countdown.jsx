import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { weddingData } from "../data/weddingData";
import OrnamentalDivider from "./OrnamentalDivider";

const WEDDING_TIMESTAMP = new Date(weddingData.wedding.isoStart).getTime();

function computeTimeLeft() {
  const difference = WEDDING_TIMESTAMP - Date.now();

  if (difference <= 0) {
    return {
      completed: true,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  return {
    completed: false,
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((difference / (1000 * 60)) % 60),
    seconds: Math.floor((difference / 1000) % 60),
  };
}

export default function Countdown({ t }) {
  const [timeLeft, setTimeLeft] = useState(computeTimeLeft);

  useEffect(() => {
    if (timeLeft.completed) {
      return undefined;
    }

    const timer = setInterval(() => {
      const next = computeTimeLeft();
      setTimeLeft(next);
      if (next.completed) {
        clearInterval(timer);
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft.completed]);

  const items = [
    { key: "days", label: t.days, value: timeLeft.days },
    { key: "hours", label: t.hours, value: timeLeft.hours },
    { key: "minutes", label: t.minutes, value: timeLeft.minutes },
    { key: "seconds", label: t.seconds, value: timeLeft.seconds },
  ];

  return (
    <section
      id="countdown"
      className="relative scroll-mt-20 px-4 py-16 sm:py-20 text-center bg-[#fffaf2]"
    >
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs sm:text-sm font-medium tracking-[0.26em] uppercase text-[#8e6422]">
            {t.countdownTag}
          </p>

          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#4d172b]">
            {t.countdownTitle}
          </h2>

          <OrnamentalDivider />
        </motion.div>

        {timeLeft.completed && (
          <p className="mb-6 inline-block rounded-full border border-[#b4853b]/40 bg-[#f7ecdb] px-5 py-2 text-sm font-medium text-[#6b1d33]">
            {t.countdownCompleted}
          </p>
        )}

        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
          {items.map((item, idx) => (
            <motion.div
              key={item.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="royal-card rounded-2xl p-5 sm:p-7"
            >
              <p className="font-display text-4xl sm:text-5xl font-semibold tabular-nums text-[#6b1d33]">
                {String(item.value).padStart(2, "0")}
              </p>
              <p className="mt-2.5 text-xs sm:text-sm font-medium tracking-[0.18em] uppercase text-[#8e6422]">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
