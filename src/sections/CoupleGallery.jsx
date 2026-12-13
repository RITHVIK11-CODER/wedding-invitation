import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { weddingData } from "../data/weddingData";
import OrnamentalDivider from "../components/OrnamentalDivider";

export default function CoupleGallery({ language, t }) {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const closeButtonRef = useRef(null);

  const photos = weddingData.photos;

  useEffect(() => {
    if (selectedIndex === null) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedIndex(null);
      } else if (event.key === "ArrowRight") {
        setSelectedIndex((prev) => (prev + 1) % photos.length);
      } else if (event.key === "ArrowLeft") {
        setSelectedIndex((prev) => (prev - 1 + photos.length) % photos.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedIndex, photos.length]);

  return (
    <section
      id="gallery"
      className="scroll-mt-20 px-4 py-16 sm:py-22 bg-gradient-to-b from-[#fffaf2] via-[#fbf2e3] to-[#fffaf2]"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="text-xs sm:text-sm font-medium tracking-[0.26em] uppercase text-[#8e6422]">
            {t.galleryTag}
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#4d172b]">
            {t.galleryTitle}
          </h2>
          <OrnamentalDivider />
          <p className="mx-auto max-w-xl text-sm sm:text-base text-[#663d44]">
            {t.gallerySubtitle}
          </p>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          {photos.map((photo, index) => {
            const alt = language === "te" ? photo.altTe : photo.altEn;
            const caption = language === "te" ? photo.captionTe : photo.captionEn;

            return (
              <motion.figure
                key={photo.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.75, delay: index * 0.12 }}
                className="group relative overflow-hidden rounded-3xl border border-[#b4853b]/40 bg-[#f6ecdb] p-3 shadow-[0_22px_50px_-24px_rgba(67,17,32,0.3)]"
              >
                <div className="relative overflow-hidden rounded-2xl bg-[#efe1ca]">
                  <img
                    src={photo.src}
                    alt={alt}
                    decoding="async"
                    className="h-[380px] sm:h-[460px] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                  />

                  <button
                    type="button"
                    onClick={() => setSelectedIndex(index)}
                    aria-label={`${t.viewPhoto}: ${alt}`}
                    className="absolute right-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#fffaf2]/60 bg-[#431120]/70 text-[#fffaf2] backdrop-blur-sm transition-transform hover:scale-105 cursor-pointer"
                  >
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <figcaption className="px-3 pt-4 pb-2 text-center font-editorial text-lg sm:text-xl italic text-[#5c2734]">
                  {caption}
                </figcaption>
              </motion.figure>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1e070e]/90 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={t.galleryTitle}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl"
            >
              <div className="mb-3 flex justify-end">
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label={t.closeLightbox}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#dfbe78]/40 bg-[#431120] text-[#fffaf2] hover:bg-[#6b1d33] cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#b4853b]/50 bg-[#2a0c15]">
                <img
                  src={photos[selectedIndex].src}
                  alt={
                    language === "te"
                      ? photos[selectedIndex].altTe
                      : photos[selectedIndex].altEn
                  }
                  className="max-h-[70vh] w-full object-contain"
                />
              </div>

              <div className="mt-4 flex items-center justify-between text-[#fffaf2]">
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex(
                      (prev) => (prev - 1 + photos.length) % photos.length
                    )
                  }
                  aria-label={t.prevPhoto}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#dfbe78]/40 bg-[#431120]/80 px-4 py-2 text-sm hover:bg-[#6b1d33] cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>{t.prevPhoto}</span>
                </button>

                <p className="hidden sm:block text-sm text-[#f0d9ad]">
                  {language === "te"
                    ? photos[selectedIndex].captionTe
                    : photos[selectedIndex].captionEn}
                </p>

                <button
                  type="button"
                  onClick={() =>
                    setSelectedIndex((prev) => (prev + 1) % photos.length)
                  }
                  aria-label={t.nextPhoto}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#dfbe78]/40 bg-[#431120]/80 px-4 py-2 text-sm hover:bg-[#6b1d33] cursor-pointer"
                >
                  <span>{t.nextPhoto}</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
