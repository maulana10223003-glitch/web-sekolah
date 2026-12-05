import type { IconName } from "@/components/icons";

export type Tone = "emerald" | "ocean" | "amber" | "sunset" | "slate" | "forest";

export type Stat = {
  value: string;
  label: string;
  icon: IconName;
};

export const stats: Stat[] = [
  { value: "65+", label: "Siswa Aktif", icon: "users" },
  { value: "12", label: "Guru & Tenaga Pendidik", icon: "graduation" },
  { value: "3", label: "Program Keahlian", icon: "book" },
  { value: "B", label: "Akreditasi BAN-S/M", icon: "award" },
];

export type Program = {
  slug: string;
  name: string;
  shortName: string;
  description: string;
  icon: IconName;
  tone: Tone;
  competencies: string[];
  careers: string[];
};

export const programs: Program[] = [
  {
    slug: "perikanan",
    name: "Agribisnis Perikanan Air Tawar",
    shortName: "Perikanan",
    description:
      "Program keahlian yang membekali siswa dengan keterampilan budidaya ikan air tawar, pengelolaan kualitas air, pembenihan, hingga pemasaran hasil perikanan.",
    icon: "waves",
    tone: "ocean",
    competencies: [
      "Budidaya ikan air tawar",
      "Pembenihan dan pendederan",
      "Pengelolaan kualitas air",
      "Pakan dan kesehatan ikan",
      "Pemasaran hasil perikanan",
    ],
    careers: ["Pembudidaya ikan", "Teknisi tambak", "Wirausaha perikanan", "Penyuluh perikanan"],
  },
  {
    slug: "teknik-komputer-jaringan",
    name: "Teknik Komputer dan Jaringan",
    shortName: "TKJ",
    description:
      "Menyiapkan siswa menguasai instalasi jaringan, administrasi server, perakitan komputer, serta dasar keamanan dan layanan berbasis internet.",
    icon: "server",
    tone: "emerald",
    competencies: [
      "Instalasi jaringan lokal dan internet",
      "Administrasi server",
      "Perakitan dan perawatan komputer",
      "Keamanan jaringan dasar",
      "Layanan cloud dan web dasar",
    ],
    careers: ["Teknisi jaringan", "Administrator server", "Helpdesk IT", "Wirausaha jasa IT"],
  },
  {
    slug: "akuntansi-keuangan-lembaga",
    name: "Akuntansi dan Keuangan Lembaga",
    shortName: "AKL",
    description:
      "Membekali siswa dengan keterampilan pencatatan keuangan, penyusunan laporan, administrasi perkantoran, dan penggunaan aplikasi akuntansi.",
    icon: "calculator",
    tone: "forest",
    competencies: [
      "Siklus akuntansi dasar",
      "Penyusunan laporan keuangan",
      "Aplikasi akuntansi komputer",
      "Administrasi perkantoran",
      "Perpajakan dasar",
    ],
    careers: ["Staf akuntansi", "Staf administrasi", "Kasir", "Wirausaha"],
  },
];

export type Extracurricular = {
  name: string;
  icon: IconName;
  tone: Tone;
};

export const extracurriculars: Extracurricular[] = [
  { name: "Pramuka", icon: "compass", tone: "emerald" },
  { name: "Paskibra", icon: "flag", tone: "ocean" },
  { name: "Futsal", icon: "target", tone: "amber" },
  { name: "Seni Tari", icon: "sparkles", tone: "sunset" },
  { name: "Marching Band", icon: "music", tone: "slate" },
  { name: "OSIS", icon: "users", tone: "forest" },
];

export type StaffMember = {
  name: string;
  role: string;
  image?: string;
};

export const staff: StaffMember[] = [
  { name: "Agus Yuniantoro", role: "Kepala Sekolah" },
  { name: "Tim Perpustakaan", role: "Kepala Perpustakaan" },
  { name: "Tim Laboratorium", role: "Kepala Laboratorium" },
  { name: "Tim Wakasek", role: "Wakil Kepala Sekolah" },
  { name: "Tim Kesiswaan", role: "Wakil Kepala Sekolah Bidang Kesiswaan" },
  { name: "Tim Program Keahlian", role: "Kepala Program Keahlian" },
  { name: "Tim OSIS", role: "Pembina OSIS" },
  { name: "Tim Ekstrakurikuler", role: "Pembina Ekstrakurikuler" },
  { name: "Tim Kurikulum", role: "Wakil Kepala Sekolah Bidang Kurikulum" },
  { name: "Tim Bendahara", role: "Bendahara BOS/BOP" },
];

