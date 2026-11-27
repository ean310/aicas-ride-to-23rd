import React, { useCallback, useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Gift, RotateCcw, Sparkles } from 'lucide-react';
import { HandDrawnSparkle, WispyBow } from './VideoDoodles';

const PALETTE = ['#0D47A1', '#1565C0', '#2196F3', '#90CAF9', '#FFFFFF'];

export default function GiftBoxSection({ gift }) {
  // Stages: 'box' (3 escalating taps) -> 'scratch' (scratch-off foil ticket) -> 'revealed' (VIP voucher + stamp claim)
  const [stage, setStage] = useState('box');
  const [tapCount, setTapCount] = useState(0);
  const [lidFlying, setLidFlying] = useState(false);
  const [claimed, setClaimed] = useState(false);

  const canvasRef = useRef(null);
  const isScratchingRef = useRef(false);
  const lastPointRef = useRef(null);
  const strokeCounterRef = useRef(0);

  const fireMiniBurst = useCallback((count = 28) => {
    confetti({
      particleCount: count,
      spread: 55,
      origin: { y: 0.75 },
      colors: PALETTE,
    });
  }, []);

  const fireGrandFireworks = useCallback(() => {
    confetti({
      particleCount: 90,
      spread: 80,
      origin: { y: 0.68 },
      shapes: ['star', 'circle'],
      colors: PALETTE,
    });
    setTimeout(() => {
      confetti({
        particleCount: 55,
        angle: 60,
        spread: 60,
        origin: { x: 0.1, y: 0.72 },
        shapes: ['star', 'circle'],
        colors: PALETTE,
      });
      confetti({
        particleCount: 55,
        angle: 120,
        spread: 60,
        origin: { x: 0.9, y: 0.72 },
        shapes: ['star', 'circle'],
        colors: PALETTE,
      });
    }, 220);
  }, []);

  // 3-Tap Escalating Unboxing Build-Up
  const handleBoxTap = () => {
    if (lidFlying) return;
    const nextTap = tapCount + 1;
    setTapCount(nextTap);

    if (nextTap < 3) {
      fireMiniBurst(nextTap === 1 ? 22 : 38);
    } else {
      setLidFlying(true);
      fireGrandFireworks();
      setTimeout(() => {
        setStage('scratch');
        setLidFlying(false);
      }, 680);
    }
  };

  // Paint shimmering sky-blue scratch-off foil onto canvas when entering 'scratch' stage
  useEffect(() => {
    if (stage !== 'scratch') return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = rect.width || 300;
    const h = rect.height || 185;

    canvas.width = w * dpr;
    canvas.height = h * dpr;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.scale(dpr, dpr);

    // Metallic Blue Foil Gradient
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, '#0D47A1');
    grad.addColorStop(0.5, '#1565C0');
    grad.addColorStop(1, '#90CAF9');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle Diagonal Shimmer Stripes
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = 12;
    for (let x = -h; x < w + h; x += 28) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + h, h);
      ctx.stroke();
    }

    // Dashed Inner Foil Border
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
    ctx.lineWidth = 1.8;
    ctx.setLineDash([6, 6]);
    ctx.strokeRect(12, 12, w - 24, h - 24);
    ctx.setLineDash([]);

    // Foil Center Prompt Text in FF Providence Sans
    ctx.fillStyle = '#EDF5FC';
    ctx.font = '700 16px "FF Providence Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('✨ GOSOK KARTUNYA YAA SAYANG ✨', w / 2, h / 2 - 4);

    ctx.fillStyle = '#E3F2FD';
    ctx.font = '400 12px "FF Providence Sans", sans-serif';
    ctx.fillText('usap pelan-pelan pake jari km yaa..', w / 2, h / 2 + 20);
  }, [stage]);

  const checkScratchProgress = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height } = canvas;
    const pixels = ctx.getImageData(0, 0, width, height).data;
    let transparentCount = 0;
    let totalSampled = 0;

    for (let i = 3; i < pixels.length; i += 64) {
      totalSampled += 1;
      if (pixels[i] < 128) transparentCount += 1;
    }

    if (totalSampled > 0 && transparentCount / totalSampled > 0.36) {
      isScratchingRef.current = false;
      setStage('revealed');
      fireGrandFireworks();
    }
  }, [fireGrandFireworks]);

  const scratchAt = (clientX, clientY) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineWidth = 38;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    ctx.beginPath();
    if (lastPointRef.current) {
      ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      ctx.lineTo(x, y);
    } else {
      ctx.moveTo(x, y);
      ctx.lineTo(x + 0.5, y + 0.5);
    }
    ctx.stroke();
    lastPointRef.current = { x, y };

    strokeCounterRef.current += 1;
    if (strokeCounterRef.current % 7 === 0) {
      checkScratchProgress();
    }
  };

  const handlePointerDown = (e) => {
    isScratchingRef.current = true;
    lastPointRef.current = null;
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerMove = (e) => {
    if (!isScratchingRef.current) return;
    scratchAt(e.clientX, e.clientY);
  };

  const handlePointerUp = () => {
    isScratchingRef.current = false;
    lastPointRef.current = null;
    checkScratchProgress();
  };

  const handleClaimVoucher = () => {
    setClaimed(true);
    fireGrandFireworks();
  };

  const handleReset = () => {
    setStage('box');
    setTapCount(0);
    setLidFlying(false);
    setClaimed(false);
  };

  const tapPrompts = [gift.tapPrompt0, gift.tapPrompt1, gift.tapPrompt2];

  return (
    <section className="w-full flex flex-col justify-center px-5 py-3 text-center relative overflow-hidden">
      {/* Heading in FF Providence Sans Bold */}
      <div className="relative inline-flex items-center justify-center mb-3 self-center">
        <HandDrawnSparkle
          double
          className="w-8 h-9 absolute -left-9 -top-2"
        />
        <HandDrawnSparkle
          className="w-5 h-5 absolute -right-7 bottom-0"
        />
        <h2 className="font-marker font-bold text-[29px] leading-[1.08] tracking-[0.03em] text-[#1565C0] uppercase">
          {gift.heading}
        </h2>
      </div>

      <div className="max-w-[350px] w-full mx-auto">
        <AnimatePresence mode="wait">
          {stage === 'box' && (
            /* STAGE 1: 3-Tap Escalating Shake & Flying Lid Hand-Sketched Gift Box */
            <motion.div
              key="stage-box"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92 }}
              className="py-1 flex flex-col items-center"
            >
              {/* Playful Reaction Pill */}
              <motion.div
                key={tapCount}
                initial={{ scale: 0.85, y: 5, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                className="mb-2 px-4 py-1.5 rounded-full bg-[#FFFFFF]/92 border border-[#90CAF9] shadow-[0_6px_16px_rgba(13,71,161,0.08)] font-story text-[12.5px] text-[#0D47A1]"
              >
                {tapPrompts[Math.min(tapCount, 2)]}
              </motion.div>

              {/* Interactive Sketch-Line Gift Box */}
              <motion.button
                type="button"
                onClick={handleBoxTap}
                whileTap={{ scale: 0.92 }}
                animate={
                  tapCount === 0
                    ? { rotate: [0, -3, 3, -2, 2, 0], y: [0, -4, 0] }
                    : tapCount === 1
                    ? { rotate: [0, -6, 6, -5, 5, 0], scale: [1, 1.04, 1] }
                    : { rotate: [0, -10, 10, -9, 9, 0], scale: [1, 1.08, 1] }
                }
                transition={{
                  duration: tapCount === 0 ? 2.2 : tapCount === 1 ? 0.9 : 0.45,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="relative w-[196px] h-[196px] cursor-pointer focus:outline-none"
              >
                {tapCount > 0 && (
                  <div
                    aria-hidden="true"
                    className={`absolute inset-4 rounded-full blur-xl transition-opacity ${
                      tapCount >= 2
                        ? 'bg-[#1565C0]/35 opacity-100'
                        : 'bg-[#90CAF9]/45 opacity-80'
                    }`}
                  />
                )}

                <svg
                  viewBox="0 0 220 220"
                  className="relative z-10 w-full h-full overflow-visible drop-shadow-[0_14px_26px_rgba(13,71,161,0.14)]"
                  role="img"
                  aria-label="Kotak kado kejutan Aica"
                >
                  {/* Gift Box Body */}
                  <rect
                    x="44"
                    y="92"
                    width="132"
                    height="102"
                    rx="10"
                    fill="#FFFFFF"
                    stroke="#0D47A1"
                    strokeWidth="2.8"
                  />
                  <rect
                    x="97"
                    y="92"
                    width="26"
                    height="102"
                    fill="#90CAF9"
                    stroke="#0D47A1"
                    strokeWidth="2.4"
                  />
                  {tapCount < 2 && (
                    <rect
                      x="44"
                      y="132"
                      width="132"
                      height="20"
                      fill="#1565C0"
                      stroke="#0D47A1"
                      strokeWidth="2.4"
                    />
                  )}

                  {/* Animated Lid + Coquette Ribbon Bow */}
                  <motion.g
                    animate={
                      lidFlying
                        ? { y: -95, x: 28, rotate: 26, opacity: 0 }
                        : tapCount === 2
                        ? { y: -8, rotate: -4 }
                        : { y: 0, rotate: 0 }
                    }
                    transition={{ duration: 0.55, ease: 'easeOut' }}
                  >
                    <path
                      d="M110 60 C82 28, 48 38, 60 60 C68 72, 94 66, 110 60 Z"
                      fill="#EDF5FC"
                      stroke="#1565C0"
                      strokeWidth="2.8"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M110 60 C138 28, 172 38, 160 60 C152 72, 126 66, 110 60 Z"
                      fill="#EDF5FC"
                      stroke="#1565C0"
                      strokeWidth="2.8"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M106 61 C96 78, 90 92, 88 108"
                      fill="none"
                      stroke="#1565C0"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                    />
                    <path
                      d="M114 61 C124 78, 130 92, 132 108"
                      fill="none"
                      stroke="#1565C0"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                    />
                    <circle
                      cx="110"
                      cy="59"
                      r="6"
                      fill="#1565C0"
                    />
                    <rect
                      x="34"
                      y="64"
                      width="152"
                      height="30"
                      rx="8"
                      fill="#EDF5FC"
                      stroke="#0D47A1"
                      strokeWidth="2.8"
                    />
                    <rect
                      x="96"
                      y="64"
                      width="28"
                      height="30"
                      fill="#1565C0"
                      stroke="#0D47A1"
                      strokeWidth="2.4"
                    />
                  </motion.g>
                </svg>
              </motion.button>

              {/* 3-Step Tap Progress Dots + Reference Primary Button */}
              <div className="flex items-center gap-2 mt-0.5 mb-2.5">
                {[0, 1, 2].map((idx) => (
                  <span
                    key={idx}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx < tapCount
                        ? 'w-7 bg-[#1565C0]'
                        : 'w-2 bg-[#90CAF9]/70'
                    }`}
                  />
                ))}
              </div>

              <motion.button
                type="button"
                onClick={handleBoxTap}
                whileTap={{ scale: 0.95 }}
                className="btn-ref-primary min-h-[44px] px-7 py-2.5 text-[14.5px] inline-flex items-center gap-2 cursor-pointer"
              >
                <Gift className="w-4 h-4 text-[#90CAF9]" />
                <span>
                  {tapCount === 0
                    ? gift.openButtonText
                    : tapCount === 1
                    ? 'Ketuk Lagi (1/3) ✨'
                    : 'Buka Sekarang! (2/3) 🎉'}
                </span>
              </motion.button>
            </motion.div>
          )}

          {stage === 'scratch' && (
            /* STAGE 2: Interactive Metallic Foil Scratch-Card */
            <motion.div
              key="stage-scratch"
              initial={{ opacity: 0, scale: 0.9, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              className="rounded-[20px] bg-[#FFFFFF] border-[1.8px] border-[#1565C0]/70 p-4 shadow-[0_18px_40px_rgba(13,71,161,0.14)]"
            >
              <div className="relative rounded-[14px] overflow-hidden border-[1.8px] border-dashed border-[#1565C0] bg-[#EDF5FC] h-[186px] flex flex-col items-center justify-center px-5 select-none">
                <Sparkles className="w-6 h-6 text-[#1565C0] mb-1.5" />
                <p className="font-marker font-bold text-[19px] text-[#0D47A1]">
                  {gift.voucherTitle}
                </p>
                <p className="font-story text-[13px] text-[#0D47A1]/85 mt-1">
                  {gift.voucherMessage}
                </p>

                <canvas
                  ref={canvasRef}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                  className="touch-none absolute inset-0 w-full h-full cursor-crosshair z-20"
                />
              </div>

              <button
                type="button"
                onClick={() => {
                  setStage('revealed');
                  fireGrandFireworks();
                }}
                className="mt-3 text-[12px] font-marker font-bold text-[#1565C0] hover:text-[#0D47A1] cursor-pointer"
              >
                ga sabar yaa? klik sini buat buka langsung →
              </button>
            </motion.div>
          )}

          {stage === 'revealed' && (
            /* STAGE 3: VIP Gift Voucher + Interactive "CLAIMED BY AICA!" Stamp */
            <motion.div
              key="stage-revealed"
              initial={{ opacity: 0, y: 20, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 280, damping: 22 }}
              className="relative rounded-[20px] bg-[#FFFFFF] border-[1.8px] border-[#1565C0]/75 p-4 shadow-[0_18px_42px_rgba(13,71,161,0.14)] overflow-hidden"
            >
              <WispyBow className="w-13 h-15 mx-auto -mt-2 mb-1" />

              <div className="relative rounded-[14px] bg-[#EDF5FC] border-[1.8px] border-dashed border-[#1565C0] px-5 py-5 overflow-hidden">
                <span
                  aria-hidden="true"
                  className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#FFFFFF] border-r-[1.8px] border-[#1565C0]"
                />
                <span
                  aria-hidden="true"
                  className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#FFFFFF] border-l-[1.8px] border-[#1565C0]"
                />

                <span className="inline-block px-3 py-0.5 rounded-full bg-[#0D47A1] text-[#EDF5FC] font-marker font-bold text-[10px] tracking-[0.14em] uppercase mb-2">
                  BIRTHDAY GIFT VOUCHER • NO. 023
                </span>

                <h3 className="font-marker font-bold text-[21px] text-[#1565C0] leading-snug">
                  {gift.voucherTitle}
                </h3>

                <p className="font-story text-[13.5px] text-[#0D47A1] mt-2 leading-[1.45]">
                  {gift.voucherMessage}
                </p>

                <AnimatePresence>
                  {claimed && (
                    <motion.div
                      initial={{ scale: 2.1, opacity: 0, rotate: -20 }}
                      animate={{ scale: 1, opacity: 1, rotate: -10 }}
                      transition={{ type: 'spring', stiffness: 420, damping: 18 }}
                      className="mt-3.5 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-[10px] border-2 border-[#1565C0] bg-[#FFFFFF]/95 text-[#1565C0] font-marker font-bold text-[13.5px] tracking-wider uppercase shadow-sm"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      <span>{gift.claimedStampText || 'RESMI MILIK AICA! 💙'}</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2">
                {!claimed ? (
                  <motion.button
                    type="button"
                    onClick={handleClaimVoucher}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-ref-primary min-h-[42px] px-5 py-2 text-[13.5px] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 text-[#90CAF9]" />
                    <span>{gift.claimButtonText}</span>
                  </motion.button>
                ) : (
                  <button
                    type="button"
                    onClick={fireGrandFireworks}
                    className="btn-ref-primary min-h-[36px] px-4 py-1.5 text-[12px] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#90CAF9]" />
                    <span>Rayakan Lagi 🎉</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleReset}
                  className="btn-ref-secondary min-h-[36px] px-3.5 py-1.5 text-[12px] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>{gift.closeButtonText}</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
