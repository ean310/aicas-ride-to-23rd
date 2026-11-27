import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';

/**
 * Letter-by-letter typewriter reveal matching the reference greeting card headings.
 */
export function TypewriterText({
  text,
  speed = 42,
  delay = 120,
  className = '',
  as: Tag = 'div',
  triggerOnView = true,
}) {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.35 });
  const shouldStart = triggerOnView ? isInView : true;
  const [shownCount, setShownCount] = useState(0);

  useEffect(() => {
    if (!shouldStart) return;
    let intervalId = null;
    const timeoutId = setTimeout(() => {
      setShownCount(0);
      intervalId = setInterval(() => {
        setShownCount((prev) => {
          if (prev >= text.length) {
            clearInterval(intervalId);
            return prev;
          }
          return prev + 1;
        });
      }, speed);
    }, delay);

    return () => {
      clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [shouldStart, text, speed, delay]);

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      <span aria-hidden="true">{text.slice(0, shownCount)}</span>
      <span aria-hidden="true" className="opacity-0 select-none">
        {text.slice(shownCount)}
      </span>
    </Tag>
  );
}

/**
 * Authentic watercolor/crayon wispy coquette bow from the reference site (recolored in blue).
 */
export function WispyBow({ className = 'w-14 h-16' }) {
  return (
    <img
      src="/doodles/bow.png"
      alt=""
      aria-hidden="true"
      draggable={false}
      className={`select-none pointer-events-none object-contain ${className}`}
    />
  );
}

/**
 * Authentic soft pencil/charcoal 4-point sparkle star from the reference site (recolored in blue).
 */
export function HandDrawnSparkle({
  className = 'w-6 h-6',
  double = false,
}) {
  return (
    <img
      src={double ? '/doodles/sparkle-2.png' : '/doodles/sparkle-1.png'}
      alt=""
      aria-hidden="true"
      draggable={false}
      className={`select-none pointer-events-none object-contain ${className}`}
    />
  );
}

/**
 * Authentic multi-stroke scribble circle from the reference site (in deep navy #0D47A1).
 */
export function ScribbleCircle({ className = 'w-24 h-24' }) {
  return (
    <img
      src="/doodles/scribble-circle.svg"
      alt=""
      aria-hidden="true"
      draggable={false}
      className={`select-none pointer-events-none object-contain ${className}`}
    />
  );
}

/**
 * 2D Vector Animated Two-Tier Ribbon Birthday Cake with two distinct animated states:
 * 1) candlesLit = true  (Kondisi Menyala: multi-layered flickering 2D flames, pulsing aura halos, floating sparks, gentle idle breathing)
 * 2) candlesLit = false (Kondisi Padam: bouncy cake reaction, glowing ember wicks dimming out, curling 2D smoke trails & puff clouds)
 */
