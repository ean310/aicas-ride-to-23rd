import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useTransform } from 'framer-motion';
import { ChevronsUp, Heart, MailOpen } from 'lucide-react';
import { HandDrawnSparkle, ScribbleCircle, WispyBow } from './VideoDoodles';

export default function EnvelopeLetterSection({ letter }) {
  const [isOpen, setIsOpen] = useState(false);
  const dragY = useMotionValue(0);
  const touchStartYRef = useRef(null);

  const pullGlowOpacity = useTransform(dragY, [0, -65], [0.7, 1]);
  const sealScale = useTransform(dragY, [0, -65], [1, 0.86]);

  const handleOpen = () => {
    setIsOpen(true);
    dragY.set(0);
  };

  const handleClose = () => {
    setIsOpen(false);
    dragY.set(0);
  };

  const handleDragEnd = (_, info) => {
    if (info.offset.y < -40 || info.velocity.y < -150) {
      handleOpen();
    }
  };

  const handleTouchStart = (e) => {
    if (e.touches && e.touches.length > 0) {
      touchStartYRef.current = e.touches[0].clientY;
    }
  };

  const handleTouchEnd = (e) => {
    if (
      touchStartYRef.current !== null &&
      e.changedTouches &&
      e.changedTouches.length > 0
    ) {
      const deltaY = e.changedTouches[0].clientY - touchStartYRef.current;
      if (deltaY < -32) {
        handleOpen();
      }
    }
    touchStartYRef.current = null;
  };

  return (
    <section className="min-h-full w-full flex flex-col justify-center px-5 py-4 text-center relative">
      {/* Editorial Heading in FF Providence Sans Bold */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative inline-flex items-center justify-center mb-5 self-center"
      >
        <HandDrawnSparkle
          double
          className="w-8 h-9 absolute -left-9 -top-2"
        />
        <HandDrawnSparkle
          className="w-5 h-5 absolute -right-7 bottom-0"
        />
        <h2 className="font-marker font-bold text-[29px] leading-[1.08] tracking-[0.03em] text-[#1565C0] uppercase">
          {letter.heading}
        </h2>
      </motion.div>

      <AnimatePresence mode="wait">
        {!isOpen ? (
          /* Closed Editorial Envelope with Swipe-Up Kop Surat */
          <motion.div
            key="envelope-swipe-closed"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, y: -16 }}
            transition={{ duration: 0.42 }}
            className="w-full max-w-[350px] mx-auto pt-12 pb-4 relative"
          >
            {/* Reference Watercolor Bow Accents */}
            <WispyBow className="w-14 h-16 absolute -top-2 -left-3 -rotate-12 z-40" />
            <WispyBow className="w-13 h-15 absolute -bottom-3 -right-2 rotate-12 z-40" />

            <div className="relative h-[238px] rounded-[20px] bg-[#B8DCFA] border-[1.8px] border-[#1565C0] shadow-[0_18px_38px_rgba(13,71,161,0.16)] overflow-visible">
              {/* Open Back Flap */}
              <svg
                viewBox="0 0 360 72"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="absolute -top-11 inset-x-0 w-full h-12 z-0 pointer-events-none"
              >
                <polygon
                  points="4,72 180,5 356,72"
                  fill="#B8DCFA"
                  stroke="#1565C0"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>

              {/* Draggable / Swipe-Up Kop Surat */}
              <motion.div
                drag="y"
                dragConstraints={{ top: -120, bottom: 0 }}
                dragSnapToOrigin
                dragElastic={{ top: 0.35, bottom: 0.04 }}
                style={{ y: dragY }}
                onDragEnd={handleDragEnd}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                className="touch-none select-none cursor-grab active:cursor-grabbing absolute -top-9 inset-x-3.5 h-[174px] rounded-[14px] bg-[#FFFFFF] border-[1.8px] border-[#1565C0]/80 shadow-[0_8px_22px_rgba(13,71,161,0.14)] z-10 overflow-hidden px-4 pt-2.5 pb-4 flex flex-col items-center"
              >
                <motion.div
                  style={{ opacity: pullGlowOpacity }}
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                  className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-[#EDF5FC] border border-[#90CAF9] text-[#1565C0] font-marker font-bold text-[11px] uppercase tracking-wider"
                >
                  <ChevronsUp className="w-3.5 h-3.5" />
                  <span>{letter.swipeHint}</span>
                </motion.div>

                <div className="w-full mt-2 pb-1.5 border-b border-dashed border-[#90CAF9] flex items-center justify-between">
                  <p className="font-marker font-bold text-[13px] tracking-[0.06em] text-[#1565C0] uppercase">
                    {letter.letterheadTitle}
                  </p>
                  <WispyBow className="w-8 h-9 -my-2 shrink-0" />
                </div>

                <p className="w-full text-left font-marker font-bold text-[19px] text-[#0D47A1] mt-2.5">
                  {letter.greeting}
                </p>
              </motion.div>

              {/* Envelope Front Pocket Flaps */}
              <svg
                viewBox="0 0 360 238"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="absolute inset-0 w-full h-full rounded-[19px] z-20 pointer-events-none"
              >
                <polygon
                  points="0,34 180,144 0,238"
                  fill="#CFE7FC"
                  stroke="#1565C0"
                  strokeWidth="1.8"
                />
                <polygon
                  points="360,34 180,144 360,238"
                  fill="#CFE7FC"
                  stroke="#1565C0"
                  strokeWidth="1.8"
                />
                <polygon
                  points="0,238 180,122 360,238"
                  fill="#E5F2FD"
                  stroke="#1565C0"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
              </svg>

              {/* Scribble-Framed Wax Seal & Recipient Label */}
              <div className="relative z-30 h-full flex flex-col items-center justify-end pb-4 pointer-events-none">
                <motion.div
                  style={{ scale: sealScale }}
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative w-14 h-14 flex items-center justify-center mb-1.5"
                >
                  <ScribbleCircle className="w-14 h-14 absolute inset-0" />
                  <span className="w-10 h-10 rounded-full bg-[#0D47A1] flex items-center justify-center shadow-[0_6px_14px_rgba(13,71,161,0.28)]">
                    <Heart className="w-4.5 h-4.5 text-[#EDF5FC] fill-[#90CAF9]" />
                  </span>
                </motion.div>
                <p className="font-marker font-bold text-[17px] text-[#0D47A1]">
                  {letter.envelopeTo}
                </p>
              </div>
            </div>
          </motion.div>
        ) : (
          /* Unfolded Full Stationery Letter in FF Providence Sans */
          <motion.div
            key="envelope-open-letter"
            initial={{ opacity: 0, y: 28, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            className="relative rounded-[20px] border-[1.8px] border-[#1565C0]/75 bg-[#FFFFFF] shadow-[0_18px_42px_rgba(13,71,161,0.14)] overflow-hidden text-left"
          >
            <div className="px-5 py-3 bg-[#EDF5FC] border-b border-[#90CAF9] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-[10px] bg-[#0D47A1] text-[#FFFFFF] flex items-center justify-center shrink-0">
                  <MailOpen className="w-4 h-4 text-[#90CAF9]" />
                </div>
                <p className="font-marker font-bold text-[14px] tracking-[0.06em] text-[#1565C0] uppercase">
                  {letter.letterheadTitle}
                </p>
              </div>
              <WispyBow className="w-10 h-11 -my-2 shrink-0" />
            </div>

            <div className="ruled-paper relative px-5 py-4 pl-8">
              <div
                aria-hidden="true"
                className="absolute top-0 bottom-0 left-5 w-[1.5px] bg-[#90CAF9]/75"
              />

              <h3 className="font-marker font-bold text-[21px] text-[#1565C0] leading-[30px] mb-2">
                {letter.greeting}
              </h3>

              <div className="space-y-3 font-story text-[13.5px] leading-[30px] text-[#0D47A1]">
                {letter.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-4 pt-1 flex items-end justify-between gap-2">
                <div>
                  <p className="font-story text-[14px] text-[#1565C0] leading-tight">
                    {letter.signOff}
                  </p>
                  <p className="font-marker font-bold text-[15px] text-[#0D47A1] mt-0.5">
                    {letter.sender}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleClose}
                  className="btn-ref-secondary min-h-[36px] px-4 py-1.5 text-[12px] cursor-pointer shrink-0"
                >
                  {letter.closeButtonText}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
