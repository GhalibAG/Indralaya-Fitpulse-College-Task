import AudioNarrationButton from "@/components/AudioNarrationButton";

const MISSIONS = [
  {
    number: "01",
    text: "Menyediakan alat kekuatan, kardio, dan mobilitas yang terawat dan terstandar.",
  },
  {
    number: "02",
    text: "Memberikan panduan teknik dasar yang aman agar mahasiswa baru percaya diri.",
  },
  {
    number: "03",
    text: "Menjaga tarif keanggotaan terjangkau dengan jadwal fleksibel di sela kuliah.",
  },
];

export default function ProfilPage() {
  return (
    <div className="w-full max-w-[1280px] mx-auto px-6 py-12 pb-28 flex flex-col gap-12">
      {/* Section - Split Layout */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 group relative rounded-[4px] border border-[#242424] overflow-hidden bg-[#141414]">
          <div className="relative h-[320px] sm:h-[420px] w-full overflow-hidden">
            <img
              src="/assets/images/studio-main.png"
              alt="Area latihan utama Indralaya FitPulse"
              className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/70 via-transparent to-transparent"
            />
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col gap-5">
          <div className="flex items-center gap-3">
            <span className="w-6 h-[2px] bg-[#d4ff00] shrink-0" />
            <span className="text-[12px] leading-4 font-semibold tracking-[1px] uppercase text-[#8c8c8c]">
              TENTANG KAMI
            </span>
          </div>

          <h1 className="text-[34px] sm:text-[44px] leading-[1.1] font-bold tracking-[-1px] text-white">
            Studio latihan performa di jantung kampus Unsri.
          </h1>

          <p className="text-[16px] leading-[26px] text-[#8c8c8c] max-w-[620px]">
            Indralaya FitPulse hadir sebagai ruang kebugaran resmi Universitas
            Sriwijaya yang memadukan standar alat profesional dengan
            pendampingan ramah bagi mahasiswa baru. Fokus kami adalah membangun
            kebiasaan gerak yang aman dan terukur.
          </p>

          <AudioNarrationButton />
        </div>
      </section>

      {/* Section - Visi dan Misi */}
      <section className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-[#242424]">
        <article className="group bg-[#141414] border-r border-b border-[#242424] p-8 flex flex-col gap-4 transition-colors duration-200 hover:bg-[#191919]">
          <div className="flex items-center justify-between">
            <span className="text-[12px] leading-4 font-semibold tracking-[1px] uppercase text-[#d4ff00]">
              VISI
            </span>
            <img
              src="/assets/icons/vision-eye.svg"
              alt=""
              width={18}
              height={18}
              className="size-[18px] transition-transform duration-200 group-hover:scale-110"
            />
          </div>
          <h2 className="text-[20px] leading-[26px] font-semibold text-white">
            Budaya latihan terstruktur untuk seluruh mahasiswa.
          </h2>
          <p className="text-[16px] leading-[26px] text-[#8c8c8c]">
            Menjadikan pusat kebugaran kampus sebagai titik awal gaya hidup
            aktif, disiplin, dan inklusif bagi seluruh civitas akademika
            Universitas Sriwijaya.
          </p>
        </article>

        <article className="group bg-[#141414] border-r border-b border-[#242424] p-8 flex flex-col gap-4 transition-colors duration-200 hover:bg-[#191919]">
          <div className="flex items-center justify-between">
            <span className="text-[12px] leading-4 font-semibold tracking-[1px] uppercase text-[#d4ff00]">
              MISI
            </span>
            <img
              src="/assets/icons/mission-flag.svg"
              alt=""
              width={18}
              height={18}
              className="size-[18px] transition-transform duration-200 group-hover:scale-110"
            />
          </div>
          <ul className="flex flex-col gap-3">
            {MISSIONS.map((item) => (
              <li key={item.number} className="flex items-start gap-3">
                <span className="pt-[2px] text-[12px] leading-4 font-semibold tracking-[1px] text-[#d4ff00] shrink-0">
                  {item.number}
                </span>
                <p className="text-[14px] leading-[22px] text-[#8c8c8c]">
                  {item.text}
                </p>
              </li>
            ))}
          </ul>
        </article>
      </section>
    </div>
  );
}
