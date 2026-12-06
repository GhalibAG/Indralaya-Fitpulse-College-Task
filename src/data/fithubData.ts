export interface ZoneItem {
  id: string;
  number: string;
  hotspotLabel: string;
  title: string;
  shortSubtitle: string;
  description: string;
  image: string;
  tourChapterId: string;
  highlights: string[];
  colSpanClass: string;
  minHeightClass: string;
}

export interface TourChapter {
  id: string;
  number: string;
  title: string;
  timeRange: string;
  startSec: number;
  endSec: number;
  caption: string;
  image: string;
}

export type MuscleGroup = "Semua" | "Dada" | "Kaki" | "Punggung" | "Kardio";

export interface EquipmentItem {
  id: string;
  number: string;
  name: string;
  category: Exclude<MuscleGroup, "Semua">;
  targetMuscle: string;
  description: string;
  meta: string;
  image: string | null;
  guideImage?: string;
  steps: string[];
  safetyTip: string;
}

export type ScheduleDay =
  | "Senin"
  | "Selasa"
  | "Rabu"
  | "Kamis"
  | "Jumat"
  | "Sabtu";

export interface ScheduleSlot {
  time: string;
  zoneOrActivity: string;
  zoneTag: "Semua Zona" | "Zona Beban Bebas" | "Zona Kardio" | "Area Stretching" | "Zona Mesin";
  status: "Buka" | "Tutup" | "Kelas Khusus";
  isToday?: boolean;
}

export interface MembershipPackage {
  id: string;
  code: string;
  name: string;
  price: string;
  period: string;
  recommended?: boolean;
  features: string[];
  waMessage: string;
}

export const ZONES: ZoneItem[] = [
  {
    id: "beban-bebas",
    number: "1",
    hotspotLabel: "HOTSPOT 01",
    title: "Zona Beban Bebas",
    shortSubtitle: "Dumbbell, Barbell & Squat Rack",
    description:
      "Area latihan kekuatan utama dengan rak dumbbell 2–40 kg, barbell Olimpiade, serta bangku latihan multifungsi.",
    image: "/assets/images/zone-freeweights.png",
    tourChapterId: "02",
    highlights: [
      "Dumbbell set 2–40 kg",
      "3 Squat & Power Rack",
      "Bench datar & incline",
    ],
    colSpanClass: "md:col-span-6",
    minHeightClass: "min-h-[192px]",
  },
  {
    id: "kardio",
    number: "2",
    hotspotLabel: "HOTSPOT 02",
    title: "Zona Kardio",
    shortSubtitle: "Treadmill, Sepeda & Rower",
    description:
      "Deretan treadmill elektrik, sepeda statis, dan rowing machine dengan pemantau detak jantung untuk daya tahan jantung.",
    image: "/assets/images/eq-treadmill.jpg",
    tourChapterId: "03",
    highlights: [
      "Treadmill elektrik berlayar LED",
      "Rowing machine rendah beban sendi",
      "Sepeda statis interval",
    ],
    colSpanClass: "md:col-span-6",
    minHeightClass: "min-h-[192px]",
  },
  {
    id: "stretching",
    number: "3",
    hotspotLabel: "HOTSPOT 03",
    title: "Area Stretching",
    shortSubtitle: "Matras, Mobility & Core",
    description:
      "Ruang lantai empuk dengan matras, foam roller, dan resistance band untuk pemanasan, pendinginan, dan kelas mobilitas.",
    image: "/assets/images/zone-stretching.jpg",
    tourChapterId: "04",
    highlights: [
      "Matras latihan & yoga",
      "Foam roller & mobility band",
      "Area kelas mobilitas mahasiswa",
    ],
    colSpanClass: "md:col-span-5",
    minHeightClass: "min-h-[176px]",
  },
  {
    id: "mesin",
    number: "4",
    hotspotLabel: "HOTSPOT 04",
    title: "Zona Mesin",
    shortSubtitle: "Lat Pulldown, Leg Press & Cable",
    description:
      "Mesin beban terpandu yang ramah pemula untuk melatih otot punggung, kaki, dan dada dengan jalur gerak stabil.",
    image: "/assets/images/eq-lat-pulldown.jpg",
    tourChapterId: "02",
    highlights: [
      "Leg Press 45° & Leg Extension",
      "Lat Pulldown & Seated Cable Row",
      "Panduan ilustrasi di setiap mesin",
    ],
    colSpanClass: "md:col-span-7",
    minHeightClass: "min-h-[176px]",
  },
];

