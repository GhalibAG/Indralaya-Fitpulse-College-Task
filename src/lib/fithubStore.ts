"use client";

import { useCallback, useEffect, useState } from "react";
import {
  EQUIPMENT_LIST,
  MEMBERSHIP_PACKAGES,
  SCHEDULE_BY_DAY,
  ZONES,
  type EquipmentItem,
  type MembershipPackage,
  type ScheduleDay,
  type ScheduleSlot,
  type ZoneItem,
} from "@/data/fithubData";

export interface FitHubSiteData {
  zones: ZoneItem[];
  equipment: EquipmentItem[];
  scheduleByDay: Record<ScheduleDay, ScheduleSlot[]>;
  packages: MembershipPackage[];
  whatsappNumber: string;
  openingHoursNote: string;
}

export const STORAGE_KEY = "sriwijaya_fithub_data_v1";

export const DEFAULT_SITE_DATA: FitHubSiteData = {
  zones: ZONES,
  equipment: EQUIPMENT_LIST,
  scheduleByDay: SCHEDULE_BY_DAY,
  packages: MEMBERSHIP_PACKAGES,
  whatsappNumber: "6281200000000",
  openingHoursNote:
    "Jam buka: Senin – Sabtu, 06:30 – 21:00 WIB. Pendaftaran langsung di meja resepsionis dengan menunjukkan KTM.",
};

function readStoredData(): FitHubSiteData {
  if (typeof window === "undefined") return DEFAULT_SITE_DATA;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SITE_DATA;
    const parsed = JSON.parse(raw) as Partial<FitHubSiteData>;
    return {
      zones: Array.isArray(parsed.zones) ? parsed.zones : DEFAULT_SITE_DATA.zones,
      equipment: Array.isArray(parsed.equipment)
        ? parsed.equipment
        : DEFAULT_SITE_DATA.equipment,
      scheduleByDay:
        parsed.scheduleByDay && typeof parsed.scheduleByDay === "object"
          ? { ...DEFAULT_SITE_DATA.scheduleByDay, ...parsed.scheduleByDay }
          : DEFAULT_SITE_DATA.scheduleByDay,
      packages: Array.isArray(parsed.packages)
        ? parsed.packages
        : DEFAULT_SITE_DATA.packages,
      whatsappNumber:
        typeof parsed.whatsappNumber === "string" && parsed.whatsappNumber.trim()
          ? parsed.whatsappNumber
          : DEFAULT_SITE_DATA.whatsappNumber,
      openingHoursNote:
        typeof parsed.openingHoursNote === "string" &&
        parsed.openingHoursNote.trim()
          ? parsed.openingHoursNote
          : DEFAULT_SITE_DATA.openingHoursNote,
    };
  } catch {
    return DEFAULT_SITE_DATA;
  }
}

export function useFitHubData() {
  const [data, setData] = useState<FitHubSiteData>(DEFAULT_SITE_DATA);

  useEffect(() => {
    const sync = () => setData(readStoredData());
    queueMicrotask(sync);
    window.addEventListener("storage", sync);
    window.addEventListener("fithub-data-updated", sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("fithub-data-updated", sync);
    };
  }, []);

  const saveData = useCallback((next: FitHubSiteData) => {
    setData(next);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event("fithub-data-updated"));
    }
  }, []);

  const resetData = useCallback(() => {
    setData(DEFAULT_SITE_DATA);
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(STORAGE_KEY);
      window.dispatchEvent(new Event("fithub-data-updated"));
    }
  }, []);

  return { data, saveData, resetData };
}
