"use client";

import Link from "next/link";
import { useState } from "react";
import { type EquipmentItem, type MuscleGroup } from "@/data/fithubData";
import { useFitHubData } from "@/lib/fithubStore";

const FILTERS: MuscleGroup[] = ["Semua", "Dada", "Kaki", "Punggung", "Kardio"];

export default function AlatPage() {
  const { data } = useFitHubData();
  const [activeFilter, setActiveFilter] = useState<MuscleGroup>("Semua");
  const [selectedEquipment, setSelectedEquipment] =
    useState<EquipmentItem | null>(null);

  const filteredItems =
    activeFilter === "Semua"
      ? data.equipment
      : data.equipment.filter((item) => item.category === activeFilter);

  return (
    <div className="w-full max-w-[1280px] mx-auto px-6 py-12 flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <span className="w-6 h-[2px] bg-[#d4ff00] shrink-0" />
          <span className="text-[12px] leading-4 font-semibold tracking-[1px] uppercase text-[#8c8c8c]">
            KATALOG PERALATAN
          </span>
        </div>
        <h1 className="text-[36px] sm:text-[44px] leading-[48px] font-bold tracking-[-1px] text-white">
          Kenali alatnya. Latihan lebih aman.
        </h1>
      </div>

      {/* Filter Buttons */}
      <div
        role="group"
        aria-label="Filter kelompok otot"
        className="flex flex-wrap items-center gap-2.5"
      >
        {FILTERS.map((filter) => {
          const isActive = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-[2px] text-[14px] leading-5 font-semibold transition-all duration-200 cursor-pointer active:scale-[0.97] ${
                isActive
                  ? "bg-[#d4ff00] text-[#0a0a0a] shadow-[0_0_16px_rgba(212,255,0,0.2)]"
                  : "bg-[#141414] border border-[#242424] text-[#8c8c8c] hover:text-white hover:border-[#d4ff00]/60 hover:bg-[#191919]"
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {/* Equipment Grid */}
      <section
        aria-label="Daftar alat latihan"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#242424]"
      >
        {filteredItems.map((item) => (
          <article
            key={item.id}
            onClick={() => setSelectedEquipment(item)}
            className="group bg-[#141414] border-r border-b border-[#242424] flex flex-col justify-between cursor-pointer transition-all duration-200 hover:bg-[#191919] hover:border-[#d4ff00]/60"
          >
            <div className="flex flex-col">
              <div className="relative h-[144px] w-full border-b border-[#242424] overflow-hidden bg-[#0f0f0f]">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-1.5 bg-[#111111] text-[#8c8c8c] group-hover:bg-[#161616] transition-colors">
                    <span className="text-[11px] font-semibold tracking-[1px] uppercase text-[#d4ff00]/70">
                      {item.category}
                    </span>
                    <span className="text-[12px] text-[#8c8c8c]/80">
                      Klik untuk panduan teknik
                    </span>
                  </div>
                )}
              </div>

              <div className="p-5 flex flex-col gap-2">
                <span className="text-[12px] leading-4 font-semibold tracking-[1px] text-[#8c8c8c] group-hover:text-[#d4ff00] transition-colors">
                  {item.number}
                </span>
                <h2 className="text-[18px] leading-6 font-semibold text-white group-hover:text-[#d4ff00] transition-colors">
                  {item.name}
                </h2>
                <p className="text-[14px] leading-[22px] text-[#d4ff00]">
                  {item.targetMuscle}
                </p>
                <p className="text-[14px] leading-[22px] text-[#8c8c8c]">
                  {item.description}
                </p>
              </div>
            </div>

            <div className="border-t border-[#242424] px-5 py-3 flex items-center justify-between">
              <span className="text-[12px] leading-4 text-[#8c8c8c]">
                {item.meta}
              </span>
              <span className="text-[12px] leading-4 font-medium text-[#d4ff00] opacity-0 group-hover:opacity-100 transition-opacity">
                Panduan →
              </span>
            </div>
          </article>
        ))}
      </section>

      {/* Bottom Beginner Guide Bar */}
      <section className="bg-[#141414] border border-[#242424] rounded-[4px] px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <img
            src="/assets/icons/guide-badge.svg"
            alt=""
            width={18}
            height={18}
            className="size-[18px] shrink-0"
          />
          <p className="text-[14px] leading-5 font-semibold text-white">
            Panduan Pemula:{" "}
            <span className="text-[#d4ff00]">
              Pemanasan · Teknik · Pendinginan
            </span>
          </p>
        </div>

        <Link
          href="/program"
          className="text-[13px] leading-[18px] font-medium text-[#d4ff00] hover:underline underline-offset-4 transition-all"
        >
          Cek Rekomendasi Program →
        </Link>
      </section>

      {/* Equipment Detail Modal */}
      {selectedEquipment && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-equipment-title"
          className="fixed inset-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedEquipment(null)}
        >
          <div
            className="w-full max-w-[600px] max-h-[90vh] overflow-y-auto bg-[#141414] border border-[#242424] rounded-[4px] p-6 flex flex-col gap-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1">
                <span className="text-[12px] font-semibold tracking-[1px] uppercase text-[#d4ff00]">
                  ALAT {selectedEquipment.number} · {selectedEquipment.category}
                </span>
                <h2
                  id="modal-equipment-title"
                  className="text-[22px] font-bold text-white"
                >
                  {selectedEquipment.name}
                </h2>
                <p className="text-[14px] text-[#d4ff00]">
                  {selectedEquipment.targetMuscle} · {selectedEquipment.meta}
                </p>
              </div>
              <button
                type="button"
                aria-label="Tutup modal"
                onClick={() => setSelectedEquipment(null)}
                className="px-2.5 py-1 rounded-[2px] border border-[#242424] text-[#8c8c8c] hover:text-white hover:border-[#d4ff00] transition-colors cursor-pointer"
              >
                ✕
              </button>
            </div>

            {(selectedEquipment.guideImage || selectedEquipment.image) && (
              <div className="relative aspect-video w-full rounded-[2px] border border-[#242424] overflow-hidden bg-[#0a0a0a]">
                <img
                  src={selectedEquipment.guideImage ?? selectedEquipment.image ?? ""}
                  alt={`Ilustrasi anatomi ${selectedEquipment.name}`}
                  className="w-full h-full object-cover object-center"
                />
                <span className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-[2px] bg-[#0a0a0a]/85 border border-[#242424] text-[11px] font-semibold tracking-[0.8px] uppercase text-[#d4ff00]">
                  Anatomi Otot & Organ Target
                </span>
              </div>
            )}

            <div className="flex flex-col gap-2">
              <h3 className="text-[12px] font-semibold tracking-[1px] uppercase text-[#8c8c8c]">
                LANGKAH PEMAKAIAN AMAN
              </h3>
              <ol className="flex flex-col gap-2">
                {selectedEquipment.steps.map((step, idx) => (
                  <li
                    key={step}
                    className="flex items-start gap-3 text-[14px] leading-[22px] text-white/90"
                  >
                    <span className="text-[12px] font-semibold text-[#d4ff00] pt-0.5 shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="bg-[#1f240a] border border-[#d4ff00]/40 rounded-[2px] p-3.5">
              <p className="text-[13px] leading-5 text-[#d4ff00]">
                <strong>Tips Keamanan:</strong> {selectedEquipment.safetyTip}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