export const VIRTUAL_TOUR_VIDEO_SRC = "/assets/videos/virtual-tour.mp4";
export const VIRTUAL_TOUR_POSTER_SRC = "/assets/images/virtual-tour-preview.png";

export const TOUR_CHAPTERS: TourChapter[] = [
  {
    id: "01",
    number: "01",
    title: "01 Pintu Masuk",
    timeRange: "00:00 – 00:07",
    startSec: 0,
    endSec: 7,
    caption:
      "01 Pintu Masuk — Pindai kartu mahasiswa di meja resepsionis untuk akses cepat dan peminjaman loker harian.",
    image: "/assets/images/virtual-tour-preview.png",
  },
  {
    id: "02",
    number: "02",
    title: "02 Beban Bebas",
    timeRange: "00:07 – 00:23",
    startSec: 7,
    endSec: 23,
    caption:
      "02 Beban Bebas — Area dumbbell 2–40 kg, barbell Olimpiade, dan power rack dengan lantai karet peredam benturan.",
    image: "/assets/images/zone-freeweights.png",
  },
  {
    id: "03",
    number: "03",
    title: "03 Kardio",
    timeRange: "00:23 – 00:38",
    startSec: 23,
    endSec: 38,
    caption:
      "03 Kardio — Deretan treadmill elektrik, sepeda statis, dan rowing machine menghadap jendela sirkulasi udara.",
    image: "/assets/images/eq-treadmill.jpg",
  },
  {
    id: "04",
    number: "04",
    title: "04 Stretching",
    timeRange: "00:38 – 00:49",
    startSec: 38,
    endSec: 49,
    caption:
      "04 Stretching — Zona matras, mobilitas sendi, dan latihan inti tubuh sebelum maupun sesudah sesi utama.",
    image: "/assets/images/zone-stretching.jpg",
  },
  {
    id: "05",
    number: "05",
    title: "05 Ruang Ganti",
    timeRange: "00:49 – 01:00",
    startSec: 49,
    endSec: 60,
    caption:
      "05 Ruang Ganti — Loker harian berkunci, bilik bilas bersih, serta stasiun pengisian botol air minum gratis.",
    image: "/assets/images/tour-locker-room.jpg",
  },
];

