"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { TOUR_CHAPTERS } from "@/data/fithubData";

const TOTAL_DURATION = 25; // 00:25 (5s per chapter)

function formatTime(sec: number) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function VirtualTourContent() {
  const searchParams = useSearchParams();
  const initialChapterParam = searchParams.get("chapter");
  const initialChapter =
    TOUR_CHAPTERS.find((c) => c.id === initialChapterParam) ?? TOUR_CHAPTERS[0];

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(
    initialChapterParam ? initialChapter.startSec : 0
  );
  const playerContainerRef = useRef<HTMLDivElement | null>(null);

  const activeChapter =
    TOUR_CHAPTERS.find(
      (c) => currentTime >= c.startSec && currentTime < c.endSec
    ) ?? TOUR_CHAPTERS[TOUR_CHAPTERS.length - 1];

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCurrentTime((prev) => {
        const next = Number((prev + 0.1).toFixed(1));
        if (next >= TOTAL_DURATION) {
          setIsPlaying(false);
          return 0;
        }
        return next;
      });
    }, 100);
    return () => clearInterval(interval);
  }, [isPlaying]);

  const handleSelectChapter = (startSec: number) => {
    setCurrentTime(startSec);
    setIsPlaying(true);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    setCurrentTime(Math.round(ratio * TOTAL_DURATION));
  };

  const handleFullscreen = () => {
    if (!playerContainerRef.current) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      playerContainerRef.current.requestFullscreen().catch(() => {});
    }
  };

  const progressPercent = (currentTime / TOTAL_DURATION) * 100;

  return (
    <div className="w-full max-w-[1280px] mx-auto px-6 py-12 pb-24 flex flex-col gap-8">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <span className="w-6 h-[2px] bg-[#d4ff00] shrink-0" />
            <span className="text-[12px] leading-4 font-semibold tracking-[1px] uppercase text-[#8c8c8c]">
              TUR BERBAB
            </span>
          </div>
          <h1 className="text-[36px] sm:text-[44px] leading-[48px] font-bold tracking-[-1px] text-white">
            Virtual Tour
          </h1>
        </div>

        <Link
          href="/denah"
          className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-[2px] bg-[#141414] border border-[#242424] text-white text-[14px] leading-5 font-semibold transition-all duration-200 hover:border-[#d4ff00] hover:text-[#d4ff00] hover:bg-[#191919] self-start sm:self-auto"
        >
          <img
            src="/assets/icons/arrow-left.svg"
            alt=""
            width={16}
            height={16}
            className="size-4 transition-transform duration-200 group-hover:-translate-x-1"
          />
          <span>Kembali ke Denah</span>
        </Link>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Video Player */}
        <section
          aria-label="Pemutar video virtual tour"
          className="lg:col-span-8 flex flex-col gap-4"
        >
          <div
            ref={playerContainerRef}
            className="relative aspect-video w-full bg-[#141414] border border-[#242424] rounded-[4px] overflow-hidden group"
          >
            {TOUR_CHAPTERS.map((chapter) => {
              const isCurrent = chapter.id === activeChapter.id;
              return (
                <img
                  key={chapter.id}
                  src={chapter.image}
                  alt={chapter.title}
                  className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ${
                    isCurrent ? "opacity-100" : "opacity-0 pointer-events-none"
                  } ${
                    isCurrent && isPlaying
                      ? "animate-ken-burns"
                      : "group-hover:scale-[1.02]"
                  }`}
                />
              );
            })}
            <div className="absolute inset-0 bg-[#0a0a0a]/40 flex items-center justify-center">
              <button
                type="button"
                aria-label={isPlaying ? "Jeda video" : "Putar video"}
                onClick={() => setIsPlaying((prev) => !prev)}
                className="size-16 rounded-full bg-[#d4ff00] text-[#0a0a0a] flex items-center justify-center cursor-pointer transition-all duration-200 hover:scale-110 hover:bg-[#e3ff4d] hover:shadow-[0_0_28px_rgba(212,255,0,0.45)] active:scale-95"
              >
                {isPlaying ? (
                  <svg
                    width="26"
                    height="26"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <rect x="6" y="5" width="4" height="14" rx="1" />
                    <rect x="14" y="5" width="4" height="14" rx="1" />
                  </svg>
                ) : (
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="translate-x-0.5"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                )}
              </button>
            </div>

            {isPlaying && (
              <div className="absolute top-3 left-3 px-2.5 py-1 rounded-[2px] bg-[#0a0a0a]/80 border border-[#242424] text-[11px] font-semibold tracking-[0.8px] uppercase text-[#d4ff00] flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-[#d4ff00] animate-pulse" />
                <span>Sedang Diputar · {activeChapter.title}</span>
              </div>
            )}
          </div>

          {/* Custom Control Bar */}
          <div className="bg-[#141414] border border-[#242424] rounded-[4px] px-4 py-3 flex flex-wrap items-center gap-4">
            <div className="flex-1 min-w-[192px] flex items-center gap-3">
              <button
                type="button"
                aria-label={isPlaying ? "Jeda" : "Putar"}
                onClick={() => setIsPlaying((prev) => !prev)}
                className="p-1 text-[#d4ff00] hover:scale-110 transition-transform cursor-pointer"
              >
                {isPlaying ? (
                  <svg
                    width="18"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <rect x="6" y="4" width="4" height="16" />
                    <rect x="14" y="4" width="4" height="16" />
                  </svg>
                ) : (
                  <img
                    src="/assets/icons/player-play.svg"
                    alt=""
                    width={20}
                    height={14}
                    className="h-[14px] w-5"
                  />
                )}
              </button>

              <div
                role="slider"
                aria-label="Progres video"
                aria-valuemin={0}
                aria-valuemax={TOTAL_DURATION}
                aria-valuenow={currentTime}
                tabIndex={0}
                onClick={handleSeek}
                className="flex-1 h-2 bg-[#242424] rounded-full overflow-hidden cursor-pointer group/bar relative"
              >
                <div
                  className="h-full bg-[#d4ff00] rounded-full transition-all duration-150 group-hover/bar:bg-[#e3ff4d]"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              <span className="text-[12px] leading-4 text-[#8c8c8c] tabular-nums shrink-0">
                {formatTime(currentTime)} / {formatTime(TOTAL_DURATION)}
              </span>
            </div>

            <div className="flex items-center gap-4">
              <button
                type="button"
                aria-label={isMuted ? "Aktifkan suara" : "Bisukan suara"}
                onClick={() => setIsMuted((prev) => !prev)}
                className={`p-1 transition-opacity cursor-pointer hover:opacity-100 ${
                  isMuted ? "opacity-40" : "opacity-85"
                }`}
              >
                <img
                  src="/assets/icons/player-volume.svg"
                  alt=""
                  width={18}
                  height={14}
                  className="w-[18px] h-[14px]"
                />
              </button>

              <button
                type="button"
                aria-label="Layar penuh"
                onClick={handleFullscreen}
                className="p-1 opacity-85 hover:opacity-100 hover:scale-110 transition-all cursor-pointer"
              >
                <img
                  src="/assets/icons/player-fullscreen.svg"
                  alt=""
                  width={18}
                  height={14}
                  className="w-[18px] h-[14px]"
                />
              </button>
            </div>
          </div>

          {/* Caption */}
          <div className="bg-[#141414] border border-[#242424] rounded-[4px] p-4">
            <p className="text-[14px] leading-[22px] text-[#8c8c8c]">
              {activeChapter.caption}
            </p>
          </div>
        </section>

        {/* Chapter List */}
        <aside className="lg:col-span-4 flex flex-col gap-3">
          <h2 className="text-[12px] leading-4 font-semibold tracking-[1px] uppercase text-[#8c8c8c]">
            BAB TUR
          </h2>

          <div className="flex flex-col gap-2">
            {TOUR_CHAPTERS.map((chapter) => {
              const isActive = chapter.id === activeChapter.id;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => handleSelectChapter(chapter.startSec)}
                  className={`w-full rounded-[4px] px-4 py-3.5 flex items-center justify-between text-left transition-all duration-200 cursor-pointer active:scale-[0.99] ${
                    isActive
                      ? "bg-[#141414] border border-[#d4ff00] border-l-2"
                      : "bg-[#141414] border border-[#242424] hover:border-[#d4ff00]/60 hover:bg-[#191919]"
                  }`}
                >
                  <span
                    className={`text-[16px] leading-[22px] font-semibold transition-colors ${
                      isActive ? "text-white" : "text-white/90"
                    }`}
                  >
                    {chapter.title}
                  </span>
                  <span
                    className={`text-[12px] leading-4 tabular-nums ${
                      isActive ? "text-[#d4ff00]" : "text-[#8c8c8c]"
                    }`}
                  >
                    {chapter.timeRange}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>
      </div>
    </div>
  );
}

export default function VirtualTourPage() {
  return (
    <Suspense
      fallback={
        <div className="w-full max-w-[1280px] mx-auto px-6 py-12 text-[#8c8c8c] text-sm">
          Memuat Virtual Tour...
        </div>
      }
    >
      <VirtualTourContent />
    </Suspense>
  );
}