export type NewsPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  author: string;
  tone: Tone;
  content: string[];
};

export const news: NewsPost[] = [
  {
    slug: "juara-lks-tingkat-kabupaten",
    title: "Siswa SMK Al Amin Raih Juara LKS Tingkat Kabupaten",
    excerpt:
      "Delegasi siswa berhasil membawa pulang gelar juara pada Lomba Kompetensi Siswa bidang teknologi dan perikanan tahun ini.",
    date: "2026-11-18",
    category: "Prestasi",
    author: "Humas Sekolah",
    tone: "emerald",
    content: [
      "Kabar membanggakan datang dari ajang Lomba Kompetensi Siswa (LKS) tingkat Kabupaten Garut. Delegasi SMK Al Amin berhasil menunjukkan kemampuan terbaiknya dan membawa pulang gelar juara pada beberapa bidang lomba.",
      "Persiapan dilakukan selama beberapa bulan bersama guru pembimbing. Siswa berlatih intensif, mulai dari penguatan teori, praktik di laboratorium, hingga simulasi lomba dengan penilaian layaknya juri sesungguhnya.",
      "Kepala sekolah menyampaikan apresiasi kepada seluruh siswa dan guru pembimbing. Menurutnya, prestasi ini menjadi bukti bahwa pembelajaran berbasis praktik yang konsisten mampu menghasilkan lulusan yang kompeten.",
      "Pencapaian ini diharapkan menjadi motivasi bagi siswa lain untuk terus belajar dan berkompetisi secara sehat, sekaligus memperkuat reputasi sekolah di tingkat kabupaten maupun provinsi.",
    ],
  },
  {
    slug: "ppdb-2027-2028-dibuka",
    title: "Pelaksanaan PPDB Tahun Ajaran 2027/2028 Resmi Dibuka",
    excerpt:
      "Pendaftaran peserta didik baru dibuka secara online maupun langsung di sekolah. Simak jadwal, syarat, dan alur pendaftarannya.",
    date: "2026-11-05",
    category: "PPDB",
    author: "Panitia PPDB",
    tone: "ocean",
    content: [
      "SMK Al Amin resmi membuka Penerimaan Peserta Didik Baru (PPDB) untuk tahun ajaran 2027/2028. Pendaftaran dapat dilakukan secara online melalui formulir yang tersedia maupun langsung di sekretariat sekolah.",
      "Calon peserta didik diharapkan menyiapkan dokumen seperti fotokopi ijazah atau surat keterangan lulus, kartu keluarga, akta kelahiran, dan pas foto terbaru. Seluruh berkas akan diverifikasi oleh panitia sebelum proses seleksi.",
      "Seleksi dilakukan dengan mempertimbangkan nilai rapor, prestasi akademik maupun non-akademik, serta minat dan bakat calon peserta didik pada program keahlian yang dipilih.",
      "Untuk informasi lebih lanjut, calon peserta didik dan orang tua dapat menghubungi panitia melalui kontak resmi sekolah pada jam kerja.",
    ],
  },
  {
    slug: "kunjungan-industri-balai-perikanan",
    title: "Kunjungan Industri ke Balai Perikanan Budidaya Air Tawar",
    excerpt:
      "Siswa program keahlian perikanan belajar langsung tentang teknik pembenihan dan pengelolaan kualitas air dari praktisi.",
    date: "2026-10-22",
    category: "Kegiatan",
    author: "Tim Perikanan",
    tone: "ocean",
    content: [
      "Siswa program keahlian Agribisnis Perikanan Air Tawar melaksanakan kunjungan industri ke balai perikanan budidaya air tawar. Kegiatan ini menjadi bagian dari pembelajaran berbasis proyek untuk mendekatkan siswa dengan dunia kerja nyata.",
      "Dalam kunjungan tersebut, siswa mendapatkan penjelasan mengenai proses pembenihan, pendederan, serta pengelolaan kualitas air. Praktisi juga mendemonstrasikan cara memilih induk ikan yang sehat dan menangani hama penyakit.",
      "Siswa terlihat antusias mengajukan pertanyaan dan mencatat setiap tahapan yang dijelaskan. Guru pendamping berharap pengalaman ini memperkuat pemahaman teori yang selama ini dipelajari di kelas.",
      "Sekolah berkomitmen terus menjalin kerja sama dengan dunia usaha dan dunia industri agar lulusan memiliki kompetensi yang relevan dengan kebutuhan pasar kerja.",
    ],
  },
  {
    slug: "peringatan-maulid-nabi-1448h",
    title: "Peringatan Maulid Nabi Muhammad SAW 1448 H",
    excerpt:
      "Civitas sekolah menggelar ceramah dan kegiatan seni islami sebagai bentuk pembinaan karakter siswa.",
    date: "2026-09-30",
    category: "Kegiatan",
    author: "Humas Sekolah",
    tone: "amber",
    content: [
      "SMK Al Amin menggelar peringatan Maulid Nabi Muhammad SAW 1448 H dengan rangkaian kegiatan yang khidmat. Acara dihadiri oleh siswa, guru, tenaga kependidikan, serta pengurus yayasan.",
      "Peringatan diawali dengan pembacaan ayat suci Al-Qur'an dan shalawat bersama, dilanjutkan dengan ceramah keagamaan yang mengangkat tema akhlak dan keteladanan Rasulullah.",
      "Selain ceramah, siswa juga menampilkan pertunjukan seni islami seperti hadroh dan pembacaan puisi. Kegiatan ini menjadi wadah bagi siswa untuk mengekspresikan kreativitas sekaligus memperkuat nilai-nilai karakter.",
      "Sekolah berharap peringatan maulid tidak hanya menjadi agenda seremonial, tetapi juga momentum untuk menumbuhkan kesadaran siswa dalam menerapkan akhlak mulia di kehidupan sehari-hari.",
    ],
  },
  {
    slug: "workshop-literasi-digital",
    title: "Workshop Literasi Digital untuk Siswa Kelas XII",
    excerpt:
      "Siswa dibekali kemampuan memanfaatkan teknologi secara produktif dan mengenali informasi yang menyesatkan.",
    date: "2026-09-12",
    category: "Kegiatan",
    author: "Tim TKJ",
    tone: "emerald",
    content: [
      "Siswa kelas XII mengikuti workshop literasi digital yang diselenggarakan di laboratorium komputer. Kegiatan ini bertujuan membekali siswa dengan kemampuan memanfaatkan teknologi secara produktif, aman, dan bertanggung jawab.",
      "Materi workshop mencakup keamanan akun, pengenalan berita bohong, etika bermedia sosial, serta pemanfaatan alat digital untuk belajar dan bekerja. Peserta juga mempraktikkan langsung cara memverifikasi informasi.",
      "Pemateri menekankan pentingnya jejak digital, terutama saat siswa mulai mencari pengalaman kerja atau melanjutkan pendidikan. Rekam jejak yang baik menjadi nilai tambah di mata perusahaan maupun kampus.",
      "Melalui kegiatan ini, sekolah berharap siswa menjadi pengguna teknologi yang cerdas dan tidak mudah terpengaruh informasi yang tidak dapat dipertanggungjawabkan kebenarannya.",
    ],
  },
  {
    slug: "pengumuman-libur-semester-ganjil",
    title: "Pengumuman Libur Semester Ganjil",
    excerpt:
      "Jadwal libur semester ganjil beserta informasi penting untuk siswa, orang tua, dan wali murid.",
    date: "2026-12-01",
    category: "Pengumuman",
    author: "Tata Usaha",
    tone: "slate",
    content: [
      "Sehubungan dengan berakhirnya kegiatan pembelajaran semester ganjil, sekolah menyampaikan jadwal libur semester kepada seluruh siswa dan orang tua/wali.",
      "Selama periode libur, siswa diimbau tetap menjaga kesehatan, mematuhi norma yang berlaku, dan memanfaatkan waktu untuk kegiatan yang bermanfaat. Orang tua/wali diharapkan ikut mengawasi aktivitas anak di rumah.",
      "Siswa yang memiliki tanggung jawab tugas atau remedial akan diinformasikan lebih lanjut oleh wali kelas. Pastikan untuk memantau pengumuman resmi sekolah agar tidak melewatkan informasi penting.",
      "Kegiatan belajar mengajar akan kembali dimulai sesuai kalender akademik yang berlaku. Terima kasih atas kerja sama seluruh pihak selama semester ganjil.",
    ],
  },
];

