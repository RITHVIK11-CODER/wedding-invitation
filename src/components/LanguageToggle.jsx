export default function LanguageToggle({ language, setLanguage, compact = false }) {
  return (
    <div
      role="group"
      aria-label="Language switch"
      className="inline-flex items-center rounded-full border border-[#b4853b]/40 bg-[#fffaf2]/95 p-1 shadow-sm backdrop-blur-md"
    >
      <button
        type="button"
        onClick={() => setLanguage("te")}
        aria-pressed={language === "te"}
        className={`rounded-full font-medium transition-all duration-200 cursor-pointer ${
          compact ? "px-3 py-1 text-xs" : "px-3.5 py-1.5 text-xs sm:text-sm"
        } ${
          language === "te"
            ? "bg-[#6b1d33] text-[#fffaf2] shadow-sm"
            : "text-[#54252c] hover:text-[#6b1d33]"
        }`}
      >
        తెలుగు
      </button>

      <button
        type="button"
        onClick={() => setLanguage("en")}
        aria-pressed={language === "en"}
        className={`rounded-full font-medium transition-all duration-200 cursor-pointer ${
          compact ? "px-3 py-1 text-xs" : "px-3.5 py-1.5 text-xs sm:text-sm"
        } ${
          language === "en"
            ? "bg-[#6b1d33] text-[#fffaf2] shadow-sm"
            : "text-[#54252c] hover:text-[#6b1d33]"
        }`}
      >
        English
      </button>
    </div>
  );
}
