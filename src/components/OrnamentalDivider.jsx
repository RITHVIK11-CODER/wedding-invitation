export default function OrnamentalDivider({ light = false, className = "" }) {
  const strokeColor = light ? "#dfbe78" : "#b4853b";

  return (
    <div
      className={`flex items-center justify-center gap-3 my-4 ${className}`}
      aria-hidden="true"
    >
      <span
        className="h-px w-12 sm:w-20"
        style={{
          background: `linear-gradient(90deg, transparent, ${strokeColor})`,
        }}
      />
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        className="shrink-0"
      >
        <path
          d="M14 3C15.8 7.4 18.6 10.2 23 12C18.6 13.8 15.8 16.6 14 21C12.2 16.6 9.4 13.8 5 12C9.4 10.2 12.2 7.4 14 3Z"
          stroke={strokeColor}
          strokeWidth="1.2"
          fill={light ? "rgba(223,190,120,0.16)" : "rgba(180,133,59,0.14)"}
        />
        <circle cx="14" cy="12" r="2.1" fill={strokeColor} />
        <circle cx="7.5" cy="20.5" r="1.1" fill={strokeColor} opacity="0.7" />
        <circle cx="20.5" cy="20.5" r="1.1" fill={strokeColor} opacity="0.7" />
      </svg>
      <span
        className="h-px w-12 sm:w-20"
        style={{
          background: `linear-gradient(270deg, transparent, ${strokeColor})`,
        }}
      />
    </div>
  );
}
