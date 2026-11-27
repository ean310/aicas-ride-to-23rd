import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Clapperboard, Music, Play } from 'lucide-react';
import { HandDrawnSparkle, ScribbleCircle, WispyBow } from './VideoDoodles';

export default function VideoSessionSection({
  videoConfig,
  videoElementRef,
  onVideoPlay,
  onVideoPauseOrEnd,
  onResumeMusic,
  isMusicPlaying,
}) {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [videoRatio, setVideoRatio] = useState(1440 / 1080); // Default 4:3 matching Aica's 1440x1080 video

  // Detect exiting iOS Safari native fullscreen video (`webkitendfullscreen`) or standard fullscreen
  useEffect(() => {
    const v = videoElementRef.current;
    if (!v) return undefined;

    const handleExitFullscreen = () => {
      if (!v.paused) {
        v.pause();
      }
      setIsVideoPlaying(false);
      onVideoPauseOrEnd(true);
    };

    const handleStdFullscreenChange = () => {
      if (!document.fullscreenElement && !document.webkitFullscreenElement) {
        handleExitFullscreen();
      }
    };

    v.addEventListener('webkitendfullscreen', handleExitFullscreen);
    document.addEventListener('fullscreenchange', handleStdFullscreenChange);
    return () => {
      v.removeEventListener('webkitendfullscreen', handleExitFullscreen);
      document.removeEventListener('fullscreenchange', handleStdFullscreenChange);
    };
  }, [onVideoPauseOrEnd, videoElementRef]);

  const handleLoadedMetadata = (e) => {
    const v = e.currentTarget;
    if (v.videoWidth > 0 && v.videoHeight > 0) {
      setVideoRatio(v.videoWidth / v.videoHeight);
    }
  };

  const handlePlay = () => {
    setIsVideoPlaying(true);
    onVideoPlay();
  };

  const handlePause = () => {
    setIsVideoPlaying(false);
    onVideoPauseOrEnd(false);
  };

  const handleEnded = () => {
    setIsVideoPlaying(false);
    onVideoPauseOrEnd(true);
  };

  const handleTapOverlayPlay = () => {
    const v = videoElementRef.current;
    if (!v) return;
    v.play();
  };

  return (
    <section className="min-h-full w-full flex flex-col justify-center px-4 py-4 text-center relative">
      {/* Heading in FF Providence Sans Bold */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-4 flex flex-col items-center"
      >
        <div className="relative inline-flex items-center justify-center">
          <HandDrawnSparkle
            double
            className="w-8 h-9 absolute -left-9 -top-2"
          />
          <HandDrawnSparkle
            className="w-5 h-5 absolute -right-7 bottom-0"
          />
          <h2 className="font-marker font-bold text-[28px] leading-[1.08] tracking-[0.03em] text-[#1565C0] uppercase">
            {videoConfig.heading}
          </h2>
        </div>
        {videoConfig.subtitle && (
          <p className="font-story text-[13px] leading-[1.4] text-[#0D47A1]/85 max-w-[295px] mt-1.5">
            {videoConfig.subtitle}
          </p>
        )}
      </motion.div>

      {/* Clean Editorial Cinema Frame Adapted Dynamically to the Video's Exact 4:3 Aspect Ratio */}
      <motion.div
        initial={{ opacity: 0, y: 16, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.48 }}
        className="relative w-full max-w-[368px] mx-auto rounded-[18px] bg-[#0D47A1] p-3 pb-3.5 shadow-[0_20px_42px_rgba(13,71,161,0.24)] text-[#EDF5FC]"
      >
        <WispyBow className="w-14 h-16 absolute -top-6 -right-2 rotate-6 z-20" />
        <WispyBow className="w-12 h-14 absolute -bottom-5 -left-2 -rotate-12 z-20" />

        <div className="flex items-center justify-between px-1.5 pb-2.5 text-left">
          <div className="flex items-center gap-2">
            <Clapperboard className="w-4 h-4 text-[#90CAF9] shrink-0" />
            <span className="font-marker font-bold text-[13px] tracking-[0.04em] text-[#EDF5FC] truncate">
              {videoConfig.captionTitle}
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[10px] font-marker font-bold tracking-[0.12em] text-[#90CAF9]">
            <span
              className={`w-2 h-2 rounded-full ${
                isVideoPlaying ? 'bg-[#90CAF9] animate-ping' : 'bg-[#90CAF9]'
              }`}
            />
            {isVideoPlaying ? 'PLAYING' : '4:3 HD'}
          </span>
        </div>

        {/* Video Viewport Sized Exactly to the Video's Native 4:3 (1440x1080) Ratio — Zero Cropping */}
        <div
          style={{ aspectRatio: `${videoRatio}` }}
          className="relative w-full rounded-[11px] overflow-hidden bg-[#09224B] border border-[#90CAF9]/35 shadow-inner"
        >
          <video
            ref={videoElementRef}
            src={videoConfig.videoUrl}
            poster={videoConfig.posterUrl}
            controls
            playsInline
            preload="metadata"
            onLoadedMetadata={handleLoadedMetadata}
            onPlay={handlePlay}
            onPause={handlePause}
            onEnded={handleEnded}
            className="w-full h-full object-contain bg-[#09224B]"
          />

          {!isVideoPlaying && (
            <button
              type="button"
              onClick={handleTapOverlayPlay}
              aria-label="Play video"
              className="absolute inset-0 bg-[#0D47A1]/18 hover:bg-[#0D47A1]/10 transition-colors flex items-center justify-center cursor-pointer group"
            >
              <span className="relative w-18 h-18 flex items-center justify-center">
                <ScribbleCircle className="w-18 h-18 absolute inset-0 brightness-200 opacity-85" />
                <span className="w-13 h-13 rounded-full bg-[#0D47A1]/92 group-hover:scale-105 transition-transform text-[#EDF5FC] border border-[#90CAF9]/75 shadow-[0_10px_28px_rgba(13,71,161,0.45)] flex items-center justify-center">
                  <Play className="w-5.5 h-5.5 fill-current ml-0.5" />
                </span>
              </span>
            </button>
          )}
        </div>

        {!isVideoPlaying && !isMusicPlaying && (
          <button
            type="button"
            onClick={onResumeMusic}
            className="mt-3 min-h-[34px] px-4 py-1 rounded-[10px] bg-[#1565C0] hover:bg-[#90CAF9] hover:text-[#0D47A1] text-[#EDF5FC] font-marker font-bold text-[12px] inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Music className="w-3.5 h-3.5" />
            <span>Putar Musik</span>
          </button>
        )}
      </motion.div>
    </section>
  );
}
