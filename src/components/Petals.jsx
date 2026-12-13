const PETALS = [
  { id: "p1", left: "6%", size: 14, duration: "15s", delay: "0s", drift: "38px", spin: "240deg", type: "rose" },
  { id: "p2", left: "15%", size: 11, duration: "18s", delay: "-5s", drift: "-32px", spin: "310deg", type: "jasmine" },
  { id: "p3", left: "24%", size: 15, duration: "14s", delay: "-9s", drift: "46px", spin: "210deg", type: "rose" },
  { id: "p4", left: "34%", size: 10, duration: "17s", delay: "-2s", drift: "-28px", spin: "290deg", type: "jasmine" },
  { id: "p5", left: "45%", size: 13, duration: "16s", delay: "-11s", drift: "34px", spin: "250deg", type: "rose" },
  { id: "p6", left: "56%", size: 11, duration: "19s", delay: "-4s", drift: "-44px", spin: "320deg", type: "jasmine" },
  { id: "p7", left: "67%", size: 14, duration: "15s", delay: "-8s", drift: "26px", spin: "230deg", type: "rose" },
  { id: "p8", left: "78%", size: 12, duration: "17s", delay: "-13s", drift: "-36px", spin: "280deg", type: "jasmine" },
  { id: "p9", left: "88%", size: 15, duration: "14.5s", delay: "-6s", drift: "30px", spin: "260deg", type: "rose" },
  { id: "p10", left: "94%", size: 11, duration: "18.5s", delay: "-1s", drift: "-24px", spin: "300deg", type: "jasmine" },
];

const MOTES = [
  { id: "m1", left: "12%", top: "18%", size: 5, duration: "5.5s", delay: "0s" },
  { id: "m2", left: "26%", top: "42%", size: 4, duration: "6.8s", delay: "-2s" },
  { id: "m3", left: "41%", top: "24%", size: 6, duration: "7.2s", delay: "-4s" },
  { id: "m4", left: "58%", top: "64%", size: 4, duration: "6s", delay: "-1.5s" },
  { id: "m5", left: "73%", top: "28%", size: 5, duration: "7.5s", delay: "-3.2s" },
  { id: "m6", left: "84%", top: "54%", size: 4, duration: "6.4s", delay: "-0.8s" },
  { id: "m7", left: "18%", top: "74%", size: 5, duration: "7s", delay: "-2.7s" },
  { id: "m8", left: "66%", top: "82%", size: 5, duration: "5.8s", delay: "-4.1s" },
];

export default function Petals() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
      aria-hidden="true"
    >
      {PETALS.map((petal) => (
        <span
          key={petal.id}
          className="animate-petal-fall absolute -top-8"
          style={{
            left: petal.left,
            width: `${petal.size}px`,
            height: `${petal.size * 1.25}px`,
            "--petal-duration": petal.duration,
            "--petal-delay": petal.delay,
            "--petal-drift": petal.drift,
            "--petal-spin": petal.spin,
            borderRadius:
              petal.type === "rose"
                ? "75% 25% 70% 30% / 65% 35% 65% 35%"
                : "55% 45% 60% 40% / 75% 75% 25% 25%",
            background:
              petal.type === "rose"
                ? "radial-gradient(circle at 30% 30%, #e7a0b0 0%, #b54560 72%, #862640 100%)"
                : "radial-gradient(circle at 35% 30%, #ffffff 0%, #fdf3dc 78%, #ebd6a7 100%)",
            boxShadow:
              petal.type === "rose"
                ? "0 4px 10px rgba(107, 29, 51, 0.16)"
                : "0 3px 8px rgba(180, 133, 59, 0.18)",
          }}
        />
      ))}

      {MOTES.map((mote) => (
        <span
          key={mote.id}
          className="animate-golden-mote absolute rounded-full"
          style={{
            left: mote.left,
            top: mote.top,
            width: `${mote.size}px`,
            height: `${mote.size}px`,
            "--mote-duration": mote.duration,
            "--mote-delay": mote.delay,
            background: "radial-gradient(circle, #f3d793 0%, rgba(212, 175, 100, 0) 72%)",
          }}
        />
      ))}
    </div>
  );
}
