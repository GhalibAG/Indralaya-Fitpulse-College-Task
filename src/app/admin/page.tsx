"use client";

import { useEffect, useState } from "react";
import {
  SCHEDULE_DAYS,
  type EquipmentItem,
  type ScheduleDay,
  type ScheduleSlot,
} from "@/data/fithubData";
import {
  DEFAULT_SITE_DATA,
  useFitHubData,
  type FitHubSiteData,
} from "@/lib/fithubStore";

const ADMIN_PASS = "unsri2026";
const AUTH_KEY = "sriwijaya_fithub_admin_auth";

type Tab = "alat" | "jadwal" | "paket" | "denah";

const inputCls =
  "w-full bg-[#0a0a0a] border border-[#242424] rounded-[2px] px-3 py-2 text-[14px] text-white focus:border-[#d4ff00] focus:outline-none";

export default function AdminPage() {
  const { data, saveData, resetData } = useFitHubData();
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");

  const [draft, setDraft] = useState<FitHubSiteData>(DEFAULT_SITE_DATA);
  const [tab, setTab] = useState<Tab>("alat");
  const [selectedDay, setSelectedDay] = useState<ScheduleDay>("Senin");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    queueMicrotask(() => {
      if (
        typeof window !== "undefined" &&
        sessionStorage.getItem(AUTH_KEY) === "1"
      ) {
        setAuthed(true);
      }
    });
  }, []);

  useEffect(() => {
    queueMicrotask(() => setDraft(data));
  }, [data]);

  const flash = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(""), 2500);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.trim() === ADMIN_PASS) {
      sessionStorage.setItem(AUTH_KEY, "1");
      setAuthed(true);
      setAuthError("");
    } else {
      setAuthError("Password salah. Coba: unsri2026");
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(AUTH_KEY);
    setAuthed(false);
    setPassword("");
  };

  const handleSave = () => {
    saveData(draft);
    flash("Perubahan disimpan ke browser!");
  };

  const handleReset = () => {
    resetData();
    setDraft(DEFAULT_SITE_DATA);
    flash("Data dikembalikan ke default.");
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "indralaya-fitpulse-data.json";
    a.click();
    URL.revokeObjectURL(url);
    flash("File JSON berhasil diekspor.");
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as FitHubSiteData;
        saveData({ ...DEFAULT_SITE_DATA, ...parsed });
        flash("Data JSON berhasil diimpor!");
      } catch {
        flash("Format JSON tidak valid.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  if (!authed) {
    return (
      <div className="w-full max-w-[440px] mx-auto px-6 py-24 flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <span className="w-6 h-[2px] bg-[#d4ff00]" />
            <span className="text-[12px] font-semibold tracking-[1px] uppercase text-[#8c8c8c]">
              PANEL PENGELOLA
            </span>
          </div>
          <h1 className="text-[32px] font-bold tracking-[-0.8px] text-white">
            Login Admin
          </h1>
        </div>

        <form
          onSubmit={handleLogin}
          className="bg-[#141414] border border-[#242424] rounded-[4px] p-6 flex flex-col gap-4"
        >
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="admin-pass"
              className="text-[12px] font-semibold uppercase tracking-[1px] text-[#8c8c8c]"
            >
              Password Admin
            </label>
            <input
              id="admin-pass"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan password..."
              className={inputCls}
            />
            <span className="text-[12px] text-[#8c8c8c]">
              Demo password: <code className="text-[#d4ff00]">unsri2026</code>
            </span>
          </div>

          {authError && (
            <p className="text-[13px] text-red-400">{authError}</p>
          )}

          <button
            type="submit"
            className="w-full py-2.5 rounded-[2px] bg-[#d4ff00] text-[#0a0a0a] text-[14px] font-semibold hover:bg-[#e3ff4d] transition-colors cursor-pointer"
          >
            Masuk Panel Admin
          </button>
        </form>
      </div>
    );
  }

  const updateEquipment = (idx: number, patch: Partial<EquipmentItem>) => {
    setDraft((prev) => ({
      ...prev,
      equipment: prev.equipment.map((item, i) =>
        i === idx ? { ...item, ...patch } : item
      ),
    }));
  };

  const addEquipment = () => {
    const nextNum = String(draft.equipment.length + 1).padStart(2, "0");
    const newItem: EquipmentItem = {
      id: `alat-${Date.now()}`,
      number: nextNum,
      name: "Alat Baru",
      category: "Dada",
      targetMuscle: "Otot target",
      description: "Deskripsi singkat penggunaan alat.",
      meta: "Level pemula | 3 set",
      image: "/assets/images/eq-bench-press.png",
      steps: ["Atur posisi tubuh dengan stabil.", "Lakukan gerakan terkontrol."],
      safetyTip: "Gunakan beban sesuai kemampuan.",
    };
    setDraft((prev) => ({ ...prev, equipment: [...prev.equipment, newItem] }));
  };

  const updateSlot = (idx: number, patch: Partial<ScheduleSlot>) => {
    setDraft((prev) => ({
      ...prev,
      scheduleByDay: {
        ...prev.scheduleByDay,
        [selectedDay]: prev.scheduleByDay[selectedDay].map((s, i) =>
          i === idx ? { ...s, ...patch } : s
        ),
      },
    }));
  };

  const addSlot = () => {
    const newSlot: ScheduleSlot = {
      time: "15:00 – 16:30",
      zoneOrActivity: "Seluruh Zona — Sesi Tambahan",
      zoneTag: "Semua Zona",
      status: "Buka",
    };
    setDraft((prev) => ({
      ...prev,
      scheduleByDay: {
        ...prev.scheduleByDay,
        [selectedDay]: [...prev.scheduleByDay[selectedDay], newSlot],
      },
    }));
  };

  return (
    <div className="w-full max-w-[1280px] mx-auto px-6 py-10 pb-24 flex flex-col gap-6">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#242424] pb-6">
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-3">
            <span className="w-6 h-[2px] bg-[#d4ff00]" />
            <span className="text-[12px] font-semibold tracking-[1px] uppercase text-[#8c8c8c]">
              ADMIN PANEL (LOCALSTORAGE)
            </span>
          </div>
          <h1 className="text-[32px] sm:text-[40px] font-bold tracking-[-1px] text-white">
            Kelola Konten Indralaya FitPulse
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleSave}
            className="px-4 py-2 rounded-[2px] bg-[#d4ff00] text-[#0a0a0a] text-[13px] font-semibold hover:bg-[#e3ff4d] transition-colors cursor-pointer"
          >
            Simpan Perubahan
          </button>
          <button
            type="button"
            onClick={handleExport}
            className="px-3.5 py-2 rounded-[2px] bg-[#141414] border border-[#242424] text-white text-[13px] font-medium hover:border-[#d4ff00] transition-colors cursor-pointer"
          >
            Export JSON
          </button>
          <label className="px-3.5 py-2 rounded-[2px] bg-[#141414] border border-[#242424] text-white text-[13px] font-medium hover:border-[#d4ff00] transition-colors cursor-pointer">
            Import JSON
            <input
              type="file"
              accept="application/json"
              onChange={handleImport}
              className="hidden"
            />
          </label>
          <button
            type="button"
            onClick={handleReset}
            className="px-3.5 py-2 rounded-[2px] bg-[#141414] border border-[#242424] text-[#8c8c8c] text-[13px] font-medium hover:text-white hover:border-red-500/60 transition-colors cursor-pointer"
          >
            Reset Default
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="px-3.5 py-2 rounded-[2px] bg-[#141414] border border-[#242424] text-[#8c8c8c] text-[13px] font-medium hover:text-red-400 transition-colors cursor-pointer"
          >
            Keluar
          </button>
        </div>
      </div>

      {notice && (
        <div className="bg-[#1f240a] border border-[#d4ff00] rounded-[2px] px-4 py-2.5 text-[13px] text-[#d4ff00] font-medium">
          {notice}
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        {(
          [
            ["alat", "Alat & Panduan"],
            ["jadwal", "Jadwal"],
            ["paket", "Paket & Kontak"],
            ["denah", "Denah Zona"],
          ] as [Tab, string][]
        ).map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`px-4 py-2 rounded-[2px] text-[14px] font-semibold transition-colors cursor-pointer ${
              tab === id
                ? "bg-[#d4ff00] text-[#0a0a0a]"
                : "bg-[#141414] border border-[#242424] text-[#8c8c8c] hover:text-white hover:border-[#d4ff00]/60"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "alat" && (
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <p className="text-[13px] text-[#8c8c8c]">
              Total {draft.equipment.length} alat terdaftar.
            </p>
            <button
              type="button"
              onClick={addEquipment}
              className="px-3.5 py-1.5 rounded-[2px] bg-[#141414] border border-[#d4ff00] text-[#d4ff00] text-[13px] font-semibold hover:bg-[#1f240a] cursor-pointer"
            >
              + Tambah Alat
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {draft.equipment.map((item, idx) => (
              <div
                key={item.id}
                className="bg-[#141414] border border-[#242424] rounded-[4px] p-4 flex flex-col gap-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[12px] font-semibold text-[#d4ff00]">
                    ALAT {item.number}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setDraft((prev) => ({
                        ...prev,
                        equipment: prev.equipment.filter((_, i) => i !== idx),
                      }))
                    }
                    className="text-[12px] text-[#8c8c8c] hover:text-red-400 cursor-pointer"
                  >
                    Hapus
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    value={item.name}
                    onChange={(e) => updateEquipment(idx, { name: e.target.value })}
                    placeholder="Nama alat"
                    className={inputCls}
                  />
                  <select
                    value={item.category}
                    onChange={(e) =>
                      updateEquipment(idx, {
                        category: e.target.value as EquipmentItem["category"],
                      })
                    }
                    className={inputCls}
                  >
                    <option value="Dada">Dada</option>
                    <option value="Kaki">Kaki</option>
                    <option value="Punggung">Punggung</option>
                    <option value="Kardio">Kardio</option>
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    value={item.targetMuscle}
                    onChange={(e) =>
                      updateEquipment(idx, { targetMuscle: e.target.value })
                    }
                    placeholder="Target otot"
                    className={inputCls}
                  />
                  <input
                    value={item.meta}
                    onChange={(e) => updateEquipment(idx, { meta: e.target.value })}
                    placeholder="Level & set"
                    className={inputCls}
                  />
                </div>
                <input
                  value={item.description}
                  onChange={(e) =>
                    updateEquipment(idx, { description: e.target.value })
                  }
                  placeholder="Deskripsi singkat"
                  className={inputCls}
                />
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "jadwal" && (
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {SCHEDULE_DAYS.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setSelectedDay(d)}
                  className={`px-3 py-1.5 rounded-[2px] text-[13px] font-semibold cursor-pointer ${
                    selectedDay === d
                      ? "bg-[#d4ff00] text-[#0a0a0a]"
                      : "bg-[#141414] border border-[#242424] text-[#8c8c8c] hover:text-white"
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={addSlot}
              className="px-3.5 py-1.5 rounded-[2px] bg-[#141414] border border-[#d4ff00] text-[#d4ff00] text-[13px] font-semibold hover:bg-[#1f240a] cursor-pointer"
            >
              + Tambah Sesi
            </button>
          </div>

          <div className="flex flex-col gap-2.5">
            {draft.scheduleByDay[selectedDay].map((slot, idx) => (
              <div
                key={`${selectedDay}-${idx}`}
                className="bg-[#141414] border border-[#242424] rounded-[4px] p-3 grid grid-cols-1 md:grid-cols-12 gap-2 items-center"
              >
                <input
                  value={slot.time}
                  onChange={(e) => updateSlot(idx, { time: e.target.value })}
                  className={`${inputCls} md:col-span-3`}
                />
                <input
                  value={slot.zoneOrActivity}
                  onChange={(e) =>
                    updateSlot(idx, { zoneOrActivity: e.target.value })
                  }
                  className={`${inputCls} md:col-span-6`}
                />
                <select
                  value={slot.status}
                  onChange={(e) =>
                    updateSlot(idx, {
                      status: e.target.value as ScheduleSlot["status"],
                    })
                  }
                  className={`${inputCls} md:col-span-2`}
                >
                  <option value="Buka">Buka</option>
                  <option value="Tutup">Tutup</option>
                  <option value="Kelas Khusus">Kelas Khusus</option>
                </select>
                <button
                  type="button"
                  onClick={() =>
                    setDraft((prev) => ({
                      ...prev,
                      scheduleByDay: {
                        ...prev.scheduleByDay,
                        [selectedDay]: prev.scheduleByDay[selectedDay].filter(
                          (_, i) => i !== idx
                        ),
                      },
                    }))
                  }
                  className="text-[12px] text-[#8c8c8c] hover:text-red-400 md:col-span-1 text-right cursor-pointer"
                >
                  Hapus
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "paket" && (
        <div className="flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {draft.packages.map((pkg, idx) => (
              <div
                key={pkg.id}
                className="bg-[#141414] border border-[#242424] rounded-[4px] p-4 flex flex-col gap-3"
              >
                <span className="text-[12px] font-semibold text-[#d4ff00]">
                  {pkg.code}
                </span>
                <input
                  value={pkg.name}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      packages: prev.packages.map((p, i) =>
                        i === idx ? { ...p, name: e.target.value } : p
                      ),
                    }))
                  }
                  className={inputCls}
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    value={pkg.price}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        packages: prev.packages.map((p, i) =>
                          i === idx ? { ...p, price: e.target.value } : p
                        ),
                      }))
                    }
                    className={inputCls}
                  />
                  <input
                    value={pkg.period}
                    onChange={(e) =>
                      setDraft((prev) => ({
                        ...prev,
                        packages: prev.packages.map((p, i) =>
                          i === idx ? { ...p, period: e.target.value } : p
                        ),
                      }))
                    }
                    className={inputCls}
                  />
                </div>
                <textarea
                  rows={3}
                  value={pkg.features.join("\n")}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      packages: prev.packages.map((p, i) =>
                        i === idx
                          ? {
                              ...p,
                              features: e.target.value
                                .split("\n")
                                .filter((l) => l.trim() !== ""),
                            }
                          : p
                      ),
                    }))
                  }
                  placeholder="Satu fitur per baris"
                  className={inputCls}
                />
              </div>
            ))}
          </div>

          <div className="bg-[#141414] border border-[#242424] rounded-[4px] p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold uppercase tracking-[1px] text-[#8c8c8c]">
                Nomor WhatsApp (tanpa +)
              </label>
              <input
                value={draft.whatsappNumber}
                onChange={(e) =>
                  setDraft((prev) => ({ ...prev, whatsappNumber: e.target.value }))
                }
                className={inputCls}
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-[12px] font-semibold uppercase tracking-[1px] text-[#8c8c8c]">
                Catatan Jam Buka & Pendaftaran
              </label>
              <input
                value={draft.openingHoursNote}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    openingHoursNote: e.target.value,
                  }))
                }
                className={inputCls}
              />
            </div>
          </div>
        </div>
      )}

      {tab === "denah" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {draft.zones.map((zone, idx) => (
            <div
              key={zone.id}
              className="bg-[#141414] border border-[#242424] rounded-[4px] p-4 flex flex-col gap-3"
            >
              <span className="text-[12px] font-semibold text-[#d4ff00]">
                {zone.hotspotLabel}
              </span>
              <input
                value={zone.title}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    zones: prev.zones.map((z, i) =>
                      i === idx ? { ...z, title: e.target.value } : z
                    ),
                  }))
                }
                className={inputCls}
              />
              <input
                value={zone.shortSubtitle}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    zones: prev.zones.map((z, i) =>
                      i === idx ? { ...z, shortSubtitle: e.target.value } : z
                    ),
                  }))
                }
                className={inputCls}
              />
              <textarea
                rows={2}
                value={zone.description}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    zones: prev.zones.map((z, i) =>
                      i === idx ? { ...z, description: e.target.value } : z
                    ),
                  }))
                }
                className={inputCls}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
