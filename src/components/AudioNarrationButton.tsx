"use client";

import { useEffect, useRef, useState } from "react";

const TOTAL_SECONDS = 35;

export default function AudioNarrationButton() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!isPlaying) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setElapsed((prev) => {
        if (prev + 1 >= TOTAL_SECONDS) {
          setIsPlaying(false);
          return 0;
        }
        return prev + 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying]);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleToggle = () => {
    if (isPlaying) {
      setIsPlaying(false);
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      return;
    }

    setIsPlaying(true);
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(
        "Selamat datang di Indralaya FitPulse, pusat kebugaran resmi Universitas Sriwijaya di Indralaya. Kami menghadirkan ruang latihan kekuatan, kardio, dan mobilitas yang aman, terstandar, serta ramah bagi mahasiswa baru maupun atlet kampus."
      );
      utterance.lang = "id-ID";
      utterance.rate = 0.98;
      utterance.onend = () => {
        setIsPlaying(false);
        setElapsed(0);
      };
      window.speechSynthesis.speak(utterance);
    }
  };

  const remaining = Math.max(0, TOTAL_SECONDS - elapsed);
  const formattedTime = `00:${String(isPlaying ? remaining : TOTAL_SECONDS).padStart(2, "0")}`;

  return (
    <div className="flex flex-wrap items-center gap-4 pt-2">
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
        {formattedTime}
      </span>
    </div>
  );
}