export function getPost(slug: string): NewsPost | undefined {
  return news.find((post) => post.slug === slug);
}

export function getRelatedPosts(slug: string, limit = 3): NewsPost[] {
  return news.filter((post) => post.slug !== slug).slice(0, limit);
}

export type GalleryItem = {
  id: string;
  title: string;
  category: string;
  tone: Tone;
  image?: string;
};

export const gallery: GalleryItem[] = [
  { id: "upacara-bendera", title: "Upacara Bendera Hari Senin", category: "Kegiatan Sekolah", tone: "emerald" },
  { id: "lab-komputer", title: "Praktik di Laboratorium Komputer", category: "Pembelajaran", tone: "ocean" },
  { id: "budidaya-ikan", title: "Praktik Budidaya Ikan Air Tawar", category: "Perikanan", tone: "ocean" },
  { id: "lab-akuntansi", title: "Praktik Administrasi Perkantoran", category: "Akuntansi", tone: "forest" },
  { id: "kunjungan-industri", title: "Kunjungan Industri Siswa", category: "Kegiatan Sekolah", tone: "forest" },
  { id: "pentas-seni", title: "Pentas Seni Akhir Tahun", category: "Kesiswaan", tone: "sunset" },
  { id: "gotong-royong", title: "Gotong Royong Bersih Lingkungan", category: "Kegiatan Sekolah", tone: "forest" },
  { id: "pelepasan-siswa", title: "Pelepasan Siswa Kelas XII", category: "Kesiswaan", tone: "slate" },
];

