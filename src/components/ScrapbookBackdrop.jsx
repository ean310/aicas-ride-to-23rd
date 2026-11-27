import React from 'react';
import { motion } from 'framer-motion';
import { HandDrawnSparkle, ScribbleCircle, WispyBow } from './VideoDoodles';

/**
 * Editorial Scrapbook Supporting Backdrop inspired by pleasurein.my.id/genz-birhday/page-2:
 * Uses soft scattered watercolor bows, hand-drawn charcoal 4-point sparkles, and organic
 * scribble circles around the 414x896 margins so every page feels lively yet refined.
 */
export default function ScrapbookBackdrop({ variant = 0 }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden z-0"
    >
      {/* Top-Left & Top-Right Soft Twinkling Pencil Sparkles */}
      <motion.div
        animate={{ scale: [0.92, 1.12, 0.92], opacity: [0.55, 0.9, 0.55] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-12 left-3"
      >
        <HandDrawnSparkle double className="w-8 h-9" />
      </motion.div>

      <motion.div
        animate={{ scale: [1, 1.16, 1], opacity: [0.45, 0.82, 0.45] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
        className="absolute top-16 right-3.5"
      >
        <HandDrawnSparkle className="w-6 h-6" />
      </motion.div>

      {/* Variant-Specific Scattered Reference Bows & Scribble Accents */}
      {variant % 2 === 0 ? (
        <>
          <motion.div
            animate={{ y: [0, -5, 0], rotate: [-12, -7, -12] }}
            transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[28%] -left-2.5 opacity-60"
          >
            <WispyBow className="w-11 h-12" />
          </motion.div>

          <motion.div
            animate={{ y: [0, 5, 0], rotate: [10, 15, 10] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
            className="absolute bottom-24 right-2 opacity-65"
          >
            <WispyBow className="w-11 h-12" />
          </motion.div>

          <div className="absolute -bottom-6 -left-6 opacity-[0.11]">
            <ScribbleCircle className="w-28 h-28" />
          </div>
        </>
      ) : (
        <>
          <motion.div
            animate={{ y: [0, -6, 0], rotate: [8, 13, 8] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-[24%] -right-2 opacity-60"
          >
            <WispyBow className="w-11 h-12" />
          </motion.div>

          <motion.div
            animate={{ y: [0, 5, 0], rotate: [-10, -5, -10] }}
            transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
            className="absolute bottom-24 left-2 opacity-65"
          >
            <WispyBow className="w-11 h-12" />
          </motion.div>

          <div className="absolute top-24 -left-8 opacity-[0.1]">
            <ScribbleCircle className="w-26 h-26" />
          </div>
        </>
      )}

      {/* Mid & Lower Margin Soft Sparkles */}
      <motion.div
        animate={{ scale: [0.9, 1.15, 0.9], opacity: [0.45, 0.8, 0.45] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay: 1.1 }}
        className="absolute top-[62%] left-2.5"
      >
        <HandDrawnSparkle className="w-5 h-5" />
      </motion.div>

      <motion.div
        animate={{ scale: [0.95, 1.14, 0.95], opacity: [0.45, 0.85, 0.45] }}
        transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
        className="absolute bottom-32 right-3"
      >
        <HandDrawnSparkle double className="w-7 h-8" />
      </motion.div>
    </div>
  );
}
