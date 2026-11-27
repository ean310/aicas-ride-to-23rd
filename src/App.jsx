import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Cake,
  ChevronLeft,
  ChevronRight,
  Clapperboard,
  Gift,
  Images,
  Mail,
  RotateCcw,
} from 'lucide-react';
import CoverGate from './components/CoverGate';
import FloatingMusicPlayer from './components/FloatingMusicPlayer';
import ScrapbookBackdrop from './components/ScrapbookBackdrop';
import BirthdayCakeSection from './components/BirthdayCakeSection';
import EnvelopeLetterSection from './components/EnvelopeLetterSection';
import TributePortraitSection from './components/TributePortraitSection';
import PhotoMomentsSection from './components/PhotoMomentsSection';
import VideoSessionSection from './components/VideoSessionSection';
import GiftBoxSection from './components/GiftBoxSection';
import { HandDrawnSparkle, WispyBow } from './components/VideoDoodles';

/**
 * ============================================================================
 * PERSONALIZATION CONFIG — DIGITAL BIRTHDAY CARD FOR AICA (iPHONE XR 414x896)
 * ============================================================================
 */
const CONFIG = {
  recipient: {
    name: 'Aica',
    fullName: 'Aica',
    age: 23,
    ordinalAge: '23RD',
  },

  // 0. Sampul
  cover: {
    line1: 'THIS GIRL',
    line2: 'IS TURNING 23RD',
    ageNumber: '23',
    cutoutPhotoUrl: '/photos/childhood-cutout.png',
    childhoodPhotoUrl: '/photos/childhood-photo.jpg',
    subtitle:
      'liat deh dari bocil lucu ini sekarang udah 23 tahun aja 💙',
    buttonText: 'Buka Kartu ✨',
  },

  // Lagu Latar Penuh ("Hannah Montana" - Rex Orange County, 03:33)
  music: {
    songTitle: 'Hannah Montana',
    artist: 'Rex Orange County',
    youtubeVideoIds: ['1Aa3uBYhMa4', 'xzMAqu2-k6A', 'qiF5_VV119Y', 'xnGpCnNM97Q'],
    audioUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/47/44/22/47442244-3bb4-0420-fac2-3c34bc499fe9/mzaf_11810569203076778840.plus.aac.p.m4a',
    coverUrl: '/photos/childhood-photo.jpg',
  },

  // Halaman 1: Meniup Lilin
  cake: {
    title: 'MAKE A WISH',
    subtitle:
      'sebelum tiup lilinnya, berdoa dulu yaa sayangku.. semoga semua doa baik km dikabulin ✨',
    cameraButtonText: 'Bercermin',
    blowButtonText: 'Tiup Lilin',
    celebrationTitle: 'happy 23rd birthday sayangku! 💙',
    celebrationMessage:
      'yeay lilinnya udah mati.. aamiin paling kenceng buat semua doa dan usaha-usaha km di umur 23 ini yaa sayang ✨',
    relightButtonText: 'Nyalakan Lagi',
    confettiButtonText: 'Konfeti ✨',
  },

  // Halaman 2: Membuka Surat (Swipe-Up Kop Surat)
  letter: {
    heading: 'A Letter For Aica',
    swipeHint: 'Tarik Surat ke Atas',
    letterheadTitle: 'CHAPTER 23 • FOR AICA',
    envelopeTo: 'buat sayangku, Aica 💙',
    greeting: 'hai sayangku,',
    paragraphs: [
      'selamat ulang tahun yang ke-23 yaa sayangku.. semoga di umur yang baru ini kamu diberi kelancaran atas usaha-usaha kamu nanti. semoga tetep sayang terus sama aku, sama kamu keluarga kamu juga yaa.',
      'aku bangga bgt sama kamu bisa sampai ke titik ini, banyak cobaan di tahun sebelumnya tapi kamu bisa laluin itu dengan baik.',
      'maaf ya sayang aku belum bisa nemenin km secara langsung.. goodluck sayangku, i love u so much n miss u so bad.',
    ],
    signOff: 'orang paling bisa diandelin',
    sender: "E'an",
    closeButtonText: 'Lipat Kembali',
  },

  // Halaman 3: Momen Foto-Foto
  moments: {
    titleLine1: "AICA'S",
    titleLine2: 'MOMENTS!',
    polaroids: [
      {
        id: 'm1',
        photoUrl: '/photos/moment-1.jpg',
        caption: 'pose andalan dari kecil 💙',
        detailCaption:
          'dari bocil sampe udah 23 tahun gini pose tunjuk pipi km tetep ga berubah yaa, gemes bgt sayangku 💙',
        tilt: -2.5,
        tapeAngle: -4,
      },
      {
        id: 'm2',
        photoUrl: '/photos/moment-2.jpg',
        caption: 'senyum favorit aku ✨',
        detailCaption:
          'mataharinya kalah cerah sama senyum km sayang.. tetep senyum terus kaya gini yaa ✨',
        tilt: 2.3,
        tapeAngle: 3,
      },
      {
        id: 'm3',
        photoUrl: '/photos/moment-3.jpg',
        caption: 'kebanggaan aku bgt 🦷',
        detailCaption:
          'aku selalu bangga bgt liat usaha dan semangat km selama ini.. lancar terus yaa sayangku 💙',
        tilt: -1.8,
        tapeAngle: 4,
      },
      {
        id: 'm4',
        photoUrl: '/photos/moment-4.jpg',
        caption: 'lagi manyun aja gemes 😆',
        detailCaption:
          'muka ngambek km aja masih lucu bgt gini, gimana aku ga kangen terus cobaa 😆💙',
        tilt: 2.4,
        tapeAngle: -3,
      },
    ],
    quoteText:
      'kangen bgt momen-momen kita kaya gini.. walaupun skrg belum bisa nemenin km langsung di hari ulang tahunmu, doa aku selalu nemenin km terus yaa sayang.',
    quoteNote: "— miss u so bad, E'an 💙",
    stripFooter: 'OUR SNAPS • 23',
    photoboothStrip: [
      {
        photoUrl: '/photos/strip-1.jpg',
        caption: 'muka gemes km pas kita lagi bareng 💙',
      },
      {
        photoUrl: '/photos/strip-2.jpg',
        caption: 'kangen bgt bisa ketawa bareng km gini lagi ✨',
      },
      {
        photoUrl: '/photos/strip-3.jpg',
        caption: 'happy 23rd birthday yaa sayangku! 👋🎂',
      },
    ],
  },

  tribute: {
    message:
      'liat km bisa bertahan dan sampai ke titik ini bikin aku bangga bgt sayang.. semangat terus buat usaha-usaha km nanti yaa, aku bakal selalu ada buat dukung km terus.',
    portraitUrl: '/photos/current-portrait.jpg',
  },

  // Halaman 4: Sesi Menonton Video
  video: {
    heading: 'Memories in Motion',
    subtitle: 'video kecil buat ngobatin kangen.. diputer yaa sayangku 🎬💙',
    captionTitle: "Aica's 23rd Reel • 00:16",
    videoUrl: '/videos/aica-birthday-memory.mp4',
    posterUrl: '/photos/video-poster.jpg',
  },

  // Halaman 5: Kado Kejutan Interaktif
  gift: {
    heading: 'A Gift For You',
    tapPrompt0: 'ada kado kecil buat sayangku nih, ketuk 3x yaa! 🎁',
    tapPrompt1: 'masih rapet pitanya sayang, ketuk sekali lagi! 😆',
    tapPrompt2: 'dikit lagiii sayangku, satu ketukan terakhir! 🤩✨',
    openButtonText: 'Buka Kado (0/3)',
    voucherTitle: 'kadonya nyusul yaa sayangku! 🎁💙',
    voucherMessage:
      'maaf yaa sayang belum bisa ngasih langsung hari ini.. kado aslinya lagi siap-siap nyusul ke tangan km segera. ditunggu yaa sayangku, i love u so much! ✨',
    claimButtonText: "Simpan Janji E'an 🎟️",
    claimedStampText: 'PUNYA SAYANGKU AICA! 💙',
    closeButtonText: 'Ulangi',
  },

  footer: {
    note: "happy 23rd birthday sayangku.. with love, E'an 💙",
  },
};

