"use client";

import { useState } from "react";
import { SCHEDULE_DAYS, type ScheduleDay } from "@/data/fithubData";
import { useFitHubData } from "@/lib/fithubStore";

const ZONE_OPTIONS = [
  "Semua Zona",
  "Zona Beban Bebas",
  "Zona Kardio",
  "Area Stretching",
  "Zona Mesin",
] as const;

export default function JadwalPage() {
  const { data } = useFitHubData();
  const [selectedDay, setSelectedDay] = useState<ScheduleDay>("Senin");
  const [selectedZone, setSelectedZone] = useState<string>("Semua Zona");

  const daySlots = data.scheduleByDay[selectedDay];
  const visibleSlots =
    selectedZone === "Semua Zona"
      ? daySlots
      : daySlots.filter(
          (slot) =>
            slot.zoneTag === "Semua Zona" || slot.zoneTag === selectedZone
        );

  return (
    <div className="w-full max-w-[1280px] mx-auto px-6 py-12 pb-32 flex flex-col gap-8">
      {/* Header */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <span className="w-6 h-[2px] bg-[#d4ff00] shrink-0" />
          <span className="text-[12px] leading-4 font-semibold tracking-[1px] uppercase text-[#8c8c8c]">
            JAM OPERASIONAL
          </span>
        </div>
        <h1 className="text-[36px] sm:text-[44px] leading-[48px] font-bold tracking-[-1px] text-white">
          Jadwal Fasilitas
        </h1>
      </div>

      {/* Day Tabs & Zone Dropdown */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Pilih hari"
          className="flex flex-wrap items-center gap-2"
        >
          {SCHEDULE_DAYS.map((day) => {
            const isActive = selectedDay === day;
            return (
              <button
                key={day}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedDay(day)}
                className={`px-4 py-2 rounded-[2px] text-[14px] leading-5 font-semibold transition-all duration-200 cursor-pointer active:scale-[0.97] ${
                  isActive
                    ? "bg-[#d4ff00] text-[#0a0a0a] shadow-[0_0_16px_rgba(212,255,0,0.2)]"
                    : "bg-[#141414] border border-[#242424] text-[#8c8c8c] hover:text-white hover:border-[#d4ff00]/60 hover:bg-[#191919]"
                }`}
              >
                {day}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3 self-start md:self-auto">
          <label
            htmlFor="zone-filter"
            className="text-[12px] leading-4 font-semibold tracking-[1px] uppercase text-[#8c8c8c]"
          >
            ZONA
          </label>
          <div className="relative">
            <select
              id="zone-filter"
              value={selectedZone}
              onChange={(e) => setSelectedZone(e.target.value)}
              className="appearance-none bg-[#141414] border border-[#242424] rounded-[2px] pl-3.5 pr-10 py-2 text-[14px] leading-[22px] text-white hover:border-[#d4ff00]/60 focus:border-[#d4ff00] focus:outline-none transition-colors cursor-pointer"
            >
              {ZONE_OPTIONS.map((zone) => (
                <option key={zone} value={zone} className="bg-[#141414]">
                  {zone}
                </option>
              ))}
            </select>
            <img
              src="/assets/icons/chevron-down.svg"
              alt=""
              width={21}
              height={21}
              className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 size-5"
            />
          </div>
        </div>
      </div>

      {/* Dark Schedule Table */}
      <div className="border border-[#242424] rounded-[4px] overflow-x-auto bg-[#0a0a0a]">
        <table className="w-full text-left border-collapse min-w-[640px]">
          <thead>
            <tr className="bg-[#141414] border-b border-[#242424]">
              <th className="px-5 py-3.5 text-[12px] leading-4 font-semibold tracking-[1px] uppercase text-[#8c8c8c] w-[28%]">
                JAM
              </th>
              <th className="px-5 py-3.5 text-[12px] leading-4 font-semibold tracking-[1px] uppercase text-[#8c8c8c] w-[48%]">
                ZONA / KEGIATAN
              </th>
              <th className="px-5 py-3.5 text-[12px] leading-4 font-semibold tracking-[1px] uppercase text-[#8c8c8c] w-[24%]">
                STATUS
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#242424]">
            {visibleSlots.map((slot, idx) => {
              const isClosed = slot.status === "Tutup";
              const isHighlighted = Boolean(slot.isToday);

              return (
                <tr
                  key={`${slot.time}-${idx}`}
                  className={`transition-colors duration-150 ${
                    isHighlighted
                      ? "bg-[rgba(31,36,10,0.5)] border-l-2 border-l-[#d4ff00] hover:bg-[rgba(31,36,10,0.75)]"
                      : idx % 2 === 1
                        ? "bg-[#141414] hover:bg-[#191919]"
                        : "bg-[#0a0a0a] hover:bg-[#141414]"
                  }`}
                >
                  <td className="px-5 py-[17px] text-[14px] leading-[22px] whitespace-nowrap">
                    <span
                      className={isClosed ? "text-[#8c8c8c]" : "text-white"}
                    >
                      {slot.time}
                    </span>
                    {isHighlighted && (
                      <span className="ml-2 text-[12px] leading-4 text-[#d4ff00]">
                        (Hari ini)
                      </span>
                    )}
                  </td>
                  <td
                    className={`px-5 py-[17px] text-[14px] leading-[22px] ${
                      isClosed ? "text-[#8c8c8c]" : "text-white"
                    }`}
                  >
                    {slot.zoneOrActivity}
                  </td>
                  <td className="px-5 py-4">
                    {slot.status === "Buka" && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#d4ff00] text-[#0a0a0a] text-[12px] leading-4 font-semibold tracking-[1px]">
                        Buka
                      </span>
                    )}
                    {slot.status === "Tutup" && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#242424] text-[#8c8c8c] text-[12px] leading-4 font-semibold tracking-[1px]">
                        Tutup
                      </span>
                    )}
                    {slot.status === "Kelas Khusus" && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full border border-[#d4ff00] text-[#d4ff00] text-[12px] leading-4 font-semibold tracking-[1px]">
                        Kelas Khusus
                      </span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