export const EQUIPMENT_LIST: EquipmentItem[] = [
  {
    id: "flat-bench-press",
    number: "01",
    name: "Flat Bench Press",
    category: "Dada",
    targetMuscle: "Otot dada & trisep",
    description:
      "Latihan dorong beban bebas untuk kekuatan tubuh bagian atas.",
    meta: "Level pemula | 3 set",
    image: "/assets/images/eq-bench-press.png",
    guideImage: "/assets/images/guides/guide-bench-press.jpg",
    steps: [
      "Berbaring rata di bangku dengan kedua kaki menapak kuat di lantai.",
      "Pegang barbell sedikit lebih lebar dari bahu dengan pergelangan tangan lurus.",
      "Turunkan barbell perlahan ke arah dada tengah, lalu dorong kembali ke atas.",
    ],
    safetyTip:
      "Selalu pasang penjepit pelat beban (collar) dan gunakan beban ringan terlebih dahulu.",
  },
  {
    id: "incline-dumbbell",
    number: "02",
    name: "Incline Dumbbell",
    category: "Dada",
    targetMuscle: "Dada atas & bahu",
    description:
      "Gerakan seimbang kiri dan kanan menggunakan bangku miring.",
    meta: "Level pemula | 3 set",
    image: "/assets/images/eq-dumbbell-press.png",
    guideImage: "/assets/images/guides/guide-incline-dumbbell.jpg",
    steps: [
      "Atur sandaran bangku miring sekitar 30–45 derajat.",
      "Angkat dumbbell sejajar bahu dengan telapak tangan menghadap ke depan.",
      "Dorong ke atas hingga lengan hampir lurus, lalu turunkan terkontrol.",
    ],
    safetyTip:
      "Hindari mengunci siku secara paksa di puncak gerakan agar sendi tetap aman.",
  },
  {
    id: "leg-press-45",
    number: "03",
    name: "Leg Press 45°",
    category: "Kaki",
    targetMuscle: "Paha depan & pinggul",
    description:
      "Dorongan kaki terpandu dengan sandaran punggung yang stabil.",
    meta: "Level pemula | 3 set",
    image: "/assets/images/eq-leg-press.jpg",
    guideImage: "/assets/images/guides/guide-leg-press.jpg",
    steps: [
      "Duduk menempel rapat pada sandaran dan posisikan kaki selebar bahu di pelat.",
      "Buka tuas pengaman samping sebelum menekuk lutut perlahan.",
      "Dorong pelat menggunakan tumit hingga kaki hampir lurus tanpa mengunci lutut.",
    ],
    safetyTip:
      "Pastikan punggung bawah tidak terangkat dari bantalan saat lutut menekuk.",
  },
  {
    id: "squat-rack",
    number: "04",
    name: "Squat Rack",
    category: "Kaki",
    targetMuscle: "Kekuatan seluruh kaki",
    description:
      "Rak pengaman tinggi yang dapat disesuaikan untuk latihan squat.",
    meta: "Level menengah | 4 set",
    image: "/assets/images/eq-squat-rack.jpg",
    guideImage: "/assets/images/guides/guide-squat-rack.jpg",
    steps: [
      "Atur kait barbell setinggi dada atas dan palang pengaman setinggi pinggul.",
      "Letakkan barbell di otot punggung atas, bukan di tulang leher.",
      "Turunkan pinggul ke belakang seperti duduk, jaga dada tegak, lalu berdiri.",
    ],
    safetyTip:
      "Selalu atur safety pin sebelum memulai set agar beban tertahan jika gagal angkat.",
  },
  {
    id: "lat-pulldown",
    number: "05",
    name: "Lat Pulldown",
    category: "Punggung",
    targetMuscle: "Punggung atas & sayap",
    description:
      "Tarik palang ke dada atas untuk memperbaiki postur duduk.",
    meta: "Level pemula | 3 set",
    image: "/assets/images/eq-lat-pulldown.jpg",
    guideImage: "/assets/images/guides/guide-lat-pulldown.jpg",
    steps: [
      "Sesuaikan bantalan paha agar tubuh tidak terangkat saat menarik beban.",
      "Genggam palang lebih lebar dari bahu dan condongkan badan sedikit ke belakang.",
      "Tarik palang ke arah dada atas sambil merapatkan tulang belikat.",
    ],
    safetyTip:
      "Jangan menarik palang ke belakang leher untuk menghindari cedera bahu.",
  },
  {
    id: "seated-cable-row",
    number: "06",
    name: "Seated Cable Row",
    category: "Punggung",
    targetMuscle: "Punggung tengah & bisep",
    description:
      "Gerakan tarik horizontal dengan ketegangan kabel konstan.",
    meta: "Level pemula | 3 set",
    image: "/assets/images/eq-cable-row.jpg",
    guideImage: "/assets/images/guides/guide-cable-row.jpg",
    steps: [
      "Duduk tegak dengan lutut sedikit menekuk dan kaki menapak di pijakan.",
      "Tarik pegangan kabel ke arah perut bagian bawah sambil menjaga punggung lurus.",
      "Kembalikan pegangan perlahan ke depan tanpa membungkukkan bahu.",
    ],
    safetyTip:
      "Hindari mengayunkan punggung ke belakang untuk mengambil momentum.",
  },
  {
    id: "treadmill-elektrik",
    number: "07",
    name: "Treadmill Elektrik",
    category: "Kardio",
    targetMuscle: "Daya tahan jantung",
    description:
      "Atur kecepatan dan tanjakan untuk jalan cepat maupun interval.",
    meta: "Semua level | 20 menit",
    image: "/assets/images/eq-treadmill.jpg",
    guideImage: "/assets/images/guides/guide-treadmill.jpg",
    steps: [
      "Pasang klip pengaman (safety key) pada baju sebelum menekan tombol Start.",
      "Mulai dengan jalan santai 3–5 menit sebagai pemanasan.",
      "Tingkatkan kecepatan atau tanjakan bertahap sesuai target detak jantung.",
    ],
    safetyTip:
      "Tunggu sabuk berhenti total sebelum turun dari treadmill.",
  },
  {
    id: "rowing-machine",
    number: "08",
    name: "Rowing Machine",
    category: "Kardio",
    targetMuscle: "Kardio seluruh tubuh",
    description:
      "Melatih kaki, inti tubuh, dan punggung dengan beban sendi rendah.",
    meta: "Level pemula | 15 menit",
    image: "/assets/images/eq-rowing-machine.jpg",
    guideImage: "/assets/images/guides/guide-rowing-machine.jpg",
    steps: [
      "Ikat tali pijakan kaki dengan pas dan pegang handle dengan santai.",
      "Dorong kuat menggunakan kaki terlebih dahulu, baru tarik handle ke dada bawah.",
      "Kembalikan tangan ke depan terlebih dahulu sebelum menekuk lutut kembali.",
    ],
    safetyTip:
      "Jaga punggung tetap netral dan jangan menarik terlalu tinggi ke dagu.",
  },
];