const PAGES = [
  { id: 'cake', label: 'Harapan', icon: Cake },
  { id: 'letter', label: 'Surat', icon: Mail },
  { id: 'moments', label: 'Kenangan', icon: Images },
  { id: 'video', label: 'Rekaman', icon: Clapperboard },
  { id: 'gift', label: 'Kejutan', icon: Gift },
];

// Smooth 3D Scrapbook Page-Flip + Parallax Spring Transition Variants
const pageTransitionVariants = {
  enter: (dir) => ({
    x: dir > 0 ? '82%' : '-82%',
    y: 14,
    scale: 0.92,
    rotateY: dir > 0 ? 22 : -22,
    rotateZ: dir > 0 ? 2 : -2,
    opacity: 0,
  }),
  center: {
    x: '0%',
    y: 0,
    scale: 1,
    rotateY: 0,
    rotateZ: 0,
    opacity: 1,
    transition: {
      type: 'spring',
      stiffness: 265,
      damping: 26,
      mass: 0.9,
    },
  },
  exit: (dir) => ({
    x: dir > 0 ? '-78%' : '78%',
    y: -10,
    scale: 0.92,
    rotateY: dir > 0 ? -22 : 22,
    rotateZ: dir > 0 ? -2 : 2,
    opacity: 0,
    transition: {
      duration: 0.28,
      ease: [0.32, 0.72, 0, 1],
    },
  }),
};

