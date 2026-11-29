"use client";

import { useState } from "react";
import { type MembershipPackage } from "@/data/fithubData";
import { useFitHubData } from "@/lib/fithubStore";

function normalizeWaNumber(raw: string): string {
  const digits = raw.replace(/\D/g, "");
  if (digits.startsWith("0")) return `62${digits.slice(1)}`;
  return digits || "628993372015";
}

export default function PaketPage() {
  const { data } = useFitHubData();
  const packages = data.packages;
  const [selectedPkgId, setSelectedPkgId] = useState<string>("paket-b");
  const [confirmPkg, setConfirmPkg] = useState<MembershipPackage | null>(null);

  const activePkg =
    packages.find((p) => p.id === selectedPkgId) ?? packages[0];
  const waNumber = normalizeWaNumber(data.whatsappNumber);

  const buildWaHref = (pkg?: MembershipPackage) =>
    `https://wa.me/${waNumber}?text=${encodeURIComponent(
      pkg?.waMessage ?? "Halo pengelola Indralaya FitPulse."
    )}`;

  const whatsappHref = buildWaHref(activePkg);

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
        {packages.map((pkg) => {
          const isSelected = pkg.id === selectedPkgId;
          const isHighlighted = isSelected;

          return (
            <article
              key={pkg.id}
              onClick={() => {
                setSelectedPkgId(pkg.id);
                setConfirmPkg(pkg);
              }}
              className={`group bg-[#141414] rounded-[4px] p-7 flex flex-col justify-between gap-4 cursor-pointer transition-all duration-200 hover:-translate-y-1 ${
                isHighlighted
                  ? "border border-[#d4ff00] shadow-[0_0_24px_rgba(212,255,0,0.08)]"
                  : "border border-[#242424] hover:border-[#d4ff00]/60 hover:bg-[#191919]"
              }`}
            >
              <div className="flex flex-col gap-3">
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
              </div>

              <div className="pt-3 border-t border-[#242424] flex items-center justify-between text-[13px] font-medium">
                <span className="text-[#8c8c8c] group-hover:text-white transition-colors">
                  Klik untuk pesan
                </span>
                <span className="text-[#d4ff00] transition-transform duration-200 group-hover:translate-x-1">
                  Pesan →
                </span>
              </div>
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
              title="Peta lokasi Indralaya FitPulse"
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
              {data.openingHoursNote}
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

      {/* Package Order Confirmation Modal */}
      {confirmPkg && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-paket-title"
          className="fixed inset-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setConfirmPkg(null)}
        >
          <div
            className="w-full max-w-[440px] bg-[#141414] border border-[#242424] rounded-[4px] p-6 flex flex-col gap-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col gap-1.5">
              <span className="text-[12px] font-semibold tracking-[1px] uppercase text-[#d4ff00]">
                KONFIRMASI PEMESANAN
              </span>
              <h2
                id="modal-paket-title"
                className="text-[20px] leading-[26px] font-bold text-white"
              >
                Apakah Anda ingin memesan paket ini?
              </h2>
            </div>

            <div className="bg-[#0a0a0a] border border-[#242424] rounded-[2px] p-4 flex flex-col gap-1">
              <span className="text-[12px] font-semibold tracking-[1px] uppercase text-[#d4ff00]">
                {confirmPkg.code}
              </span>
              <span className="text-[18px] font-semibold text-white">
                {confirmPkg.name}
              </span>
              <span className="text-[15px] font-bold text-[#d4ff00]">
                {confirmPkg.price}{" "}
                <span className="text-[13px] font-normal text-[#8c8c8c]">
                  {confirmPkg.period}
                </span>
              </span>
            </div>

            <div className="flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setConfirmPkg(null)}
                className="px-4 py-2.5 rounded-[2px] bg-[#0a0a0a] border border-[#242424] text-[#8c8c8c] text-[14px] font-semibold hover:text-white hover:border-[#d4ff00]/60 transition-colors cursor-pointer"
              >
                Batal
              </button>
              <a
                href={buildWaHref(confirmPkg)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setConfirmPkg(null)}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-[2px] bg-[#d4ff00] text-[#0a0a0a] text-[14px] font-semibold hover:bg-[#e3ff4d] hover:shadow-[0_0_20px_rgba(212,255,0,0.3)] transition-all"
              >
                <img
                  src="/assets/icons/whatsapp-chat.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="size-4"
                />
                <span>Lanjut ke WA</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
