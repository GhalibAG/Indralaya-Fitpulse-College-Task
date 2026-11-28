"use client";

import Link from "next/link";
import { useState } from "react";
import { useFitHubData } from "@/lib/fithubStore";

export default function DenahPage() {
  const { data } = useFitHubData();
  const zones = data.zones;
  const [selectedId, setSelectedId] = useState<string>(zones[0]?.id ?? "");
  const selectedZone = zones.find((z) => z.id === selectedId) ?? zones[0];

  return (
    <div className="w-full max-w-[1280px] mx-auto px-6 py-12 pb-24 flex flex-col gap-8">
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <span className="w-6 h-[2px] bg-[#d4ff00] shrink-0" />
          <span className="text-[12px] leading-4 font-semibold tracking-[1px] uppercase text-[#8c8c8c]">
            TATA LETAK RUANG
          </span>
        </div>
        <h1 className="text-[36px] sm:text-[44px] leading-[48px] font-bold tracking-[-1px] text-white">
          Denah Interaktif
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Interactive Floorplan */}
        <section
          aria-label="Denah lantai gym"
          className="lg:col-span-8 bg-[#141414] border border-[#242424] rounded-[4px] p-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {zones.map((zone) => {
              const isSelected = zone.id === selectedZone.id;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => setSelectedId(zone.id)}
                  className={`${zone.colSpanClass} ${zone.minHeightClass} group rounded-[4px] p-6 flex flex-col items-center justify-center gap-3 text-center border transition-all duration-200 cursor-pointer active:scale-[0.99] ${
                    isSelected
                      ? "bg-[#111309] border-[#d4ff00] shadow-[0_0_24px_rgba(212,255,0,0.12)]"
                      : "bg-[#0a0a0a] border-[#242424] hover:border-[#d4ff00]/60 hover:bg-[#121212]"
                  }`}
                >
                  <span
                    className={`size-8 rounded-full flex items-center justify-center text-[12px] font-semibold tracking-[1px] transition-transform duration-200 ${
                      isSelected
                        ? "bg-[#d4ff00] text-[#0a0a0a] scale-110"
                        : "bg-[#d4ff00] text-[#0a0a0a] group-hover:scale-110"
                    }`}
                  >
                    {zone.number}
                  </span>
                  <span className="text-[16px] leading-[22px] font-semibold text-white group-hover:text-[#d4ff00] transition-colors">
                    {zone.title}
                  </span>
                  <span className="text-[12px] leading-4 text-[#8c8c8c]">
                    {zone.shortSubtitle}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Aside Detail Zona Terpilih */}
        <aside className="lg:col-span-4 bg-[#141414] border border-[#242424] rounded-[4px] p-5 flex flex-col gap-4">
          <div className="relative h-[176px] w-full rounded-[2px] border border-[#242424] overflow-hidden bg-[#0a0a0a]">
            <img
              src={selectedZone.image}
              alt={selectedZone.title}
              className="w-full h-full object-cover object-center transition-transform duration-500 hover:scale-105"
            />
          </div>

          <div className="flex flex-col gap-1">
            <span className="text-[12px] leading-4 font-semibold tracking-[1px] uppercase text-[#d4ff00]">
              {selectedZone.hotspotLabel}
            </span>
            <h2 className="text-[20px] leading-[26px] font-semibold text-white">
              {selectedZone.title}
            </h2>
          </div>

          <p className="text-[14px] leading-[22px] text-[#8c8c8c]">
            {selectedZone.description}
          </p>

          <ul className="flex flex-col gap-1.5 border-t border-[#242424] pt-3">
            {selectedZone.highlights.map((item) => (
              <li
                key={item}
                className="text-[13px] leading-5 text-white/85 flex items-center gap-2"
              >
                <span className="size-1.5 rounded-full bg-[#d4ff00] shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="pt-1">
            <Link
              href={`/virtual-tour?chapter=${selectedZone.tourChapterId}`}
              className="group w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-[2px] bg-[#d4ff00] text-[#0a0a0a] text-[14px] leading-5 font-semibold transition-all duration-200 hover:bg-[#e3ff4d] hover:shadow-[0_0_20px_rgba(212,255,0,0.25)] active:scale-[0.98]"
            >
              <span>Lihat di Tur</span>
              <img
                src="/assets/icons/arrow-right.svg"
                alt=""
                width={16}
                height={16}
                className="size-4 transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
