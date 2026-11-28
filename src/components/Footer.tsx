import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-[#141414] border-t border-[#242424] py-8">
      <div className="max-w-[1280px] mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-[12px] leading-4 text-[#8c8c8c] text-center sm:text-left">
          © 2026 INDRALAYA FITPULSE · PUSAT KEBUGARAN UNIVERSITAS SRIWIJAYA
        </p>
        <div className="flex items-center gap-6">
          <Link
            href="/admin"
            className="text-[13px] leading-[18px] font-medium text-[#8c8c8c] hover:text-[#d4ff00] transition-colors duration-200"
          >
            Admin
          </Link>
          <Link
            href="/paket"
            className="text-[13px] leading-[18px] font-medium text-[#8c8c8c] hover:text-[#d4ff00] transition-colors duration-200"
          >
            Kontak
          </Link>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[13px] leading-[18px] font-medium text-[#8c8c8c] hover:text-[#d4ff00] transition-colors duration-200"
          >
            Instagram
          </a>
          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[13px] leading-[18px] font-medium text-[#8c8c8c] hover:text-[#d4ff00] transition-colors duration-200"
          >
            YouTube
          </a>
        </div>
      </div>
    </footer>
  );
}
