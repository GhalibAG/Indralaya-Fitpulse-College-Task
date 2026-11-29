import Link from "next/link";

const EXPLORE_CARDS = [
  {
    number: "01",
    title: "Profil",
    subtitle: "Identitas & visi kampus",
    description:
      "Sejarah singkat, visi-misi pengelola, serta narasi audio pengenalan gym.",
    icon: "/assets/icons/nav-profil.svg",
    href: "/profil",
  },
  {
    number: "02",
    title: "Denah",
    subtitle: "Peta ruang interaktif",
    description:
      "Telusuri tata letak zona latihan lengkap dengan hotspot informasi alat.",
    icon: "/assets/icons/nav-denah.svg",
    href: "/denah",
  },
  {
    number: "03",
    title: "Alat & Panduan",
    subtitle: "Teknik aman pemula",
    description:
      "Katalog peralatan per kelompok otot dengan langkah pemakaian terpandu.",
    icon: "/assets/icons/nav-alat.svg",
    href: "/alat",
  },
  {
    number: "04",
    title: "Jadwal",
    subtitle: "Jam buka & kelas",
    description:
      "Cek jam operasional harian, sesi sterilisasi, dan kelas khusus mahasiswa.",
    icon: "/assets/icons/nav-jadwal.svg",
    href: "/jadwal",
  },
];

const STATS = [
  { value: "42+", label: "ALAT LATIHAN" },
  { value: "04", label: "ZONA LATIHAN" },
  { value: "84 Jam", label: "JAM BUKA PER MINGGU" },
];

export default function HomePage() {
  return (
    <div className="flex flex-col w-full bg-[#0a0a0a]">
      {/* Section - Full-bleed Dark Hero */}
      <section className="relative w-full min-h-[540px] flex items-center overflow-hidden bg-[#0a0a0a] border-b border-[#242424]">
        <img
          src="/assets/images/hero-gym-hd.jpg"
          alt="Interior studio kebugaran Indralaya FitPulse dengan rak beban dan peralatan latihan"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-80"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/90 to-[#0a0a0a]/40"
        />

        <div className="relative z-10 w-full max-w-[1280px] mx-auto px-6 py-16">
          <div className="max-w-[672px] flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <span className="w-6 h-[2px] bg-[#d4ff00] shrink-0" />
              <span className="text-[12px] leading-4 font-semibold tracking-[1px] uppercase text-[#8c8c8c]">
                PUSAT KEBUGARAN KAMPUS — UNSRI
              </span>
            </div>

            <h1 className="text-[40px] sm:text-[56px] lg:text-[64px] leading-[1.06] font-bold tracking-[-1.5px] text-white">
              Kuat itu kebiasaan,
              <br />
              bukan tujuan akhir.
            </h1>

            <p className="text-[16px] leading-[26px] text-white/90 max-w-[625px]">
              Fasilitas latihan kekuatan dan kardio di lingkungan Universitas
              Sriwijaya. Dirancang untuk mahasiswa baru maupun atlet kampus agar
              berlatih terarah, aman, dan konsisten.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/virtual-tour"
                className="group inline-flex items-center justify-center gap-2 px-5 py-3 rounded-[2px] bg-[#d4ff00] text-[#0a0a0a] text-[14px] leading-5 font-semibold transition-all duration-200 hover:bg-[#e3ff4d] hover:shadow-[0_0_24px_rgba(212,255,0,0.3)] active:scale-[0.98]"
              >
                <span>Mulai Virtual Tour</span>
                <img
                  src="/assets/icons/arrow-right.svg"
                  alt=""
                  width={16}
                  height={16}
                  className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/program"
                className="inline-flex items-center justify-center px-[21px] py-[12px] rounded-[2px] bg-[#141414] border border-[#242424] text-white text-[14px] leading-5 font-semibold transition-all duration-200 hover:border-[#d4ff00] hover:text-[#d4ff00] hover:bg-[#191919] active:scale-[0.98]"
              >
                Lihat Program
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section - Statistik fasilitas */}
      <section className="w-full bg-[#141414] border-b border-[#242424]">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#242424]">
            {STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className={`py-7 flex flex-col gap-1 transition-colors duration-200 hover:bg-[#191919]/60 ${
                  idx === 0 ? "md:pr-8" : "md:px-8"
                }`}
              >
                <span className="text-[28px] leading-[34px] font-bold tracking-[-0.5px] text-white">
                  {stat.value}
                </span>
                <span className="text-[12px] leading-4 font-semibold tracking-[1px] uppercase text-[#8c8c8c]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section - Jelajahi (4 Numbered Shortcut Cards) */}
      <section className="w-full max-w-[1280px] mx-auto px-6 py-16 flex flex-col gap-8">
        <div className="flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <span className="w-6 h-[2px] bg-[#d4ff00] shrink-0" />
            <span className="text-[12px] leading-4 font-semibold tracking-[1px] uppercase text-[#8c8c8c]">
              NAVIGASI FASILITAS
            </span>
          </div>
          <h2 className="text-[36px] sm:text-[44px] leading-[48px] font-bold tracking-[-1px] text-white">
            Jelajahi
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#242424]">
          {EXPLORE_CARDS.map((card) => (
            <Link
              key={card.number}
              href={card.href}
              className="group bg-[#141414] border-r border-b border-[#242424] p-6 flex flex-col justify-between gap-10 transition-all duration-200 hover:bg-[#191919] hover:border-[#d4ff00]/60 relative"
            >
              <div className="flex items-center justify-between w-full">
                <span className="text-[12px] leading-4 font-semibold tracking-[1px] text-[#8c8c8c] group-hover:text-[#d4ff00] transition-colors">
                  {card.number}
                </span>
                <img
                  src={card.icon}
                  alt=""
                  width={18}
                  height={18}
                  className="size-[18px] transition-transform duration-200 group-hover:scale-110"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <h3 className="text-[18px] leading-6 font-semibold text-white group-hover:text-[#d4ff00] transition-colors">
                  {card.title}
                </h3>
                <p className="text-[14px] leading-[22px] text-[#d4ff00]">
                  {card.subtitle}
                </p>
                <p className="pt-1 text-[14px] leading-[22px] text-[#8c8c8c]">
                  {card.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Section - Atmosfer latihan */}
      <section className="group relative w-full h-[256px] border-t border-[#242424] overflow-hidden">
        <img
          src="/assets/images/barbell-atmosphere.png"
          alt="Barbel Olimpiade di lantai studio Indralaya FitPulse"
          className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/30 to-[#0a0a0a]/60"
        />
      </section>
    </div>
  );
}