export type ValueItem = {
  title: string;
  description: string;
  icon: IconName;
};

export const values: ValueItem[] = [
  {
    title: "Berkarakter",
    description:
      "Menanamkan akhlak mulia, disiplin, dan tanggung jawab melalui pembiasaan sehari-hari.",
    icon: "award",
  },
  {
    title: "Kompeten",
    description:
      "Pembelajaran berbasis praktik yang selaras dengan kebutuhan dunia usaha dan dunia industri.",
    icon: "graduation",
  },
  {
    title: "Kolaboratif",
    description:
      "Membangun budaya kerja sama antara siswa, guru, orang tua, dan mitra industri.",
    icon: "users",
  },
  {
    title: "Adaptif",
    description:
      "Membekali siswa dengan kemampuan menyesuaikan diri terhadap perkembangan teknologi.",
    icon: "sparkles",
  },
];

export const profile = {
  summary:
    "SMK Al Amin merupakan lembaga pendidikan yang berkomitmen menghadirkan proses pembelajaran berkualitas, lingkungan yang aman dan nyaman, serta pembinaan karakter peserta didik secara berkelanjutan. Melalui dukungan tenaga pendidik yang profesional, fasilitas pembelajaran yang memadai, dan budaya sekolah yang positif, kami mendorong peserta didik tumbuh menjadi pribadi yang unggul, religius, kreatif, dan siap menghadapi masa depan.",
  history: [
    "SMK Al Amin Samarang berdiri sejak tahun 2009 di bawah naungan Yayasan Al Aminul Abror. Sekolah hadir sebagai jawaban atas kebutuhan masyarakat sekitar akan pendidikan menengah kejuruan yang terjangkau dan relevan dengan potensi daerah.",
    "Sejak awal berdiri, sekolah berfokus pada pengembangan kompetensi praktis yang dapat langsung diterapkan di dunia kerja. Program keahlian perikanan dipilih karena potensi budidaya air tawar yang cukup besar di wilayah Kabupaten Garut dan sekitarnya.",
    "Seiring berjalannya waktu, sekolah terus berbenah dalam hal sarana pembelajaran, kualitas tenaga pendidik, serta kerja sama dengan dunia usaha dan dunia industri. Berbagai prestasi dan kegiatan siswa menjadi bukti komitmen sekolah dalam mencetak lulusan yang kompeten dan berkarakter.",
  ],
  vision:
    "Menjadi sekolah menengah kejuruan yang unggul dalam kompetensi, berkarakter, dan mampu menghasilkan lulusan yang siap kerja serta berdaya saing di era digital.",
  missions: [
    "Menyelenggarakan pembelajaran berbasis praktik yang sesuai dengan kebutuhan dunia kerja.",
    "Meningkatkan kompetensi tenaga pendidik dan kependidikan secara berkelanjutan.",
    "Menanamkan nilai-nilai karakter, disiplin, dan tanggung jawab kepada seluruh siswa.",
    "Membangun kerja sama yang erat dengan dunia usaha, dunia industri, dan masyarakat.",
    "Mengembangkan sarana dan prasarana pembelajaran yang modern dan relevan.",
  ],
  structure: [
    { role: "Kepala Sekolah", name: "Agus Yuniantoro" },
    { role: "Wakil Kepala Bidang Kurikulum", name: "Tim Kurikulum" },
    { role: "Wakil Kepala Bidang Kesiswaan", name: "Tim Kesiswaan" },
    { role: "Wakil Kepala Bidang Sarana Prasarana", name: "Tim Sarana Prasarana" },
    { role: "Wakil Kepala Bidang Hubungan Industri", name: "Tim Hubungan Industri" },
    { role: "Kepala Tata Usaha", name: "Tim Tata Usaha" },
  ],
};