export const SCHEDULE_DAYS: ScheduleDay[] = [
  "Senin",
  "Selasa",
  "Rabu",
  "Kamis",
  "Jumat",
  "Sabtu",
];

export const SCHEDULE_BY_DAY: Record<ScheduleDay, ScheduleSlot[]> = {
  Senin: [
    {
      time: "06:30 – 11:30",
      zoneOrActivity: "Seluruh Zona — Sesi Pagi Mahasiswa",
      zoneTag: "Semua Zona",
      status: "Buka",
    },
    {
      time: "11:30 – 13:00",
      zoneOrActivity: "Sterilisasi Alat & Pemeliharaan",
      zoneTag: "Semua Zona",
      status: "Tutup",
    },
    {
      time: "13:00 – 16:30",
      zoneOrActivity: "Zona Beban Bebas & Zona Kardio",
      zoneTag: "Zona Beban Bebas",
      status: "Buka",
      isToday: true,
    },
    {
      time: "16:30 – 18:00",
      zoneOrActivity: "Area Stretching — Kelas Mobilitas Pemula",
      zoneTag: "Area Stretching",
      status: "Kelas Khusus",
    },
    {
      time: "18:00 – 21:00",
      zoneOrActivity: "Seluruh Zona — Sesi Malam",
      zoneTag: "Semua Zona",
      status: "Buka",
    },
  ],
  Selasa: [
    {
      time: "06:30 – 11:30",
      zoneOrActivity: "Seluruh Zona — Sesi Pagi Mahasiswa",
      zoneTag: "Semua Zona",
      status: "Buka",
    },
    {
      time: "11:30 – 13:00",
      zoneOrActivity: "Sterilisasi Alat & Pemeliharaan",
      zoneTag: "Semua Zona",
      status: "Tutup",
    },
    {
      time: "13:00 – 16:30",
      zoneOrActivity: "Zona Mesin & Area Stretching — Orientasi Pemula",
      zoneTag: "Zona Mesin",
      status: "Buka",
    },
    {
      time: "16:30 – 18:00",
      zoneOrActivity: "Zona Kardio — Sesi Interval Mahasiswa",
      zoneTag: "Zona Kardio",
      status: "Kelas Khusus",
    },
    {
      time: "18:00 – 21:00",
      zoneOrActivity: "Seluruh Zona — Sesi Malam",
      zoneTag: "Semua Zona",
      status: "Buka",
    },
  ],
  Rabu: [
    {
      time: "06:30 – 11:30",
      zoneOrActivity: "Seluruh Zona — Sesi Pagi Mahasiswa",
      zoneTag: "Semua Zona",
      status: "Buka",
    },
    {
      time: "11:30 – 13:00",
      zoneOrActivity: "Sterilisasi Alat & Pemeliharaan",
      zoneTag: "Semua Zona",
      status: "Tutup",
    },
    {
      time: "13:00 – 16:30",
      zoneOrActivity: "Zona Beban Bebas — Teknik Dasar Barbell",
      zoneTag: "Zona Beban Bebas",
      status: "Buka",
    },
    {
      time: "16:30 – 18:00",
      zoneOrActivity: "Area Stretching — Core & Postur Kampus",
      zoneTag: "Area Stretching",
      status: "Kelas Khusus",
    },
    {
      time: "18:00 – 21:00",
      zoneOrActivity: "Seluruh Zona — Sesi Malam",
      zoneTag: "Semua Zona",
      status: "Buka",
    },
  ],
  Kamis: [
    {
      time: "06:30 – 11:30",
      zoneOrActivity: "Seluruh Zona — Sesi Pagi Mahasiswa",
      zoneTag: "Semua Zona",
      status: "Buka",
    },
    {
      time: "11:30 – 13:00",
      zoneOrActivity: "Sterilisasi Alat & Pemeliharaan",
      zoneTag: "Semua Zona",
      status: "Tutup",
    },
    {
      time: "13:00 – 16:30",
      zoneOrActivity: "Zona Mesin & Zona Kardio",
      zoneTag: "Zona Mesin",
      status: "Buka",
    },
    {
      time: "16:30 – 18:00",
      zoneOrActivity: "Area Stretching — Kelas Mobilitas Pemula",
      zoneTag: "Area Stretching",
      status: "Kelas Khusus",
    },
    {
      time: "18:00 – 21:00",
      zoneOrActivity: "Seluruh Zona — Sesi Malam",
      zoneTag: "Semua Zona",
      status: "Buka",
    },
  ],
  Jumat: [
    {
      time: "06:30 – 11:00",
      zoneOrActivity: "Seluruh Zona — Sesi Pagi Mahasiswa",
      zoneTag: "Semua Zona",
      status: "Buka",
    },
    {
      time: "11:00 – 13:30",
      zoneOrActivity: "Sterilisasi Alat & Jeda Sholat Jumat",
      zoneTag: "Semua Zona",
      status: "Tutup",
    },
    {
      time: "13:30 – 17:00",
      zoneOrActivity: "Zona Beban Bebas & Zona Kardio",
      zoneTag: "Zona Beban Bebas",
      status: "Buka",
    },
    {
      time: "17:00 – 18:30",
      zoneOrActivity: "Zona Kardio — Endurance Challenge",
      zoneTag: "Zona Kardio",
      status: "Kelas Khusus",
    },
    {
      time: "18:30 – 21:00",
      zoneOrActivity: "Seluruh Zona — Sesi Malam",
      zoneTag: "Semua Zona",
      status: "Buka",
    },
  ],
  Sabtu: [
    {
      time: "07:00 – 11:30",
      zoneOrActivity: "Seluruh Zona — Sesi Akhir Pekan",
      zoneTag: "Semua Zona",
      status: "Buka",
    },
    {
      time: "11:30 – 13:00",
      zoneOrActivity: "Sterilisasi Alat & Pemeliharaan",
      zoneTag: "Semua Zona",
      status: "Tutup",
    },
    {
      time: "13:00 – 17:00",
      zoneOrActivity: "Seluruh Zona — Latihan Terbuka & Alumni",
      zoneTag: "Semua Zona",
      status: "Buka",
    },
    {
      time: "17:00 – 18:30",
      zoneOrActivity: "Area Stretching — Pemulihan Mingguan",
      zoneTag: "Area Stretching",
      status: "Kelas Khusus",
    },
  ],
};