const formatTime = (sec) => {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [[pageIndex, direction], setPageState] = useState([0, 1]);
  const [sparkleBurstKey, setSparkleBurstKey] = useState(0);

  const pageScrollRef = useRef(null);
  const videoQueue = CONFIG.music.youtubeVideoIds || [];
  const audioRef = useRef(null);
  const birthdayVideoRef = useRef(null);
  const ytContainerRef = useRef(null);
  const ytPlayerRef = useRef(null);
  const ytReadyRef = useRef(false);
  const ytIndexRef = useRef(0);
  const pendingPlayRef = useRef(false);
  const wasMusicPlayingBeforeVideoRef = useRef(false);
  const resumeTimerRef = useRef(null);

  const [useFallbackAudio, setUseFallbackAudio] = useState(
    videoQueue.length === 0
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState('00:00');
  const [duration, setDuration] = useState(
    videoQueue.length > 0 ? '03:33' : '00:30'
  );

  // Initialize Official 200x200 YouTube IFrame Player for Full-Length 03:33 Studio Audio
  useEffect(() => {
    const queue = CONFIG.music.youtubeVideoIds || [];
    if (queue.length === 0 || useFallbackAudio) return undefined;

    let cancelled = false;
    const container = ytContainerRef.current;

    const createPlayer = () => {
      if (cancelled || !container || !window.YT || !window.YT.Player) return;
      container.innerHTML = '';
      const mountNode = document.createElement('div');
      container.appendChild(mountNode);

      ytIndexRef.current = 0;
      const initialVideoId = queue[0];

      ytPlayerRef.current = new window.YT.Player(mountNode, {
        height: '200',
        width: '200',
        videoId: initialVideoId,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          fs: 0,
          playsinline: 1,
          rel: 0,
          origin: window.location.origin,
        },
        events: {
          onReady: (event) => {
            if (cancelled) return;
            ytReadyRef.current = true;
            event.target.unMute();
            event.target.setVolume(100);
            const total = event.target.getDuration();
            if (total > 0) {
              setDuration(formatTime(total));
            }
            if (pendingPlayRef.current) {
              pendingPlayRef.current = false;
              event.target.playVideo();
            }
          },
          onStateChange: (event) => {
            if (cancelled) return;
            const YTState = window.YT.PlayerState;
            if (event.data === YTState.PLAYING) {
              setIsPlaying(true);
              const total = event.target.getDuration();
              if (total > 0) setDuration(formatTime(total));
            } else if (event.data === YTState.PAUSED) {
              setIsPlaying(false);
            } else if (event.data === YTState.ENDED) {
              event.target.seekTo(0, true);
              event.target.playVideo();
            }
          },
          onError: (event) => {
            if (cancelled) return;
            const nextIdx = ytIndexRef.current + 1;
            if (nextIdx < queue.length) {
              ytIndexRef.current = nextIdx;
              if (pendingPlayRef.current || isPlaying) {
                event.target.loadVideoById(queue[nextIdx]);
              } else {
                event.target.cueVideoById(queue[nextIdx]);
              }
            } else {
              ytReadyRef.current = false;
              setUseFallbackAudio(true);
            }
          },
        },
      });
    };

    if (window.YT && window.YT.Player) {
      createPlayer();
    } else {
      const existingScript = document.querySelector(
        'script[src="https://www.youtube.com/iframe_api"]'
      );
      if (!existingScript) {
        const tag = document.createElement('script');
        tag.src = 'https://www.youtube.com/iframe_api';
        tag.onerror = () => {
          if (!cancelled) setUseFallbackAudio(true);
        };
        document.head.appendChild(tag);
      }
      const prevCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof prevCallback === 'function') prevCallback();
        createPlayer();
      };
    }

    return () => {
      cancelled = true;
      ytReadyRef.current = false;
      if (ytPlayerRef.current && typeof ytPlayerRef.current.destroy === 'function') {
        try {
          ytPlayerRef.current.destroy();
        } catch {
          // Ignore teardown errors
        }
      }
      ytPlayerRef.current = null;
      if (container) container.innerHTML = '';
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [useFallbackAudio]);

  // Update progress & timestamps smoothly every 250ms while YouTube plays
  useEffect(() => {
    if (useFallbackAudio || !isPlaying) return undefined;
    const timer = setInterval(() => {
      const player = ytPlayerRef.current;
      if (
        player &&
        ytReadyRef.current &&
        typeof player.getCurrentTime === 'function'
      ) {
        const cur = player.getCurrentTime();
        const total = player.getDuration();
        if (total > 0) {
          setCurrentTime(formatTime(cur));
          setDuration(formatTime(total));
          setProgress((cur / total) * 100);
        }
      }
    }, 250);
    return () => clearInterval(timer);
  }, [useFallbackAudio, isPlaying]);

  // Offline HTML5 <audio> fallback
  useEffect(() => {
    if (!useFallbackAudio) return undefined;
    const audio = audioRef.current;
    if (!audio) return undefined;

    const onTimeUpdate = () => {
      if (audio.duration) {
        setProgress((audio.currentTime / audio.duration) * 100);
        setCurrentTime(formatTime(audio.currentTime));
      }
    };
    const onLoaded = () => {
      if (audio.duration) {
        setDuration(formatTime(audio.duration));
      }
    };

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoaded);

    if (pendingPlayRef.current) {
      pendingPlayRef.current = false;
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }

    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoaded);
    };
  }, [useFallbackAudio]);

  // Stop Hannah Montana whenever the Birthday Video starts playing, remembering prior state
  const pauseBackgroundMusicForVideo = useCallback(() => {
    if (resumeTimerRef.current) {
      clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
    if (isPlaying || pendingPlayRef.current) {
      wasMusicPlayingBeforeVideoRef.current = true;
    }
    pendingPlayRef.current = false;
    if (ytPlayerRef.current && ytReadyRef.current) {
      try {
        ytPlayerRef.current.pauseVideo();
      } catch {
        // Ignore
      }
    }
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setIsPlaying(false);
  }, [isPlaying]);

  const playBackgroundMusic = useCallback(async () => {
    if (birthdayVideoRef.current && !birthdayVideoRef.current.paused) {
      birthdayVideoRef.current.pause();
    }

    if (!useFallbackAudio) {
      const player = ytPlayerRef.current;
      if (player && ytReadyRef.current) {
        player.unMute();
        player.setVolume(100);
        player.playVideo();
        setIsPlaying(true);
      } else {
        pendingPlayRef.current = true;
      }
      return;
    }

    const audio = audioRef.current;
    if (audio) {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  }, [useFallbackAudio]);

  // Automatically resume Hannah Montana when video pauses, ends, or exits fullscreen (ignoring timeline scrubs)
  const handleVideoPauseOrEnd = useCallback(
    (immediate = false) => {
      if (!wasMusicPlayingBeforeVideoRef.current) return;
      if (resumeTimerRef.current) {
        clearTimeout(resumeTimerRef.current);
      }

      if (immediate) {
        wasMusicPlayingBeforeVideoRef.current = false;
        playBackgroundMusic();
        return;
      }

      resumeTimerRef.current = setTimeout(() => {
        const v = birthdayVideoRef.current;
        if (!v || (v.paused && !v.seeking)) {
          if (wasMusicPlayingBeforeVideoRef.current) {
            wasMusicPlayingBeforeVideoRef.current = false;
            playBackgroundMusic();
          }
        }
      }, 220);
    },
    [playBackgroundMusic]
  );

  const togglePlay = useCallback(async () => {
    if (isPlaying) {
      wasMusicPlayingBeforeVideoRef.current = false;
      pendingPlayRef.current = false;
      if (!useFallbackAudio && ytPlayerRef.current && ytReadyRef.current) {
        ytPlayerRef.current.pauseVideo();
      }
      if (audioRef.current) {
        audioRef.current.pause();
      }
      setIsPlaying(false);
    } else {
      await playBackgroundMusic();
    }
  }, [isPlaying, playBackgroundMusic, useFallbackAudio]);

  const seekRatio = useCallback(
    (ratio) => {
      if (!useFallbackAudio) {
        const player = ytPlayerRef.current;
        if (player && ytReadyRef.current) {
          const total = player.getDuration();
          if (total > 0) {
            const nextTime = ratio * total;
            player.seekTo(nextTime, true);
            setCurrentTime(formatTime(nextTime));
            setProgress(ratio * 100);
          }
        }
        return;
      }

      const audio = audioRef.current;
      if (!audio || !audio.duration) return;
      audio.currentTime = ratio * audio.duration;
      setProgress(ratio * 100);
    },
    [useFallbackAudio]
  );

  const restart = useCallback(async () => {
    if (birthdayVideoRef.current && !birthdayVideoRef.current.paused) {
      birthdayVideoRef.current.pause();
    }

    if (!useFallbackAudio) {
      const player = ytPlayerRef.current;
      if (player && ytReadyRef.current) {
        player.seekTo(0, true);
        player.playVideo();
        setCurrentTime('00:00');
        setProgress(0);
        setIsPlaying(true);
      }
      return;
    }

    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = 0;
    setProgress(0);
    await playBackgroundMusic();
  }, [playBackgroundMusic, useFallbackAudio]);

  const goToPage = useCallback(
    (nextIdx) => {
      const wasVideoPlaying =
        birthdayVideoRef.current && !birthdayVideoRef.current.paused;
      if (wasVideoPlaying) {
        birthdayVideoRef.current.pause();
      }
      if (wasMusicPlayingBeforeVideoRef.current || wasVideoPlaying) {
        wasMusicPlayingBeforeVideoRef.current = false;
        playBackgroundMusic();
      }

      setPageState(([prevIdx]) => {
        if (nextIdx === prevIdx) return [prevIdx, 1];
        const dir = nextIdx > prevIdx ? 1 : -1;
        return [nextIdx, dir];
      });
      setSparkleBurstKey((k) => k + 1);
      if (pageScrollRef.current) {
        pageScrollRef.current.scrollTo({ top: 0, behavior: 'instant' });
      }
    },
    [playBackgroundMusic]
  );

  const handleOpenCard = async () => {
    setPageState([0, 1]);
    setIsOpened(true);
    setSparkleBurstKey((k) => k + 1);
    await playBackgroundMusic();
  };

  const handlePrev = () => {
    if (pageIndex === 0) {
      setIsOpened(false);
    } else {
      goToPage(pageIndex - 1);
    }
  };

  const handleNext = () => {
    if (pageIndex < PAGES.length - 1) {
      goToPage(pageIndex + 1);
    } else {
      goToPage(0);
    }
  };

  const ActiveIcon = PAGES[pageIndex].icon;

  return (
    <div className="min-h-[100dvh] w-full flex items-center justify-center sm:py-5 relative">
      {/* Hidden 200x200 YouTube Stream Container */}
      <div
        ref={ytContainerRef}
        aria-hidden="true"
        className="fixed bottom-2 left-1/2 -translate-x-1/2 w-[200px] h-[200px] z-0 opacity-[0.01] pointer-events-none overflow-hidden"
      />
      <audio ref={audioRef} src={CONFIG.music.audioUrl} loop preload="metadata" />

      {/* Exact iPhone XR Viewport Container (414px × 896px) */}
      <main className="w-full max-w-[414px] h-[100dvh] sm:h-[896px] mx-auto relative z-10 overflow-hidden iphone-xr-shadow paper-canvas sm:rounded-[46px] sm:border-[6px] sm:border-[#0D47A1] flex flex-col">
        {/* Subtle Desktop iPhone XR Top Speaker Pill */}
        <div
          aria-hidden="true"
          className="hidden sm:flex items-center justify-center pt-2 pb-0.5 pointer-events-none z-40"
        >
          <span className="w-24 h-1.5 rounded-full bg-[#0D47A1]/18" />
        </div>

        <AnimatePresence mode="wait">
          {!isOpened ? (
            <CoverGate
              key="gate"
              cover={CONFIG.cover}
              onOpen={handleOpenCard}
            />
          ) : (
            <motion.div
              key="story-deck"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.42, ease: 'easeOut' }}
              className="relative flex-1 flex flex-col h-full overflow-hidden"
            >
              {/* Reference Editorial Supporting Backdrop (Scattered Bows & Pencil Sparkles) */}
              <ScrapbookBackdrop variant={pageIndex} />

              {/* Soft Pencil Sparkle Burst on Every Page Turn */}
              <motion.div
                key={`burst-${sparkleBurstKey}`}
                initial={{ opacity: 0.9, scale: 0.72 }}
                animate={{ opacity: 0, scale: 1.35, y: -12 }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                aria-hidden="true"
                className="pointer-events-none absolute top-11 inset-x-0 flex justify-center gap-12 z-30"
              >
                <HandDrawnSparkle className="w-5 h-5" />
                <HandDrawnSparkle double className="w-7 h-7 -mt-2" />
                <HandDrawnSparkle className="w-5 h-5" />
              </motion.div>

              {/* Top Story Segmented Progress Pills */}
              <header className="relative z-30 px-4 pt-[max(10px,env(safe-area-inset-top))] pb-1.5 flex items-center gap-1.5">
                {PAGES.map((p, idx) => {
                  const isActive = idx === pageIndex;
                  const isPassed = idx < pageIndex;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => goToPage(idx)}
                      aria-label={p.label}
                      className="flex-1 py-1.5 cursor-pointer group focus:outline-none"
                    >
                      <span
                        className={`block h-1 w-full rounded-full transition-all duration-300 ${
                          isActive
                            ? 'bg-[#0D47A1] scale-y-125'
                            : isPassed
                            ? 'bg-[#1565C0]/60'
                            : 'bg-[#90CAF9]/55 group-hover:bg-[#90CAF9]'
                        }`}
                      />
                    </button>
                  );
                })}
              </header>

              {/* Free-Floating Draggable Music Vinyl Bubble */}
              <FloatingMusicPlayer
                music={CONFIG.music}
                audioState={{
                  isPlaying,
                  progress,
                  currentTime,
                  duration,
                  togglePlay,
                  seekRatio,
                  restart,
                }}
              />

              {/* 3D Animated Page Viewport */}
              <div
                ref={pageScrollRef}
                style={{ perspective: 1200 }}
                className="relative z-20 flex-1 overflow-y-auto overflow-x-hidden no-scrollbar"
              >
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={pageIndex}
                    custom={direction}
                    variants={pageTransitionVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="min-h-full w-full flex flex-col justify-center"
                  >
                    {pageIndex === 0 && (
                      <BirthdayCakeSection
                        cake={CONFIG.cake}
                        recipient={CONFIG.recipient}
                      />
                    )}

                    {pageIndex === 1 && (
                      <EnvelopeLetterSection letter={CONFIG.letter} />
                    )}

                    {pageIndex === 2 && (
                      <div className="pb-4">
                        <PhotoMomentsSection moments={CONFIG.moments} />
                        <TributePortraitSection
                          tribute={CONFIG.tribute}
                          recipient={CONFIG.recipient}
                        />
                      </div>
                    )}

                    {pageIndex === 3 && (
                      <VideoSessionSection
                        videoConfig={CONFIG.video}
                        videoElementRef={birthdayVideoRef}
                        onVideoPlay={pauseBackgroundMusicForVideo}
                        onVideoPauseOrEnd={handleVideoPauseOrEnd}
                        onResumeMusic={playBackgroundMusic}
                        isMusicPlaying={isPlaying}
                      />
                    )}

                    {pageIndex === 4 && (
                      <div className="flex flex-col justify-center min-h-full">
                        <GiftBoxSection gift={CONFIG.gift} />
                        <footer className="pb-3 px-6 text-center flex flex-col items-center">
                          <WispyBow className="w-11 h-12 -mb-1" />
                          <p className="font-marker font-bold text-[16px] text-[#1565C0]">
                            {CONFIG.footer.note}
                          </p>
                        </footer>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Clean Editorial Bottom Page Navigation Dock Fitted for iPhone XR */}
              <nav className="relative z-30 px-5 pt-1.5 pb-[max(14px,env(safe-area-inset-bottom))]">
                <div className="rounded-[18px] bg-[#FFFFFF]/90 backdrop-blur-md border border-[#90CAF9]/80 p-1.5 shadow-[0_10px_24px_rgba(13,71,161,0.1)] flex items-center justify-between gap-2">
                  <motion.button
                    type="button"
                    onClick={handlePrev}
                    whileTap={{ scale: 0.92 }}
                    aria-label="Halaman sebelumnya"
                    className="w-9.5 h-9.5 rounded-[12px] bg-[#EDF5FC] hover:bg-[#90CAF9]/45 text-[#0D47A1] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </motion.button>

                  {/* Active Page Indicator */}
                  <div className="flex items-center gap-1.5 px-2 min-w-0">
                    <ActiveIcon className="w-4 h-4 text-[#1565C0] shrink-0" />
                    <span className="font-marker font-bold text-[13px] text-[#0D47A1] truncate">
                      {PAGES[pageIndex].label}
                    </span>
                    <span className="font-story text-[11.5px] text-[#1565C0]/80 tabular-nums">
                      {pageIndex + 1}/{PAGES.length}
                    </span>
                  </div>

                  <motion.button
                    type="button"
                    onClick={handleNext}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.94 }}
                    className="btn-ref-primary h-9.5 px-4 text-[12.5px] inline-flex items-center gap-1 cursor-pointer shrink-0"
                  >
                    {pageIndex < PAGES.length - 1 ? (
                      <>
                        <span>Lanjut</span>
                        <ChevronRight className="w-4 h-4" />
                      </>
                    ) : (
                      <>
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Awal</span>
                      </>
                    )}
                  </motion.button>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