export type TimelineItem = {
  phase: string;
  date: string;
  description: string;
};

export const ppdb = {
  intro:
    "PPDB SMK Al Amin Samarang dibuka bagi lulusan SMP/MTs sederajat yang ingin mengembangkan kompetensi di bidang perikanan, teknologi, dan akuntansi. Proses pendaftaran dilakukan secara online maupun langsung di sekolah.",
  timeline: [
    {
      phase: "Pendaftaran",
      date: "05 November – 20 Desember 2026",
      description:
        "Pengisian formulir online atau pengambilan formulir langsung di sekretariat sekolah.",
    },
    {
      phase: "Verifikasi Berkas",
      date: "21 – 28 Desember 2026",
      description:
        "Panitia memeriksa kelengkapan dan keabsahan dokumen yang diunggah atau diserahkan.",
    },
    {
      phase: "Seleksi & Wawancara",
      date: "05 – 10 Januari 2027",
      description:
        "Seleksi nilai rapor, prestasi, minat bakat, serta wawancara calon peserta didik.",
    },
    {
      phase: "Pengumuman & Daftar Ulang",
      date: "15 Januari 2027",
      description:
        "Pengumuman hasil seleksi dan proses daftar ulang bagi peserta yang dinyatakan diterima.",
    },
  ] satisfies TimelineItem[],
  requirements: [
    "Fotokopi ijazah SMP/MTs atau surat keterangan lulus",
    "Fotokopi rapor semester 1–5",
    "Fotokopi kartu keluarga dan akta kelahiran",
    "Pas foto terbaru ukuran 3×4 sebanyak 3 lembar",
    "Salinan sertifikat prestasi (jika ada)",
    "Mengisi formulir pendaftaran yang telah disediakan",
  ],
  steps: [
    "Ambil atau unduh formulir pendaftaran.",
    "Lengkapi formulir dan siapkan seluruh dokumen persyaratan.",
    "Serahkan berkas ke panitia atau unggah melalui formulir online.",
    "Ikuti proses verifikasi, seleksi, dan wawancara sesuai jadwal.",
    "Cek pengumuman hasil seleksi dan lakukan daftar ulang jika diterima.",
  ],
};