export interface QuizStep {
  stepNumber: number;
  question: string;
  options: { id: string; label: string }[];
}

export const QUIZ_STEPS: QuizStep[] = [
  {
    stepNumber: 1,
    question: "Apa tujuan latihanmu?",
    options: [
      { id: "otot", label: "Membentuk otot" },
      { id: "berat", label: "Menurunkan berat badan" },
      { id: "umum", label: "Kebugaran umum" },
    ],
  },
  {
    stepNumber: 2,
    question: "Berapa kali seminggu kamu bisa berlatih?",
    options: [
      { id: "2-3", label: "2–3 hari per minggu (di sela jadwal kuliah)" },
      { id: "4", label: "4 hari per minggu (rutin terstruktur)" },
      { id: "5+", label: "5+ hari per minggu (intensitas tinggi)" },
    ],
  },
  {
    stepNumber: 3,
    question: "Bagaimana pengalaman latihanmu saat ini?",
    options: [
      { id: "pemula", label: "Pemula — baru pertama kali ke gym" },
      { id: "menengah", label: "Menengah — sudah terbiasa alat dasar" },
      { id: "atlet", label: "Mahir / Atlet UKM — fokus performa" },
    ],
  },
];

export const MEMBERSHIP_PACKAGES: MembershipPackage[] = [
  {
    id: "paket-a",
    code: "PAKET A",
    name: "Harian",
    price: "Rp 15.000",
    period: "/ hari",
    features: [
      "Akses penuh 1 hari seluruh zona",
      "Peminjaman loker harian gratis",
    ],
    waMessage:
      "Halo pengelola Indralaya FitPulse, saya ingin mendaftar Paket A (Harian - Rp 15.000/hari).",
  },
  {
    id: "paket-b",
    code: "PAKET B",
    name: "Mahasiswa Unsri",
    price: "Rp 95.000",
    period: "/ bulan",
    recommended: true,
    features: [
      "Akses tak terbatas semua zona",
      "Sesi orientasi alat bagi pemula",
      "Akses kelas mobilitas mingguan",
    ],
    waMessage:
      "Halo pengelola Indralaya FitPulse, saya mahasiswa Unsri dan ingin mendaftar Paket B (Rp 95.000/bulan).",
  },
  {
    id: "paket-c",
    code: "PAKET C",
    name: "Umum & Alumni",
    price: "Rp 150.000",
    period: "/ bulan",
    features: [
      "Terbuka untuk alumni & masyarakat",
      "Akses penuh seluruh jam buka",
    ],
    waMessage:
      "Halo pengelola Indralaya FitPulse, saya ingin mendaftar Paket C (Umum & Alumni - Rp 150.000/bulan).",
  },
];
