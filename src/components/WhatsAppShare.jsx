import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppShare({ t, compact = false }) {
  const [copied, setCopied] = useState(false);

  const shareUrl = `https://wa.me/?text=${encodeURIComponent(t.whatsappMessage)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(t.whatsappMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  if (compact) {
    return (
      <a
        href={shareUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 rounded-full border border-[#1f7a4c]/30 bg-[#1e7b4c] px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-transform hover:scale-[1.02] hover:bg-[#17653e]"
      >
        <FaWhatsapp className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{t.shareButton}</span>
      </a>
    );
  }

  return (
    <div className="royal-card rounded-3xl p-6 sm:p-8 text-center">
      <p className="text-xs font-medium tracking-[0.24em] uppercase text-[#8e6422]">
        {t.shareTag}
      </p>
      <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[#4d172b]">
        {t.shareTitle}
      </h3>
      <p className="mx-auto mt-3 max-w-md text-sm sm:text-base text-[#663d44]">
        {t.shareDescription}
      </p>

      <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
        <a
          href={shareUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#1e7b4c] px-7 py-3 text-sm sm:text-base font-medium text-white shadow-md transition-all hover:bg-[#17653e]"
        >
          <FaWhatsapp className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>{t.shareButton}</span>
        </a>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#b4853b]/45 bg-[#fffaf2] px-6 py-3 text-sm sm:text-base font-medium text-[#4d172b] transition-colors hover:bg-[#f5e7d0] cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-[#1e7b4c]" aria-hidden="true" />
              <span>{t.copiedButton}</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4 text-[#8e6422]" aria-hidden="true" />
              <span>{t.copyButton}</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
