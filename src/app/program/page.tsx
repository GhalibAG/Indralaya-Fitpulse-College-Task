"use client";

import Link from "next/link";
import { useState } from "react";
import { QUIZ_STEPS } from "@/data/fithubData";

function getRecommendation(answers: Record<number, string>) {
  const goal = answers[1] ?? "otot";
  const freq = answers[2] ?? "2-3";
  const level = answers[3] ?? "pemula";

  const titleMap: Record<string, string> = {
    otot: "Program Hipertrofi & Kekuatan Dasar",
    berat: "Program Pembakaran Kalori & Kardio Terukur",
    umum: "Program Kebugaran Harian Mahasiswa",
  };

  const splitMap: Record<string, string> = {
    "2-3": "Full Body 3x / minggu (Senin · Rabu · Jumat)",
    "4": "Upper / Lower Split 4x / minggu",
    "5+": "Push · Pull · Legs + Kardio 5x / minggu",
  };

  const zoneMap: Record<string, string> = {
    otot: "Zona Beban Bebas & Zona Mesin",
    berat: "Zona Kardio & Area Stretching",
    umum: "Zona Mesin, Kardio & Area Stretching",
  };

  const levelNote =
    level === "pemula"
      ? "Mulai dengan sesi orientasi 15 menit dan beban ringan (3 set × 10–12 repetisi)."
      : level === "menengah"
        ? "Gunakan progressive overload bertahap dengan istirahat 60–90 detik antar set."
        : "Kombinasikan latihan compound utama dan interval kardio performa tinggi.";

  return {
    title: titleMap[goal] ?? titleMap.otot,
    schedule: splitMap[freq] ?? splitMap["2-3"],
    zones: zoneMap[goal] ?? zoneMap.otot,
    note: levelNote,
  };
}

