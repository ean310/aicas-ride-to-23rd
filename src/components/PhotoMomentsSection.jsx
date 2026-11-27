import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { DiscoBallIllustration, HandDrawnSparkle, WispyBow } from './VideoDoodles';

export default function PhotoMomentsSection({ moments }) {
  const allGalleryItems = [
    ...moments.polaroids,
    ...moments.photoboothStrip.map((shot, i) => ({
      id: `strip-${i}`,
      photoUrl: shot.photoUrl,
      caption: shot.caption,
    })),
  ];

  const [activeIndex, setActiveIndex] = useState(null);
  const activeItem = activeIndex !== null ? allGalleryItems[activeIndex] : null;

  useEffect(() => {
    const onKey = (e) => {
      if (activeIndex === null) return;
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % allGalleryItems.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex(
          (prev) => (prev - 1 + allGalleryItems.length) % allGalleryItems.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, allGalleryItems.length]);

  return (
    <section className="px-6 pt-5 pb-3 relative overflow-hidden">
      {/* Authentic Reference Hanging Disco Ball + Tilted FF Providence Sans Bold Title */}
      <div className="flex items-center justify-between gap-2 mb-4">
        <motion.div
          initial={{ opacity: 0, rotate: -6, y: -10 }}
          whileInView={{ opacity: 1, rotate: 0, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="shrink-0 -ml-2"
        >
          <DiscoBallIllustration className="w-[132px] h-auto" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 18, rotate: 7 }}
          whileInView={{ opacity: 1, x: 0, rotate: 4 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="flex-1 text-center"
        >
          <h2 className="font-marker font-bold text-[33px] leading-[1.02] tracking-[0.02em] text-[#1565C0] uppercase">
            {moments.titleLine1}
            <br />
            {moments.titleLine2}
          </h2>
        </motion.div>
      </div>

      {/* 2-Column Staggered Clean Editorial Polaroid Grid */}
      <div className="grid grid-cols-2 gap-4 pt-1">
        {moments.polaroids.map((item, idx) => {
          const isStaggered = idx % 2 === 1;
          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              whileHover={{ scale: 1.03, rotate: 0 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.4, delay: (idx % 2) * 0.08 }}
              style={{ rotate: `${item.tilt}deg` }}
              className={`group relative text-left bg-[#FFFFFF] p-2 pb-3 rounded-[6px] shadow-[0_10px_24px_rgba(13,71,161,0.11)] cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#1565C0] ${
                isStaggered ? 'mt-5' : ''
              }`}
            >
              <span
                aria-hidden="true"
                style={{ transform: `translateX(-50%) rotate(${item.tapeAngle}deg)` }}
                className="absolute -top-2 left-1/2 w-14 h-4 bg-[#90CAF9]/55 rounded-[2px] z-10"
              />

              <div className="aspect-[4/4.35] w-full overflow-hidden rounded-[3px] bg-[#EDF5FC]">
                <img
                  src={item.photoUrl}
                  alt={item.caption}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              <p className="font-story text-[13.5px] leading-snug text-[#0D47A1] mt-2 text-center">
                {item.caption}
              </p>
            </motion.button>
          );
        })}
      </div>

      {/* Reference Quote + Tilted 3-Slot Deep-Blue Photobooth Strip */}
      <div className="mt-11 flex items-center justify-between gap-3">
        <motion.div
          initial={{ opacity: 0, x: -14 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="flex-1 text-left pl-0.5 relative"
        >
          <WispyBow className="w-14 h-16 mb-1.5" />
          <p className="font-story text-[13px] leading-[1.45] text-[#0D47A1]">
            “{moments.quoteText}”
          </p>
          {moments.quoteNote && (
            <p className="font-marker font-bold text-[12px] text-[#1565C0] mt-2">
              {moments.quoteNote}
            </p>
          )}
          <HandDrawnSparkle
            double
            className="w-7 h-8 absolute right-1 top-1"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 18, rotate: 0 }}
          whileInView={{ opacity: 1, x: 0, rotate: -7 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="w-[144px] shrink-0 bg-[#0D47A1] p-2 pb-4 rounded-[4px] shadow-[0_18px_34px_rgba(13,71,161,0.26)]"
        >
          <div className="flex flex-col gap-2">
            {moments.photoboothStrip.map((shot, idx) => {
              const galleryIdx = moments.polaroids.length + idx;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveIndex(galleryIdx)}
                  className="block w-full aspect-[4/3] overflow-hidden bg-[#EDF5FC] rounded-[2px] cursor-pointer group"
                >
                  <img
                    src={shot.photoUrl}
                    alt={shot.caption}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </button>
              );
            })}
          </div>
          <p className="text-center font-marker font-bold text-[9.5px] tracking-[0.14em] uppercase text-[#EDF5FC]/90 mt-2">
            {moments.stripFooter}
          </p>
        </motion.div>
      </div>

      {/* Full-View Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-5 bg-[#0D47A1]/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.92, y: 14, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.94, y: 10, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-[350px] bg-[#FFFFFF] rounded-[16px] p-3.5 pb-4 shadow-[0_24px_60px_rgba(13,71,161,0.42)]"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close"
                className="absolute top-2.5 right-2.5 z-20 w-9 h-9 rounded-full bg-[#FFFFFF]/95 text-[#0D47A1] border border-[#90CAF9] flex items-center justify-center shadow hover:bg-[#EDF5FC] cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>

              <div className="overflow-hidden rounded-[10px] aspect-[4/4.2] bg-[#EDF5FC]">
                <img
                  src={activeItem.photoUrl}
                  alt={activeItem.caption}
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="font-story text-[14px] text-[#0D47A1] mt-3 px-2 text-center leading-[1.42]">
                {activeItem.detailCaption || activeItem.caption}
              </p>

              <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-[#EDF5FC]">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + allGalleryItems.length) % allGalleryItems.length
                    )
                  }
                  className="btn-ref-secondary min-h-[36px] px-3.5 text-[12px] flex items-center gap-1 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  Prev
                </button>
                <span className="font-story text-[12px] text-[#0D47A1]/75">
                  {activeIndex + 1} / {allGalleryItems.length}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex + 1) % allGalleryItems.length)
                  }
                  className="btn-ref-primary min-h-[36px] px-3.5 text-[12px] flex items-center gap-1 cursor-pointer"
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
