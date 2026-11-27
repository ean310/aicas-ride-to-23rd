import React from 'react';
import { motion } from 'framer-motion';
import { HandDrawnSparkle, TypewriterText, WispyBow } from './VideoDoodles';

/**
 * Giant Hand-Drawn Crayon-Textured "23" SVG sitting behind the B&W cutout photo.
 * Uses filterUnits="userSpaceOnUse" so the thick 36px crayon strokes never clip on any edge,
 * and brings "2" and "3" closer together toward the center behind Aica's upper body.
 */
function CrayonAgeNumber() {
  return (
    <svg
      viewBox="0 0 320 220"
      fill="none"
      aria-hidden="true"
      className="w-[308px] h-[212px] overflow-visible select-none pointer-events-none"
    >
      <defs>
        {/* userSpaceOnUse prevents SVG filter bounding-box clipping on thick crayon strokes */}
        <filter
          id="crayon-grain"
          filterUnits="userSpaceOnUse"
          x="-40"
          y="-40"
          width="400"
          height="300"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.55"
            numOctaves="3"
            seed="11"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="5.5"
            xChannelSelector="R"
            yChannelSelector="G"
            result="displaced"
          />
        </filter>
        <filter
          id="crayon-core"
          filterUnits="userSpaceOnUse"
          x="-40"
          y="-40"
          width="400"
          height="300"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="2"
            seed="23"
            result="fineNoise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="fineNoise"
            scale="3.8"
            xChannelSelector="R"
            yChannelSelector="B"
          />
        </filter>
      </defs>

      {/* LEFT DIGIT: "2" (Moved inward so 2 and 3 sit closer together without being too wide apart) */}
      <g transform="translate(26, 12) rotate(-5 86 105)">
        {/* Outer Crayon Edge */}
        <path
          d="M 44 58 C 44 22, 118 16, 122 58 C 125 92, 46 124, 42 168 L 128 168"
          stroke="#0D47A1"
          strokeWidth="36"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#crayon-grain)"
          opacity="0.92"
        />
        {/* Mid Royal-Blue Crayon Fill */}
        <path
          d="M 44 58 C 44 22, 118 16, 122 58 C 125 92, 46 124, 42 168 L 128 168"
          stroke="#1565C0"
          strokeWidth="27"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#crayon-core)"
        />
        {/* Inner Textured Crayon Scribble Highlight */}
        <path
          d="M 46 57 C 46 25, 115 20, 119 58 C 122 90, 48 122, 44 166 L 125 166"
          stroke="#42A5F5"
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="10 6 16 5"
          filter="url(#crayon-grain)"
          opacity="0.55"
        />
      </g>

      {/* RIGHT DIGIT: "3" (Moved inward to pair snugly with "2") */}
      <g transform="translate(-10, 10) rotate(5 228 105)">
        {/* Outer Crayon Edge */}
        <path
          d="M 184 36 C 204 20, 264 22, 262 60 C 260 88, 224 98, 210 98 C 232 98, 268 110, 264 146 C 260 180, 196 180, 178 158"
          stroke="#0D47A1"
          strokeWidth="36"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#crayon-grain)"
          opacity="0.92"
        />
        {/* Mid Royal-Blue Crayon Fill */}
        <path
          d="M 184 36 C 204 20, 264 22, 262 60 C 260 88, 224 98, 210 98 C 232 98, 268 110, 264 146 C 260 180, 196 180, 178 158"
          stroke="#1565C0"
          strokeWidth="27"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#crayon-core)"
        />
        {/* Inner Textured Crayon Scribble Highlight */}
        <path
          d="M 186 38 C 204 24, 260 25, 259 60 C 257 86, 224 97, 212 97 C 232 97, 264 110, 261 144 C 257 176, 198 176, 181 156"
          stroke="#42A5F5"
          strokeWidth="12"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="12 5 14 6"
          filter="url(#crayon-grain)"
          opacity="0.55"
        />
      </g>
    </svg>
  );
}

