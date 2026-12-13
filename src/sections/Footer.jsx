import { ArrowUp } from "lucide-react";
import OrnamentalDivider from "../components/OrnamentalDivider";
import WhatsAppShare from "../components/WhatsAppShare";

export default function Footer({ t, onBackToTop }) {
  return (
    <footer className="border-t border-[#b4853b]/30 bg-[#431120] px-4 py-12 text-center text-[#fffaf2]">
      <div className="mx-auto max-w-4xl">
        <p className="text-xs font-medium tracking-[0.26em] uppercase text-[#dfbe78]">
          {t.brandTitle}
        </p>

        <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#fffaf2]">
          {t.footerLine}
        </h2>

        <p className="mt-2 text-sm text-[#f3dfba]/90">
          {t.dateValue} • {t.timeValue}
        </p>

        <OrnamentalDivider light className="my-5" />

        <p className="text-sm text-[#f3dfba]/85">{t.footerBlessing}</p>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <WhatsAppShare t={t} compact />

          <button
            type="button"
            onClick={onBackToTop}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#dfbe78]/40 bg-[#5a162a] px-5 py-2.5 text-sm font-medium text-[#fffaf2] transition-colors hover:bg-[#6b1d33] cursor-pointer"
          >
            <ArrowUp className="h-4 w-4 text-[#dfbe78]" aria-hidden="true" />
            <span>{t.backToTop}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
