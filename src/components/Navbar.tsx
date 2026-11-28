"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const NAV_LINKS = [
  { href: "/", label: "Beranda" },
  { href: "/profil", label: "Profil" },
  { href: "/denah", label: "Denah" },
  { href: "/virtual-tour", label: "Virtual Tour" },
  { href: "/alat", label: "Alat" },
  { href: "/jadwal", label: "Jadwal" },
  { href: "/program", label: "Program" },
  { href: "/paket", label: "Paket" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0a0a0a]/95 backdrop-blur-md border-b border-[#242424]">
      <div className="max-w-[1280px] mx-auto h-16 px-6 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="group flex items-center gap-2.5 shrink-0"
          onClick={() => setMobileOpen(false)}
        >
          <span className="size-7 rounded-[2px] bg-[#d4ff00] flex items-center justify-center transition-all duration-200 group-hover:scale-105 group-hover:shadow-[0_0_16px_rgba(212,255,0,0.4)]">
            <img
              src="/assets/icons/logo-dumbbell.svg"
              alt="Indralaya FitPulse"
              width={16}
              height={16}
              className="size-4"
            />
          </span>
          <span className="font-semibold text-[16px] leading-[22px] tracking-[-0.4px] uppercase text-white transition-colors group-hover:text-[#d4ff00]">
            INDRALAYA FITPULSE
          </span>
        </Link>

        <nav
          aria-label="Navigasi utama"
          className="hidden lg:flex items-center gap-5"
        >
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1 text-[13px] leading-[18px] font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-[#d4ff00]"
                    : "text-[#8c8c8c] hover:text-white"
                }`}
              >
                {item.label}
                <span
                  className={`absolute left-0 right-0 -bottom-[2px] h-[2px] bg-[#d4ff00] transition-transform duration-200 origin-left ${
                    isActive ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/virtual-tour"
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-[2px] bg-[#d4ff00] text-[#0a0a0a] font-semibold text-[14px] leading-5 transition-all duration-200 hover:bg-[#e3ff4d] hover:shadow-[0_0_20px_rgba(212,255,0,0.28)] active:scale-[0.98]"
          >
            Mulai Tur
          </Link>

          <button
            type="button"
            aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center size-9 rounded-[2px] border border-[#242424] bg-[#141414] text-white hover:border-[#d4ff00] hover:text-[#d4ff00] transition-colors"
          >
            {mobileOpen ? (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            ) : (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="4" x2="20" y1="7" y2="7" />
                <line x1="4" x2="20" y1="12" y2="12" />
                <line x1="4" x2="20" y1="17" y2="17" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[#242424] bg-[#0a0a0a] px-6 py-4">
          <nav aria-label="Menu mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3 py-2.5 rounded-[2px] text-[14px] font-medium transition-colors ${
                    isActive
                      ? "bg-[#1f240a] text-[#d4ff00] border-l-2 border-[#d4ff00]"
                      : "text-[#8c8c8c] hover:bg-[#141414] hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/virtual-tour"
              onClick={() => setMobileOpen(false)}
              className="mt-3 inline-flex items-center justify-center px-4 py-2.5 rounded-[2px] bg-[#d4ff00] text-[#0a0a0a] font-semibold text-[14px] hover:bg-[#e3ff4d] transition-colors"
            >
              Mulai Tur
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
