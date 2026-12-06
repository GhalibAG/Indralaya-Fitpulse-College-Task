"use client";

import { useEffect, useRef, useState } from "react";

const DEFAULT_DURATION = 34; // ~33.7s

function formatSeconds(sec: number) {
  const safeSec = Number.isFinite(sec) && sec > 0 ? Math.ceil(sec) : 0;
  const m = Math.floor(safeSec / 60);
  const s = Math.floor(safeSec % 60);
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function AudioNarrationButton() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState(DEFAULT_DURATION);
  const [currentTime, setCurrentTime] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    return () => {
      if (audio) {
        audio.pause();
      }
    };
  }, []);

  const handleToggle = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused || audio.ended) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  };

  const remaining = Math.max(0, duration - currentTime);
  const displayTime =
    isPlaying || currentTime > 0
      ? formatSeconds(remaining)
      : formatSeconds(duration);

  return (
    <div className="flex flex-wrap items-center gap-4 pt-2">
      <audio
        ref={audioRef}
        src="/assets/audio/profil.mp3"
        preload="metadata"
        onLoadedMetadata={() => {
          const audio = audioRef.current;
          if (audio && Number.isFinite(audio.duration) && audio.duration > 0) {
            setDuration(Math.round(audio.duration));
          }
        }}
        onTimeUpdate={() => {
          if (audioRef.current) {
            setCurrentTime(audioRef.current.currentTime);
          }
        }}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => {
          setIsPlaying(false);
          setCurrentTime(0);
          if (audioRef.current) {
            audioRef.current.currentTime = 0;
          }
        }}
      />

      <button
        type="button"
        onClick={handleToggle}
        className={`group inline-flex items-center gap-3 px-[21px] py-[13px] rounded-[2px] border text-[14px] leading-5 font-semibold transition-all duration-200 cursor-pointer active:scale-[0.98] ${
          isPlaying
            ? "bg-[#1f240a] border-[#d4ff00] text-[#d4ff00]"
            : "bg-[#141414] border-[#242424] text-white hover:border-[#d4ff00] hover:bg-[#191919]"
        }`}
      >
        <img
          src="/assets/icons/play-audio.svg"
          alt=""
          width={18}
          height={18}
          className={`size-[18px] transition-transform duration-200 ${
            isPlaying ? "scale-110" : "group-hover:scale-110"
          }`}
        />
        <span>{isPlaying ? "Jeda narasi" : "Putar narasi"}</span>
        <span className="flex items-end gap-[2px] pl-1 h-4" aria-hidden="true">
          <span
            className={`w-[2px] h-[8px] bg-[#d4ff00] ${
              isPlaying ? "animate-waveform" : ""
            }`}
          />
          <span
            className={`w-[2px] h-[16px] bg-[#d4ff00] ${
              isPlaying ? "animate-waveform [animation-delay:0.15s]" : ""
            }`}
          />
          <span
            className={`w-[2px] h-[10px] bg-[#d4ff00] ${
              isPlaying ? "animate-waveform [animation-delay:0.3s]" : ""
            }`}
          />
          <span
            className={`w-[2px] h-[14px] bg-[#d4ff00] ${
              isPlaying ? "animate-waveform [animation-delay:0.45s]" : ""
            }`}
          />
          <span
            className={`w-[2px] h-[6px] bg-[#d4ff00] ${
              isPlaying ? "animate-waveform [animation-delay:0.6s]" : ""
            }`}
          />
        </span>
      </button>

      <span className="text-[12px] leading-4 text-[#8c8c8c] tabular-nums">
        {displayTime}
      </span>
    </div>
  );
}
