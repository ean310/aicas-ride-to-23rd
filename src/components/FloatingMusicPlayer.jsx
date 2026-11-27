import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Music2, Pause, Play, RotateCcw, X } from 'lucide-react';

export default function FloatingMusicPlayer({ music, audioState }) {
  const { isPlaying, progress, currentTime, duration, togglePlay, seekRatio, restart } =
    audioState;

  const [expanded, setExpanded] = useState(false);
  const constraintsRef = useRef(null);
  const isDraggingRef = useRef(false);

  const handleSeek = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    seekRatio(ratio);
  };

  const handleBubbleTap = () => {
    if (isDraggingRef.current) return;
    setExpanded((prev) => !prev);
  };

  const handleQuickToggle = (e) => {
    e.stopPropagation();
    if (isDraggingRef.current) return;
    togglePlay();
  };

  return (
    <div
      ref={constraintsRef}
      className="absolute inset-x-3 top-12 bottom-20 pointer-events-none z-40"
    >
      <motion.div
        drag
        dragConstraints={constraintsRef}
        dragElastic={0.08}
        dragMomentum={false}
        onDragStart={() => {
          isDraggingRef.current = true;
        }}
        onDragEnd={() => {
          setTimeout(() => {
            isDraggingRef.current = false;
          }, 140);
        }}
        className="pointer-events-auto absolute bottom-1 right-0.5 flex flex-col items-end touch-none select-none"
      >
        <AnimatePresence>
          {expanded && (
            <motion.div
              key="floating-popover"
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              transition={{ type: 'spring', stiffness: 340, damping: 26 }}
              className="mb-2.5 w-[242px] rounded-[18px] bg-[#0D47A1]/96 backdrop-blur-md border border-[#90CAF9]/60 p-3.5 shadow-[0_18px_40px_rgba(13,71,161,0.34)] text-[#EDF5FC] relative"
            >
              <button
                type="button"
                onClick={() => setExpanded(false)}
                aria-label="Close player"
                className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full bg-[#FFFFFF]/12 hover:bg-[#FFFFFF]/25 flex items-center justify-center text-[#EDF5FC] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>

              <div className="flex items-center gap-2.5 pr-6">
                <div
                  className={`w-10 h-10 rounded-full overflow-hidden border border-[#90CAF9] shrink-0 relative ${
                    isPlaying ? 'animate-spin-slow' : ''
                  }`}
                >
                  <img
                    src={music.coverUrl}
                    alt={music.songTitle}
                    draggable={false}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute inset-0 m-auto w-2 h-2 rounded-full bg-[#0D47A1] border border-[#FFFFFF]" />
                </div>

                <div className="min-w-0 flex-1 text-left">
                  <p className="text-[13px] font-marker font-bold text-[#EDF5FC] truncate leading-tight">
                    {music.songTitle}
                  </p>
                  <p className="text-[11px] font-story text-[#90CAF9] truncate mt-0.5">
                    {music.artist}
                  </p>
                </div>
              </div>

              <div
                onClick={handleSeek}
                onPointerDown={(e) => e.stopPropagation()}
                role="progressbar"
                aria-valuenow={Math.round(progress)}
                aria-valuemin={0}
                aria-valuemax={100}
                className="mt-3 relative h-1.5 w-full bg-[#90CAF9]/30 rounded-full cursor-pointer flex items-center"
              >
                <div
                  className="h-full bg-[#90CAF9] rounded-full relative"
                  style={{ width: `${Math.max(5, progress)}%` }}
                >
                  <span className="absolute -right-1.5 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#FFFFFF] ring-2 ring-[#1565C0] shadow" />
                </div>
              </div>

              <div className="flex items-center justify-between text-[9.5px] font-sans text-[#EDF5FC]/85 mt-1 tabular-nums">
                <span>{currentTime}</span>
                <span>{duration}</span>
              </div>

              <div className="flex items-center justify-center gap-3 mt-1">
                <button
                  type="button"
                  onClick={restart}
                  aria-label="Restart"
                  className="w-8 h-8 rounded-full bg-[#FFFFFF]/12 hover:bg-[#FFFFFF]/22 text-[#EDF5FC] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pause' : 'Play'}
                  className="w-9.5 h-9.5 rounded-full bg-[#1565C0] hover:bg-[#90CAF9] hover:text-[#0D47A1] text-[#EDF5FC] flex items-center justify-center shadow-[0_6px_16px_rgba(21,101,192,0.45)] transition-colors cursor-pointer"
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4 fill-current" />
                  ) : (
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  )}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Levitating Vinyl Disc */}
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="relative flex items-center"
        >
          {isPlaying && (
            <>
              <motion.span
                animate={{ y: [-2, -24], x: [-2, -9], opacity: [0, 1, 0] }}
                transition={{ duration: 2.1, repeat: Infinity, ease: 'easeOut' }}
                className="pointer-events-none absolute -top-2 left-1 text-[#1565C0]"
              >
                <Music2 className="w-3.5 h-3.5" />
              </motion.span>
              <motion.span
                animate={{ y: [0, -26], x: [2, 9], opacity: [0, 1, 0] }}
                transition={{
                  duration: 2.3,
                  repeat: Infinity,
                  ease: 'easeOut',
                  delay: 0.9,
                }}
                className="pointer-events-none absolute -top-3 right-2 text-[#0D47A1]"
              >
                <Music2 className="w-3 h-3" />
              </motion.span>
            </>
          )}

          <div
            onClick={handleBubbleTap}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') handleBubbleTap();
            }}
            aria-label="Music player"
            className="relative w-13.5 h-13.5 rounded-full p-1 bg-gradient-to-tr from-[#0D47A1] via-[#1565C0] to-[#90CAF9] shadow-[0_12px_26px_rgba(13,71,161,0.3)] cursor-grab active:cursor-grabbing"
          >
            <svg
              viewBox="0 0 64 64"
              className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
            >
              <circle
                cx="32"
                cy="32"
                r="29.5"
                fill="none"
                stroke="#FFFFFF"
                strokeOpacity="0.28"
                strokeWidth="3"
              />
              <circle
                cx="32"
                cy="32"
                r="29.5"
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="3"
                strokeDasharray={185.3}
                strokeDashoffset={185.3 - (185.3 * progress) / 100}
                strokeLinecap="round"
              />
            </svg>

            <div
              className={`relative w-full h-full rounded-full overflow-hidden bg-[#0D47A1] border border-[#0D47A1] ${
                isPlaying ? 'animate-spin-slow' : ''
              }`}
            >
              <img
                src={music.coverUrl}
                alt={music.songTitle}
                draggable={false}
                className="w-full h-full object-cover opacity-90"
              />
              <span className="absolute inset-0 m-auto w-2.5 h-2.5 rounded-full bg-[#0D47A1] border-[1.5px] border-[#FFFFFF]" />
            </div>

            <button
              type="button"
              onClick={handleQuickToggle}
              aria-label={isPlaying ? 'Pause' : 'Play'}
              className="absolute -bottom-1 -left-1 w-6 h-6 rounded-full bg-[#0D47A1] hover:bg-[#1565C0] text-[#EDF5FC] border-[1.5px] border-[#FFFFFF] shadow flex items-center justify-center cursor-pointer"
            >
              {isPlaying ? (
                <Pause className="w-2.5 h-2.5 fill-current" />
              ) : (
                <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
              )}
            </button>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
