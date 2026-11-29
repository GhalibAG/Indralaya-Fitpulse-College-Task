"use client";

import Link from "next/link";
import { useState } from "react";
import { useFitHubData } from "@/lib/fithubStore";

function ZoneSilhouette({
  zoneId,
  isSelected,
}: {
  zoneId: string;
  isSelected: boolean;
}) {
  const colorCls = `pointer-events-none absolute right-3 bottom-2 w-28 h-28 transition-all duration-300 group-hover:scale-105 ${
    isSelected
      ? "text-[#d4ff00] opacity-[0.16]"
      : "text-white opacity-[0.06] group-hover:text-[#d4ff00] group-hover:opacity-[0.14]"
  }`;

  if (zoneId === "beban-bebas") {
    return (
      <svg viewBox="0 0 120 120" fill="none" className={colorCls} aria-hidden="true">
        <circle cx="60" cy="28" r="9" fill="currentColor" />
        <path
          d="M42 46h36l6 22-8 2-4-14v24l8 28h-10l-7-22-7 22H46l8-28V56l-4 14-8-2 6-22Z"
          fill="currentColor"
        />
        <rect x="14" y="42" width="92" height="5" rx="2" fill="currentColor" />
        <rect x="18" y="34" width="6" height="21" rx="1.5" fill="currentColor" />
        <rect x="26" y="37" width="5" height="15" rx="1.5" fill="currentColor" />
        <rect x="96" y="34" width="6" height="21" rx="1.5" fill="currentColor" />
        <rect x="89" y="37" width="5" height="15" rx="1.5" fill="currentColor" />
      </svg>
    );
  }

  if (zoneId === "kardio") {
    return (
      <svg viewBox="0 0 120 120" fill="none" className={colorCls} aria-hidden="true">
        <circle cx="68" cy="24" r="9" fill="currentColor" />
        <path
          d="M54 38c6-3 14-1 18 5l11 11 13-4 3 8-19 6-10-9-5 15 17 14-6 20-9-3 4-14-15-12-10 18-16 8-4-8 14-7 13-25-9-9-11 9-6-7 16-14Z"
          fill="currentColor"
        />
        <rect x="16" y="102" width="88" height="6" rx="3" fill="currentColor" />
      </svg>
    );
  }

  if (zoneId === "stretching") {
    return (
      <svg viewBox="0 0 120 120" fill="none" className={colorCls} aria-hidden="true">
        <circle cx="44" cy="38" r="8.5" fill="currentColor" />
        <path
          d="M36 52c4-4 11-4 16 0l20 18 22-8 4 8-28 11-16-13-10 18h36v9H30l-10-9 16-34Z"
          fill="currentColor"
        />
        <rect x="14" y="99" width="92" height="5" rx="2.5" fill="currentColor" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 120 120" fill="none" className={colorCls} aria-hidden="true">
      <rect x="26" y="14" width="6" height="92" rx="2" fill="currentColor" />
      <rect x="26" y="14" width="54" height="6" rx="2" fill="currentColor" />
      <rect x="18" y="34" width="22" height="56" rx="2" fill="currentColor" opacity="0.55" />
      <line x1="72" y1="20" x2="72" y2="42" stroke="currentColor" strokeWidth="3" />
      <rect x="54" y="40" width="36" height="4" rx="2" fill="currentColor" />
      <circle cx="72" cy="54" r="8" fill="currentColor" />
      <path
        d="M60 66h24l4 18h12v8H78l-2-10H64l-4 18H50l10-34Z"
        fill="currentColor"
      />
      <rect x="52" y="94" width="44" height="6" rx="2" fill="currentColor" />
    </svg>
  );
}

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
                  className={`${zone.colSpanClass} ${zone.minHeightClass} relative overflow-hidden group rounded-[4px] p-6 flex flex-col items-center justify-center gap-3 text-center border transition-all duration-200 cursor-pointer active:scale-[0.99] ${
                    isSelected
                      ? "bg-[#111309] border-[#d4ff00] shadow-[0_0_24px_rgba(212,255,0,0.12)]"
                      : "bg-[#0a0a0a] border-[#242424] hover:border-[#d4ff00]/60 hover:bg-[#121212]"
                  }`}
                >
                  <ZoneSilhouette zoneId={zone.id} isSelected={isSelected} />
                  <span
                    className={`relative z-10 size-8 rounded-full flex items-center justify-center text-[12px] font-semibold tracking-[1px] transition-transform duration-200 ${
                      isSelected
                        ? "bg-[#d4ff00] text-[#0a0a0a] scale-110"
                        : "bg-[#d4ff00] text-[#0a0a0a] group-hover:scale-110"
                    }`}
                  >
                    {zone.number}
                  </span>
                  <span className="relative z-10 text-[16px] leading-[22px] font-semibold text-white group-hover:text-[#d4ff00] transition-colors">
                    {zone.title}
                  </span>
                  <span className="relative z-10 text-[12px] leading-4 text-[#8c8c8c]">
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
