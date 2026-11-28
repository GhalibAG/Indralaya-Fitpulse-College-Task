"use client";

import { useState } from "react";
import { MEMBERSHIP_PACKAGES } from "@/data/fithubData";

export default function PaketPage() {
  const [selectedPkgId, setSelectedPkgId] = useState<string>("paket-b");
  const activePkg =
    MEMBERSHIP_PACKAGES.find((p) => p.id === selectedPkgId) ??
    MEMBERSHIP_PACKAGES[1];

  const whatsappHref = `https://wa.me/6281200000000?text=${encodeURIComponent(
    activePkg.waMessage
  )}`;

  return (
    <div className="w-full max-w-[1280px] mx-auto px-6 py-12 pb-24 flex flex-col gap-12">
      {/* Header */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center gap-3">
          <span className="w-6 h-[2px] bg-[#d4ff00] shrink-0" />
          <span className="text-[12px] leading-4 font-semibold tracking-[1px] uppercase text-[#8c8c8c]">
            KEANGGOTAAN & LOKASI
          </span>
        </div>
        <h1 className="text-[36px] sm:text-[44px] leading-[48px] font-bold tracking-[-1px] text-white">
          Paket & Kontak
        </h1>
      </div>

      {/* Membership Cards */}
      <section
        aria-label="Pilihan paket keanggotaan"
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {MEMBERSHIP_PACKAGES.map((pkg) => {
          const isSelected = pkg.id === selectedPkgId;
          const isHighlighted = pkg.recommended || isSelected;

          return (
            <article
              key={pkg.id}
              onClick={() => setSelectedPkgId(pkg.id)}
              className={`group bg-[#141414] rounded-[4px] p-7 flex flex-col gap-3 cursor-pointer transition-all duration-200 hover:-translate-y-1 ${
                isHighlighted
                  ? "border border-[#d4ff00] shadow-[0_0_24px_rgba(212,255,0,0.08)]"
                  : "border border-[#242424] hover:border-[#d4ff00]/60 hover:bg-[#191919]"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-[12px] leading-4 font-semibold tracking-[1px] uppercase ${
                    isHighlighted ? "text-[#d4ff00]" : "text-[#8c8c8c]"
                  }`}
                >
                  {pkg.code}
                </span>
                {pkg.recommended && (
                  <span className="px-2.5 py-0.5 rounded-[2px] bg-[#d4ff00] text-[#0a0a0a] text-[12px] leading-4 font-semibold tracking-[1px]">
                    Rekomendasi
                  </span>
                )}
              </div>

              <h2 className="text-[20px] leading-[26px] font-semibold text-white">
                {pkg.name}
              </h2>

              <div className="flex items-baseline gap-1.5 tracking-[-0.5px]">
                <span
                  className={`text-[28px] leading-[34px] font-bold ${
                    pkg.recommended ? "text-[#d4ff00]" : "text-white"
                  }`}
                >
                  {pkg.price}
                </span>
                <span className="text-[14px] leading-[22px] text-[#8c8c8c]">
                  {pkg.period}
                </span>
              </div>

              <ul className="pt-2 flex flex-col gap-2">
                {pkg.features.map((feat) => (
                  <li
                    key={feat}
                    className="text-[14px] leading-[22px] text-[#8c8c8c]"
                  >
                    • {feat}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </section>

      {/* Location Map & Contact */}
      <section
        aria-label="Peta lokasi dan kontak"
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
      >
        <div className="lg:col-span-6 bg-[#141414] border border-[#242424] rounded-[4px] p-5 flex flex-col justify-between gap-4">
          <div className="relative h-[208px] w-full rounded-[2px] border border-[#242424] overflow-hidden bg-[#0a0a0a]">
            <iframe
              title="Peta lokasi Sriwijaya FitHub"
              src="https://www.google.com/maps?q=Universitas+Sriwijaya+Indralaya&output=embed"
              className="w-full h-full border-0 opacity-85 grayscale invert contrast-90"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-[14px] leading-[22px] text-white">
              Kompleks Olahraga Universitas Sriwijaya, Indralaya
            </p>
            <a
              href="https://maps.google.com/?q=Universitas+Sriwijaya+Indralaya"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13px] leading-[18px] font-medium text-[#d4ff00] hover:underline underline-offset-4 transition-all"
            >
              Buka Maps →
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 bg-[#141414] border border-[#242424] rounded-[4px] p-7 flex flex-col justify-between gap-8">
          <div className="flex flex-col gap-3">
            <span className="text-[12px] leading-4 font-semibold tracking-[1px] uppercase text-[#d4ff00]">
              KONTAK PENGELOLA
            </span>
            <h2 className="text-[20px] leading-[26px] font-semibold text-white">
              Daftar atau Tanya Jadwal
            </h2>
            <p className="text-[14px] leading-[22px] text-[#8c8c8c]">
              Jam buka: Senin – Sabtu, 06:30 – 21:00 WIB. Pendaftaran langsung
              di meja resepsionis dengan menunjukkan KTM.
            </p>
          </div>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="group w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-[2px] bg-[#d4ff00] text-[#0a0a0a] text-[14px] leading-5 font-semibold transition-all duration-200 hover:bg-[#e3ff4d] hover:shadow-[0_0_24px_rgba(212,255,0,0.3)] active:scale-[0.98]"
          >
            <img
              src="/assets/icons/whatsapp-chat.svg"
              alt=""
              width={16}
              height={16}
              className="size-4 transition-transform duration-200 group-hover:scale-110"
            />
            <span>Hubungi via WhatsApp</span>
          </a>
        </div>
      </section>
    </div>
  );
}
