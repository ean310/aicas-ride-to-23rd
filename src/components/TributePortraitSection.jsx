import React from 'react';
import { motion } from 'framer-motion';
import { HandDrawnSparkle } from './VideoDoodles';

export default function TributePortraitSection({ tribute, recipient }) {
  return (
    <section className="px-6 pt-7 pb-6 text-center">
      <motion.p
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.5 }}
        className="max-w-[330px] mx-auto font-story text-[13.5px] leading-[1.45] text-[#0D47A1]"
      >
        {tribute.message}
      </motion.p>

      <motion.h2
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.45 }}
        className="font-marker font-bold text-[30px] tracking-[0.03em] text-[#1565C0] mt-5 mb-2"
      >
        {recipient.name}
      </motion.h2>

      {/* Authentic Reference Wavy Coquette Bow Frame Wrapping Portrait */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55 }}
        className="relative mx-auto w-[258px] h-[378px] flex items-center justify-center"
      >
        {/* Reference Pencil Sparkles Around Portrait */}
        <HandDrawnSparkle
          double
          className="w-8 h-9 absolute -left-6 top-[44%]"
        />
        <HandDrawnSparkle
          className="w-6 h-6 absolute -left-3 bottom-5"
        />
        <HandDrawnSparkle
          className="w-6 h-6 absolute -right-5 top-10"
        />
        <HandDrawnSparkle
          double
          className="w-8 h-9 absolute -right-6 bottom-20"
        />

        {/* Portrait Clipped Softly Inside the Organic Wavy Silhouette */}
        <div className="relative z-10 w-[212px] h-[324px] mt-4 rounded-[76px] overflow-hidden bg-[#0D47A1] shadow-[0_16px_34px_rgba(13,71,161,0.16)]">
          <img
            src={tribute.portraitUrl}
            alt={recipient.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Exact Reference Double-Line Wavy Coquette Bow Frame Overlay */}
        <img
          src="/doodles/wavy-frame.svg"
          alt=""
          aria-hidden="true"
          draggable={false}
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-fill z-20"
        />
      </motion.div>
    </section>
  );
}
