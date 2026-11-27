import React, { useCallback, useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, Loader2, RotateCcw, Sparkles, Wind, X } from 'lucide-react';
import {
  HandDrawnSparkle,
  ScribbleCircle,
  TypewriterText,
  VintageRibbonCake,
  WispyBow,
} from './VideoDoodles';

export default function BirthdayCakeSection({ cake }) {
  const [candlesLit, setCandlesLit] = useState(true);
  const [showPuff, setShowPuff] = useState(false);

  const [cameraActive, setCameraActive] = useState(false);
  const [cameraLoading, setCameraLoading] = useState(false);
  const [cameraError, setCameraError] = useState('');

  const videoRef = useRef(null);
  const streamRef = useRef(null);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
    setCameraLoading(false);
  }, []);

  useEffect(() => {
    return () => stopCamera();
  }, [stopCamera]);

  useEffect(() => {
    if (cameraActive && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
      videoRef.current.play().catch(() => {});
    }
  }, [cameraActive]);

  const startCamera = async () => {
    setCameraError('');
    setCameraLoading(true);

    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error('Unsupported');
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: 'user',
          width: { ideal: 480 },
          height: { ideal: 480 },
        },
        audio: false,
      });

      streamRef.current = stream;
      setCameraActive(true);
      setCameraLoading(false);
    } catch {
      stopCamera();
      setCameraError('Izin kamera belum aktif.');
    }
  };

  const fireBlueConfetti = useCallback(() => {
    const colors = ['#0D47A1', '#1565C0', '#2196F3', '#90CAF9', '#FFFFFF'];
    confetti({
      particleCount: 95,
      spread: 76,
      origin: { y: 0.58 },
      colors,
    });
    setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 55,
        origin: { x: 0.12, y: 0.65 },
        colors,
      });
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 55,
        origin: { x: 0.88, y: 0.65 },
        colors,
      });
    }, 220);
  }, []);

  const handleBlowCandles = () => {
    if (!candlesLit) return;
    setCandlesLit(false);
    setShowPuff(true);
    fireBlueConfetti();
    setTimeout(() => setShowPuff(false), 1500);
  };

  const handleRelight = () => {
    setCandlesLit(true);
    setShowPuff(false);
  };

  return (
    <section className="min-h-full w-full flex flex-col justify-center px-5 py-3 text-center relative">
      {/* Top Centered Hand-Printed Heading: MAKE A WISH */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative z-10 mb-2"
      >
        <TypewriterText
          text={cake.title || 'MAKE A WISH'}
          speed={52}
          delay={80}
          className="font-marker font-bold text-[33px] leading-[1.08] tracking-[0.04em] text-[#1565C0] uppercase"
        />
        {candlesLit && cake.subtitle && (
          <p className="font-story text-[13px] leading-[1.4] text-[#0D47A1]/85 max-w-[285px] mx-auto mt-1.5">
            {cake.subtitle}
          </p>
        )}
      </motion.div>

      {/* Optional Live Front-Camera Mirror (Only Shown When User Taps "Nyalakan Kamera") */}
      <AnimatePresence>
        {cameraActive && (
          <motion.div
            key="camera-mirror"
            initial={{ opacity: 0, scale: 0.88, height: 0 }}
            animate={{ opacity: 1, scale: 1, height: 'auto' }}
            exit={{ opacity: 0, scale: 0.88, height: 0 }}
            className="relative z-20 mx-auto my-1 overflow-visible"
          >
            <div className="relative w-[132px] h-[132px] mx-auto flex items-center justify-center">
              <div className="w-[116px] h-[116px] rounded-full overflow-hidden bg-[#0D47A1] shadow-[0_12px_26px_rgba(13,71,161,0.22)]">
                <video
                  ref={videoRef}
                  muted
                  playsInline
                  autoPlay
                  className="w-full h-full object-cover scale-x-[-1]"
                />
              </div>
              <ScribbleCircle className="w-[134px] h-[134px] absolute inset-0 z-20" />
              <button
                type="button"
                onClick={stopCamera}
                aria-label="Matikan kamera"
                className="absolute top-0.5 right-0.5 z-30 w-6.5 h-6.5 rounded-full bg-[#0D47A1] hover:bg-[#1565C0] text-[#FFFFFF] border border-[#FFFFFF] flex items-center justify-center shadow cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Centered Two-Tier Vintage Ink-Sketch Ribbon Cake (No Photo Collage) */}
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="relative z-10 mx-auto flex items-center justify-center my-2"
      >
        {/* Delicate Reference Sparkles & Watercolor Bows Framing the Cake */}
        <HandDrawnSparkle
          double
          className="w-9 h-10 absolute -left-8 top-10 z-20"
        />
        <HandDrawnSparkle
          className="w-6 h-6 absolute -right-7 top-16 z-20"
        />
        <WispyBow className="w-13 h-15 absolute -left-9 bottom-10 -rotate-8 z-20" />
        <WispyBow className="w-13 h-15 absolute -right-9 bottom-8 rotate-8 z-20" />

        <div
          className={`relative z-10 transition-all duration-300 ${
            cameraActive ? 'w-[172px]' : 'w-[218px]'
          }`}
        >
          <VintageRibbonCake
            className="w-full cursor-pointer"
            candlesLit={candlesLit}
            showPuff={showPuff}
            onClick={candlesLit ? handleBlowCandles : handleRelight}
          />
        </div>
      </motion.div>

      {/* Clean Reference-Style Controls & Celebration Banner */}
      <div className="relative z-20 mt-2 max-w-[300px] w-full mx-auto">
        <AnimatePresence mode="wait">
          {candlesLit ? (
            <motion.div
              key="lit-controls"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="flex flex-col gap-2"
            >
              <div className="flex items-center justify-center gap-2.5">
                {!cameraActive && (
                  <motion.button
                    type="button"
                    onClick={startCamera}
                    disabled={cameraLoading}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.96 }}
                    className="btn-ref-secondary flex-1 min-h-[44px] px-3.5 py-2 text-[13.5px] flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    {cameraLoading ? (
                      <Loader2 className="w-4 h-4 animate-spin text-[#1565C0]" />
                    ) : (
                      <>
                        <Camera className="w-4 h-4 text-[#1565C0] shrink-0" />
                        <span>{cake.cameraButtonText}</span>
                      </>
                    )}
                  </motion.button>
                )}

                <motion.button
                  type="button"
                  onClick={handleBlowCandles}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.96 }}
                  className="btn-ref-primary flex-1 min-h-[44px] px-5 py-2 text-[14.5px] flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Wind className="w-4 h-4 text-[#90CAF9] shrink-0" />
                  <span>{cake.blowButtonText}</span>
                </motion.button>
              </div>

              {cameraError && (
                <p className="text-[11.5px] font-story text-[#1565C0]">
                  {cameraError}
                </p>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="celebration-banner"
              initial={{ opacity: 0, scale: 0.94, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ type: 'spring', stiffness: 280, damping: 22 }}
              className="rounded-[18px] bg-[#FFFFFF]/88 backdrop-blur-sm border border-[#90CAF9] px-4 py-3 shadow-[0_10px_26px_rgba(13,71,161,0.1)]"
            >
              <h3 className="font-marker font-bold text-[20px] leading-snug text-[#1565C0]">
                {cake.celebrationTitle}
              </h3>

              <p className="font-story text-[13px] text-[#0D47A1] mt-1 leading-[1.42]">
                {cake.celebrationMessage}
              </p>

              <div className="mt-2.5 flex items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={handleRelight}
                  className="btn-ref-secondary min-h-[34px] px-3.5 py-1 text-[12px] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>{cake.relightButtonText}</span>
                </button>
                <button
                  type="button"
                  onClick={fireBlueConfetti}
                  className="btn-ref-primary min-h-[34px] px-3.5 py-1 text-[12px] inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Sparkles className="w-3 h-3 text-[#90CAF9]" />
                  <span>{cake.confettiButtonText}</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