export default function CoverGate({ cover, onOpen }) {
  return (
    <motion.div
      key="cover-gate"
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.04, rotateY: -16, filter: 'blur(4px)' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="h-full w-full flex flex-col items-center justify-between px-5 pt-[max(20px,env(safe-area-inset-top))] pb-[max(22px,env(safe-area-inset-bottom))] text-center relative overflow-hidden"
    >
      {/* Top Heading: THIS GIRL / IS TURNING 23RD (Previous Font & Size) */}
      <div className="relative z-20 pt-1 min-h-[72px] flex flex-col items-center justify-center">
        <TypewriterText
          text={cover.line1 || 'THIS GIRL'}
          speed={48}
          delay={80}
          triggerOnView={false}
          className="font-marker font-bold text-[30px] leading-[1.08] tracking-[0.05em] text-[#1565C0] uppercase"
        />
        <TypewriterText
          text={cover.line2 || 'IS TURNING 23RD'}
          speed={48}
          delay={480}
          triggerOnView={false}
          className="font-marker font-bold text-[32px] leading-[1.08] tracking-[0.05em] text-[#0D47A1] uppercase"
        />
      </div>

      {/* Layered Hero Collage Matching Attached Reference Screenshot */}
      <motion.div
        initial={{ opacity: 0, y: 14, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, delay: 0.12 }}
        className="relative z-10 w-full max-w-[348px] h-[448px] mx-auto flex flex-col items-center justify-start"
      >
        {/* Scattered Reference Watercolor Bows & Pencil 4-Point Sparkles */}
        <motion.div
          animate={{ y: [0, -4, 0], rotate: [2, 7, 2] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-5 right-2 z-20"
        >
          <WispyBow className="w-14 h-16" />
          <HandDrawnSparkle className="w-5 h-5 -mt-2 ml-8" />
        </motion.div>

        <motion.div
          animate={{ y: [0, 4, 0], rotate: [-8, -3, -8] }}
          transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
          className="absolute top-1 left-1.5 z-20"
        >
          <WispyBow className="w-13 h-15" />
        </motion.div>

        <HandDrawnSparkle
          double
          className="w-8 h-9 absolute top-[134px] left-5 z-20"
        />

        <motion.div
          animate={{ y: [0, -4, 0], rotate: [-4, 2, -4] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
          className="absolute top-[192px] left-4 z-20"
        >
          <WispyBow className="w-12 h-14" />
        </motion.div>

        <motion.div
          animate={{ y: [0, 5, 0], rotate: [4, 9, 4] }}
          transition={{ duration: 4.1, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
          className="absolute top-[132px] right-1.5 z-20"
        >
          <WispyBow className="w-14 h-16" />
        </motion.div>

        <HandDrawnSparkle
          className="w-5 h-5 absolute top-[162px] right-14 z-20"
        />
        <HandDrawnSparkle
          className="w-6 h-6 absolute top-[244px] right-7 z-20"
        />

        {/* LAYER 1 (BACK): Giant Crayon-Textured "23" Positioned Lower Behind Photo's Upper Body */}
        <div className="relative z-10 mt-[28px]">
          <CrayonAgeNumber />
        </div>

        {/* LAYER 2 (MIDDLE — IN FRONT OF NUMBER): B&W Cutout Photo Without Background + Glitter Party Hat */}
        <div className="absolute top-[46px] left-1/2 -translate-x-1/2 z-20 w-[206px] pt-10 flex flex-col items-center">
          <img
            src="/doodles/hat-glitter.png"
            alt=""
            aria-hidden="true"
            draggable={false}
            className="w-[70px] h-auto absolute -top-2 right-[6px] rotate-[16deg] z-30 pointer-events-none select-none drop-shadow-[0_4px_10px_rgba(13,71,161,0.2)]"
          />
          <img
            src={cover.cutoutPhotoUrl || '/photos/childhood-cutout.png'}
            alt="Little Aica B&W cutout"
            draggable={false}
            className="w-full h-auto object-contain select-none drop-shadow-[0_12px_22px_rgba(13,71,161,0.18)]"
          />
        </div>

        {/* LAYER 3 (FRONT — OVER LOWER CUTOUT): Vintage Sketch Two-Tier Ribbon Cake */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-30 w-[182px] pointer-events-none">
          <img
            src="/doodles/cake.png"
            alt=""
            aria-hidden="true"
            draggable={false}
            className="w-full h-auto object-contain select-none drop-shadow-[0_12px_22px_rgba(13,71,161,0.15)]"
          />
        </div>
      </motion.div>

      {/* Bottom Quote & Open Card CTA Button */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.38 }}
        className="relative z-30 flex flex-col items-center gap-2.5 pt-1"
      >
        {cover.subtitle && (
          <p className="font-story text-[12.5px] leading-[1.38] text-[#0D47A1]/90 max-w-[300px]">
            {cover.subtitle}
          </p>
        )}
        <motion.button
          type="button"
          onClick={onOpen}
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.96 }}
          className="btn-ref-primary min-h-[46px] px-10 py-2.5 text-[15.5px] tracking-[0.02em] inline-flex items-center justify-center cursor-pointer"
        >
          {cover.buttonText}
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