export function VintageRibbonCake({
  className = 'w-52',
  candlesLit = true,
  showPuff = false,
  onClick,
}) {
  const candlePositions = [
    { id: 'left', x: 118, y: 34, tilt: -3 },
    { id: 'right', x: 182, y: 34, tilt: 3 },
  ];

  return (
    <motion.div
      onClick={onClick}
      role="img"
      aria-label={
        candlesLit
          ? 'Animasi kue ulang tahun 2D dengan lilin menyala'
          : 'Animasi kue ulang tahun 2D dengan lilin padam'
      }
      animate={
        candlesLit
          ? { y: [0, -3, 0], scale: [1, 1.01, 1] }
          : { y: [0, -8, 2, 0], scale: [1, 1.05, 0.98, 1] }
      }
      transition={
        candlesLit
          ? { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }
          : { duration: 0.55, ease: 'easeOut' }
      }
      className={`relative select-none ${className}`}
    >
      <svg
        viewBox="0 0 300 326"
        fill="none"
        className="w-full h-auto overflow-visible drop-shadow-[0_14px_24px_rgba(13,71,161,0.14)]"
      >
        {/* Background Ambient Halo When Candles Are Lit */}
        <AnimatePresence>
          {candlesLit && (
            <motion.ellipse
              key="ambient-halo"
              cx="150"
              cy="42"
              rx="78"
              ry="34"
              fill="#90CAF9"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{
                opacity: [0.22, 0.44, 0.25],
                scale: [0.95, 1.08, 0.95],
              }}
              exit={{ opacity: 0, scale: 0.4 }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}
        </AnimatePresence>

        {/* Two 2D Animated Striped Candles (Menyala vs Padam) */}
        {candlePositions.map((c, idx) => (
          <g
            key={c.id}
            transform={`translate(${c.x}, ${c.y}) rotate(${c.tilt})`}
          >
            {/* KONDISI 1: LILIN MENYALA (2D Flickering Flame + Halo + Floating Sparks) */}
            <AnimatePresence>
              {candlesLit && (
                <motion.g
                  key={`flame-${c.id}`}
                  initial={{ opacity: 0, scale: 0.2, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0, y: -12, x: idx === 0 ? -8 : 8 }}
                  transition={{ duration: 0.25 }}
                >
                  {/* Pulsing Flame Glow Ring */}
                  <motion.circle
                    cx="0"
                    cy="-8"
                    r="18"
                    fill="#FFE082"
                    animate={{
                      scale: [0.88, 1.2, 0.92, 1.15, 0.88],
                      opacity: [0.32, 0.58, 0.35, 0.52, 0.32],
                    }}
                    transition={{
                      duration: 1.1 + idx * 0.2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  />

                  {/* Tiny Floating 2D Fire Spark */}
                  <motion.circle
                    cx={idx === 0 ? -6 : 6}
                    cy="-24"
                    r="2"
                    fill="#FFB300"
                    animate={{
                      y: [4, -12],
                      x: idx === 0 ? [0, -4] : [0, 4],
                      opacity: [0, 0.9, 0],
                      scale: [0.6, 1.1, 0.4],
                    }}
                    transition={{
                      duration: 1.2,
                      repeat: Infinity,
                      ease: 'easeOut',
                      delay: idx * 0.4,
                    }}
                  />

                  {/* Main 2D Dancing Flame Teardrop */}
                  <motion.g
                    style={{ transformOrigin: '0px 6px' }}
                    animate={{
                      scaleY: [1, 1.18, 0.9, 1.14, 1],
                      scaleX: [1, 0.92, 1.08, 0.94, 1],
                      rotate:
                        idx === 0
                          ? [-4, 5, -3, 6, -4]
                          : [4, -5, 3, -6, 4],
                    }}
                    transition={{
                      duration: 0.75 + idx * 0.12,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    {/* Outer Warm Golden-Orange Flame */}
                    <path
                      d="M0 -25 C11 -11, 11 2, 0 7 C-11 2, -11 -11, 0 -25 Z"
                      fill="#FFA726"
                      stroke="#0D47A1"
                      strokeWidth="2.4"
                      strokeLinejoin="round"
                    />
                    {/* Mid Bright Yellow Flame */}
                    <path
                      d="M0 -18 C7 -7, 7 2, 0 5.5 C-7 2, -7 -7, 0 -18 Z"
                      fill="#FFF176"
                    />
                    {/* Inner Hot White Core */}
                    <path
                      d="M0 -10 C3.5 -3, 3.5 2, 0 4.5 C-3.5 2, -3.5 -3, 0 -10 Z"
                      fill="#FFFFFF"
                    />
                  </motion.g>
                </motion.g>
              )}
            </AnimatePresence>

            {/* KONDISI 2: LILIN PADAM (Animated 2D Curling Smoke Trail & Puff Clouds) */}
            <AnimatePresence>
              {!candlesLit && (
                <motion.g
                  key={`smoke-${c.id}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  {/* Continuous Curling 2D Wavy Smoke Wisp */}
                  <motion.path
                    d="M0 4 C-7 -6, 8 -14, -3 -24 C-10 -31, 6 -38, 0 -46"
                    fill="none"
                    stroke="#90CAF9"
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{
                      pathLength: [0, 1, 1],
                      opacity: [0, 0.85, 0],
                      y: [2, -6, -14],
                    }}
                    transition={{
                      duration: 2.2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                      delay: idx * 0.35,
                    }}
                  />

                  {/* Extra Initial Blow-Out Puff Clouds */}
                  {showPuff && (
                    <motion.g
                      initial={{ opacity: 0.95, y: 0, scale: 0.7 }}
                      animate={{ opacity: 0, y: -32, scale: 1.45 }}
                      transition={{ duration: 1.25, ease: 'easeOut' }}
                    >
                      <circle
                        cx={idx === 0 ? -5 : 5}
                        cy="-10"
                        r="6"
                        fill="#E3F2FD"
                        stroke="#90CAF9"
                        strokeWidth="1.8"
                      />
                      <circle
                        cx={idx === 0 ? 4 : -4}
                        cy="-20"
                        r="4.5"
                        fill="#FFFFFF"
                        stroke="#90CAF9"
                        strokeWidth="1.5"
                      />
                    </motion.g>
                  )}
                </motion.g>
              )}
            </AnimatePresence>

            {/* Candle Wick */}
            <line
              x1="0"
              y1="6"
              x2="0"
              y2="14"
              stroke="#0D47A1"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            {/* Fading Ember Dot on Wick When Just Extinguished */}
            {!candlesLit && (
              <motion.circle
                cx="0"
                cy="6"
                r="2"
                fill="#FF7043"
                initial={{ opacity: 1 }}
                animate={{ opacity: [0.9, 0.2, 0.6, 0.15] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            )}

            {/* 2D Striped Candle Cylinder */}
            <rect
              x="-7"
              y="14"
              width="14"
              height="62"
              rx="4.5"
              fill="#FFFFFF"
              stroke="#0D47A1"
              strokeWidth="2.8"
            />
            <path
              d="M-6 28 L6 20 M-6 42 L6 34 M-6 56 L6 48 M-6 70 L6 62"
              stroke="#2196F3"
              strokeWidth="3"
              strokeLinecap="round"
            />
            {/* Base Icing Dollop Under Candle */}
            <ellipse
              cx="0"
              cy="76"
              rx="10"
              ry="4"
              fill="#E3F2FD"
              stroke="#0D47A1"
              strokeWidth="2.2"
            />
          </g>
        ))}

        {/* TOP CAKE TIER */}
        <g>
          {/* Top Tier Cylinder Body */}
          <path
            d="M68 108 L64 166 C64 180, 236 180, 236 166 L232 108 Z"
            fill="#FFFFFF"
            stroke="#0D47A1"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Decorative Soft Blue Sponge Stripes on Top Tier */}
          <path
            d="M66 146 Q150 160 234 146"
            fill="none"
            stroke="#90CAF9"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M65 156 Q150 170 235 156"
            fill="none"
            stroke="#E3F2FD"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Top Tier Melting Scalloped Frosting Cap */}
          <path
            d="M68 108 C68 92, 232 92, 232 108 C234 120, 224 134, 214 120 C204 108, 196 138, 182 122 C170 108, 162 138, 150 124 C138 138, 130 108, 118 122 C104 138, 96 108, 86 120 C76 134, 66 120, 68 108 Z"
            fill="#EDF5FC"
            stroke="#0D47A1"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Top Elliptical Crown Surface */}
          <ellipse
            cx="150"
            cy="106"
            rx="82"
            ry="15"
            fill="#FFFFFF"
            stroke="#0D47A1"
            strokeWidth="3"
          />
          {/* Re-draw Candle Base Dollops on Top Surface for Clean Layering */}
          <ellipse
            cx="116"
            cy="108"
            rx="11"
            ry="4.2"
            fill="#90CAF9"
            stroke="#0D47A1"
            strokeWidth="2.2"
          />
          <ellipse
            cx="184"
            cy="108"
            rx="11"
            ry="4.2"
            fill="#90CAF9"
            stroke="#0D47A1"
            strokeWidth="2.2"
          />
        </g>

        {/* BOTTOM CAKE TIER */}
        <g>
          {/* Bottom Tier Cylinder Body */}
          <path
            d="M44 170 L40 236 C40 256, 260 256, 260 236 L256 170 Z"
            fill="#FFFFFF"
            stroke="#0D47A1"
            strokeWidth="3.4"
            strokeLinejoin="round"
          />
          {/* Decorative Piped Layers on Bottom Tier */}
          <path
            d="M42 212 Q150 228 258 212"
            fill="none"
            stroke="#90CAF9"
            strokeWidth="2.8"
          />
          <path
            d="M41 223 Q150 239 259 223"
            fill="none"
            stroke="#0D47A1"
            strokeWidth="2.4"
          />
          <path
            d="M41 233 Q150 249 259 233"
            fill="none"
            stroke="#0D47A1"
            strokeWidth="2.4"
          />

          {/* Bottom Tier Melting Frosting Drips */}
          <path
            d="M44 170 Q54 158 64 166 L236 166 Q246 158 256 170 C258 184, 246 200, 234 182 C222 168, 212 204, 198 184 C184 168, 174 202, 160 184 C148 168, 136 202, 122 184 C108 168, 96 204, 82 184 C68 168, 58 200, 44 170 Z"
            fill="#EDF5FC"
            stroke="#0D47A1"
            strokeWidth="3"
            strokeLinejoin="round"
          />

          {/* Piped Frosting Pearls Between Tiers */}
          {[72, 92, 112, 132, 168, 188, 208, 228].map((px) => (
            <circle
              key={px}
              cx={px}
              cy="168"
              r="4.5"
              fill="#90CAF9"
              stroke="#0D47A1"
              strokeWidth="2"
            />
          ))}
        </g>

        {/* PEDESTAL CAKE STAND */}
        <g>
          {/* Stand Plate Rim */}
          <path
            d="M26 240 Q150 262 274 240 Q270 256 252 258 Q150 274 48 258 Q30 256 26 240 Z"
            fill="#E3F2FD"
            stroke="#0D47A1"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Stand Pillar & Foot */}
          <path
            d="M124 263 C126 288, 110 306, 90 315 L210 315 C190 306, 174 288, 176 263 Z"
            fill="#FFFFFF"
            stroke="#0D47A1"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <ellipse
            cx="150"
            cy="315"
            rx="60"
            ry="6"
            fill="#E3F2FD"
            stroke="#0D47A1"
            strokeWidth="3"
          />
        </g>

        {/* ANIMATED 2D COQUETTE BLUE RIBBON BOW ON FRONT OF CAKE */}
        <motion.g
          style={{ transformOrigin: '150px 168px' }}
          animate={{ rotate: [-1.5, 1.5, -1.5] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <path
            d="M150 168 C120 144, 88 156, 98 176 C106 190, 132 180, 150 168 Z"
            fill="#2196F3"
            fillOpacity="0.28"
            stroke="#1565C0"
            strokeWidth="3.8"
            strokeLinejoin="round"
          />
          <path
            d="M150 168 C180 144, 212 156, 202 176 C194 190, 168 180, 150 168 Z"
            fill="#2196F3"
            fillOpacity="0.28"
            stroke="#1565C0"
            strokeWidth="3.8"
            strokeLinejoin="round"
          />
          <path
            d="M146 170 C132 200, 124 232, 126 268"
            fill="none"
            stroke="#1565C0"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <path
            d="M154 170 C168 202, 178 236, 174 274"
            fill="none"
            stroke="#1565C0"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <circle
            cx="150"
            cy="168"
            r="5.5"
            fill="#1565C0"
            stroke="#0D47A1"
            strokeWidth="2"
          />
        </motion.g>
      </svg>
    </motion.div>
  );
}

/**
 * Authentic hand-drawn hanging disco ball from the reference site (in deep navy #0D47A1).
 */
export function DiscoBallIllustration({ className = 'w-36' }) {
  return (
    <img
      src="/doodles/disco-ball.png"
      alt=""
      aria-hidden="true"
      draggable={false}
      className={`select-none pointer-events-none object-contain ${className}`}
    />
  );
}