export default function ProgramPage() {
  const [stepIndex, setStepIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({
    1: "otot",
  });
  const [showResult, setShowResult] = useState(false);

  const currentStep = QUIZ_STEPS[stepIndex];
  const selectedOption = answers[currentStep.stepNumber] ?? "";
  const progressWidth = `${((stepIndex + 1) / QUIZ_STEPS.length) * 100}%`;

  const handleSelect = (optionId: string) => {
    setAnswers((prev) => ({ ...prev, [currentStep.stepNumber]: optionId }));
  };

  const handleNext = () => {
    if (!selectedOption) return;
    if (stepIndex < QUIZ_STEPS.length - 1) {
      const nextStep = QUIZ_STEPS[stepIndex + 1];
      setStepIndex((prev) => prev + 1);
      if (!answers[nextStep.stepNumber]) {
        setAnswers((prev) => ({
          ...prev,
          [nextStep.stepNumber]: nextStep.options[0].id,
        }));
      }
    } else {
      setShowResult(true);
    }
  };

  const handleReset = () => {
    setStepIndex(0);
    setAnswers({ 1: "otot" });
    setShowResult(false);
  };

  const recommendation = getRecommendation(answers);

  return (
    <div className="w-full max-w-[768px] mx-auto px-6 py-12 pb-32 flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <span className="w-6 h-[2px] bg-[#d4ff00] shrink-0" />
          <span className="text-[12px] leading-4 font-semibold tracking-[1px] uppercase text-[#8c8c8c]">
            SIMULASI PROGRAM
          </span>
        </div>
        <h1 className="text-[36px] sm:text-[44px] leading-[48px] font-bold tracking-[-1px] text-white">
          Rekomendasi Program
        </h1>
      </div>

      {!showResult ? (
        <section
          aria-label="Kuis rekomendasi program"
          className="bg-[#141414] border border-[#242424] rounded-[4px] p-6 sm:p-8 flex flex-col gap-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <span className="text-[12px] leading-4 font-semibold tracking-[1px] uppercase text-[#d4ff00]">
              LANGKAH {currentStep.stepNumber} DARI {QUIZ_STEPS.length}
            </span>
            <div className="w-full sm:max-w-[320px] h-1.5 bg-[#242424] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#d4ff00] rounded-full transition-all duration-300"
                style={{ width: progressWidth }}
              />
            </div>
          </div>

          <h2 className="text-[20px] leading-[26px] font-semibold text-white">
            {currentStep.question}
          </h2>

          <div className="flex flex-col gap-3">
            {currentStep.options.map((opt) => {
              const isSelected = selectedOption === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelect(opt.id)}
                  className={`w-full text-left px-5 py-4 rounded-[2px] border text-[16px] leading-[26px] transition-all duration-200 cursor-pointer active:scale-[0.99] ${
                    isSelected
                      ? "bg-[#1f240a] border-[#d4ff00] text-[#d4ff00]"
                      : "bg-[#0a0a0a] border-[#242424] text-white hover:border-[#d4ff00]/60 hover:bg-[#191919]"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between pt-2">
            {stepIndex > 0 ? (
              <button
                type="button"
                onClick={() => setStepIndex((prev) => prev - 1)}
                className="px-4 py-2.5 rounded-[2px] border border-[#242424] bg-[#0a0a0a] text-[#8c8c8c] text-[14px] font-semibold hover:text-white hover:border-[#d4ff00]/60 transition-colors cursor-pointer"
              >
                Kembali
              </button>
            ) : (
              <span />
            )}

            <button
              type="button"
              onClick={handleNext}
              className="group inline-flex items-center justify-center gap-2 px-6 py-3 rounded-[2px] bg-[#d4ff00] text-[#0a0a0a] text-[14px] leading-5 font-semibold transition-all duration-200 hover:bg-[#e3ff4d] hover:shadow-[0_0_20px_rgba(212,255,0,0.25)] active:scale-[0.98] cursor-pointer"
            >
              <span>
                {stepIndex === QUIZ_STEPS.length - 1 ? "Lihat Hasil" : "Lanjut"}
              </span>
              <img
                src="/assets/icons/arrow-right.svg"
                alt=""
                width={16}
                height={16}
                className="size-4 transition-transform duration-200 group-hover:translate-x-1"
              />
            </button>
          </div>
        </section>
      ) : (
        <section
          aria-label="Hasil rekomendasi program"
          className="bg-[#141414] border border-[#d4ff00] rounded-[4px] p-6 sm:p-8 flex flex-col gap-6"
        >
          <div className="flex items-center justify-between gap-4">
            <span className="text-[12px] leading-4 font-semibold tracking-[1px] uppercase text-[#d4ff00]">
              REKOMENDASI TERPILIH
            </span>
            <button
              type="button"
              onClick={handleReset}
              className="text-[13px] font-medium text-[#8c8c8c] hover:text-[#d4ff00] transition-colors cursor-pointer"
            >
              Ulangi Simulasi
            </button>
          </div>

          <h2 className="text-[24px] leading-[30px] font-bold text-white">
            {recommendation.title}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-[#0a0a0a] border border-[#242424] rounded-[2px] p-4 flex flex-col gap-1">
              <span className="text-[11px] font-semibold tracking-[1px] uppercase text-[#8c8c8c]">
                FREKUENSI DISARANKAN
              </span>
              <span className="text-[15px] font-semibold text-white">
                {recommendation.schedule}
              </span>
            </div>
            <div className="bg-[#0a0a0a] border border-[#242424] rounded-[2px] p-4 flex flex-col gap-1">
              <span className="text-[11px] font-semibold tracking-[1px] uppercase text-[#8c8c8c]">
                ZONA FOKUS
              </span>
              <span className="text-[15px] font-semibold text-[#d4ff00]">
                {recommendation.zones}
              </span>
            </div>
          </div>

          <p className="text-[14px] leading-[22px] text-[#8c8c8c]">
            {recommendation.note}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              href="/alat"
              className="inline-flex items-center justify-center px-5 py-3 rounded-[2px] bg-[#d4ff00] text-[#0a0a0a] text-[14px] font-semibold hover:bg-[#e3ff4d] transition-colors"
            >
              Pelajari Alat Terkait
            </Link>
            <Link
              href="/paket"
              className="inline-flex items-center justify-center px-5 py-3 rounded-[2px] bg-[#0a0a0a] border border-[#242424] text-white text-[14px] font-semibold hover:border-[#d4ff00] hover:text-[#d4ff00] transition-colors"
            >
              Pilih Paket Keanggotaan
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
