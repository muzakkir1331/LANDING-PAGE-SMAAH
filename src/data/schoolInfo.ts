import type { AnnouncementItem, SchoolProfile } from '../types/content';

export const DEFAULT_SCHOOL_PROFILE: SchoolProfile = {
  name: 'Sekolah Menengah Agama Al-Hasanah (SABK)',
  shortName: 'SMA Al-Hasanah',
  arabicName: 'المدرسة الثانوية الدينية الحسنة',
  schoolCode: 'CFT8001',
  address: 'Felda Keratong 1, 26900 Bandar Tun Abdul Razak, Rompin, Pahang Darul Makmur',
  phone: '09-4458088',
  fax: '09-4458088',
  email: 'cft8001@moe.edu.my',
  altEmail: 'cft8001.smahasanah@gmail.com',
  blogUrl: 'https://hemalhasanah.blogspot.my',
  motto: 'Melahirkan Generasi Ulama',
  slogan: '#alhasanah_dihatiku',
  vision: 'Pendidikan Berkualiti Insan Terdidik Negara Sejahtera',
  mission:
    'Melestarikan Pendidikan Berkualiti untuk Membangunkan Potensi Individu Bagi Memenuhi Aspirasi Negara',
  principalName: 'Zulkifli Bin Ab Kadir',
  principalMessage:
    'Tahun 2026 menuntut kesabaran dan kesepakatan seluruh warga SMA Al-Hasanah untuk terus mendidik, membimbing, dan memimpin anak-anak ke arah kecemerlangan duniawi dan ukhrawi. Terapkan nilai kasih sayang, semangat kerja sepasukan, serta amalkan ungkapan "Mendidik Adalah Ibadah dan Ladang Pahala" sebagai asas melaksanakan amanah.',
};

export const DEFAULT_ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 'ann-1',
    title: 'Pendaftaran Pelajar Sekolah, Asrama & Agihan Buku Teks 2026',
    summary:
      'Pendaftaran pelajar baharu dan asrama serta bayaran yuran dijalankan pada 11 Januari 2026. Penggal 1 Kumpulan B bermula 12 Januari 2026.',
    date: '11 Jan 2026',
    audience: 'parent',
    priority: 'important',
  },
  {
    id: 'ann-2',
    title: 'Ambilan Tingkatan 1 Sesi 2027',
    summary:
      'Iklan ambilan dibuka mulai 10 Ogos 2026, Temu Uji pada 10 Oktober 2026, dan keputusan diumumkan pada 26 Oktober 2026.',
    date: 'Ogos - Okt 2026',
    audience: 'parent',
    priority: 'normal',
  },
  {
    id: 'ann-3',
    title: 'Peringatan Rutin Guru: e-Kehadiran & Rekod Mengajar (RPH)',
    summary:
      'Guru wajib tiba selewat-lewatnya 7:20 pagi. e-Kehadiran APDM dikemas kini sebelum 10:00 pagi dan RPH dihantar ke Google Drive setiap hari Jumaat.',
    date: 'Rutin Mingguan 2026',
    audience: 'teacher',
    priority: 'important',
  },
];

export const SCHOOL_HOURS = [
  {
    days: 'Isnin, Selasa & Khamis',
    time: '7:30 pagi hingga 2:30 petang',
    note: 'Sesi PdPc rasmi mengikut jadual waktu',
  },
  {
    days: 'Rabu (Hari Kokurikulum)',
    time: '7:30 pagi hingga 4:00 petang',
    note: 'Termasuk aktiviti Unit Beruniform, Kelab & Sukan',
  },
  {
    days: 'Jumaat',
    time: '7:30 pagi hingga 12:30 tengah hari',
    note: 'Termasuk Solat Hajat, Mentor Mentee & program SUMUR',
  },
];

export const SCHOOL_TERMS_2026 = [
  { label: 'Penggal 1 (Sesi Awal)', range: '12 Jan 2026 - 20 Mac 2026', duration: '10 minggu (43 hari)' },
  { label: 'Cuti Penggal 1 & Aidilfitri', range: '21 Mac 2026 - 29 Mac 2026', duration: '1 minggu (9 hari)' },
  { label: 'Penggal 1 (Sesi Kedua)', range: '30 Mac 2026 - 22 Mei 2026', duration: '8 minggu (39 hari)' },
  { label: 'Cuti Pertengahan Tahun & Aidiladha', range: '23 Mei 2026 - 7 Jun 2026', duration: '2 minggu (16 hari)' },
  { label: 'Penggal 2 (Sesi Awal)', range: '8 Jun 2026 - 28 Ogos 2026', duration: '12 minggu (58 hari)' },
  { label: 'Cuti Penggal 2', range: '29 Ogos 2026 - 6 Sep 2026', duration: '1 minggu (9 hari)' },
  { label: 'Penggal 2 (Sesi Akhir)', range: '7 Sep 2026 - 4 Dis 2026', duration: '13 minggu (62 hari)' },
  { label: 'Cuti Akhir Persekolahan', range: '5 Dis 2026 - 31 Dis 2026', duration: '4 minggu (27 hari)' },
];

export const PARENT_CHARTER = [
  'Ibu bapa dan waris yang berurusan dengan sekolah akan dilayan secara adil dan mesra.',
  'Setiap aduan akan disiasat dan maklum balas diberikan dalam tempoh 14 hari bekerja.',
  'Setiap usul serta cadangan yang munasabah akan dipertimbangkan oleh pihak sekolah.',
];

export const VISITOR_SOP = [
  'Semua pelawat dan ibu bapa wajib melapor diri di Pondok Keselamatan bagi mendapatkan Pas Pelawat.',
  'Pelawat hendaklah berurusan di Pejabat Sekolah dan menemui Pengetua atau Penolong Kanan bertugas.',
  'Pas Pelawat perlu sentiasa dipamerkan sepanjang berada di dalam kawasan sekolah.',
];

export const ACADEMIC_STREAMS = [
  {
    title: 'Kurikulum Bersepadu Dini (KBD)',
    items: ['Lughah Al-Arabiah Al-Muasirah (LAM)', 'Usuluddin', 'Syariah', 'Manahij Al-Ulum Al-Islamiah', 'Adab wal Balaghah'],
  },
  {
    title: 'Tahfiz & Kelas Kemahiran Al-Quran (KKQ)',
    items: ['Program Tahfiz Al-Quran', 'Kelas Kemahiran Al-Quran (KKQ)', 'Bimbingan Guru Al-Quran & Fardhu Ain', 'Surau Al-Qudwah & Program SUMUR'],
  },
  {
    title: 'Kurikulum Kebangsaan (KPM)',
    items: ['Bahasa Melayu & Bahasa Inggeris', 'Sains & Matematik', 'Sejarah, Geografi, PSV & PJPK', 'Reka Bentuk & Teknologi (RBT) & Perniagaan'],
  },
];

export const COCURRICULUM_LIST = {
  uniform: ['Kadet Remaja Sekolah (KRS)', 'Kadet Pertahanan Awam (KASPA)', 'Pergerakan Puteri Islam Malaysia (PPIM)', 'Persekutuan Pengakap Malaysia'],
  clubs: ['Kelab Bahasa', 'Kelab Pengguna Sekolah', 'Kelab Rukun Negara', 'Kelab Kerjaya', 'Kelab Pencegahan Jenayah', 'Kelab STEM', 'Kelab Multimedia & Fotografi'],
  sports: ['Bola Sepak', 'Bola Tampar', 'Ping Pong', 'Badminton', 'Sepak Takraw', 'Bola Jaring', 'Petanque', 'Catur', 'Bola Baling', 'Silat', 'Memanah', 'Taekwondo'],
  houses: [
    { name: 'Al-Walid', color: 'Merah', hex: '#B91C1C' },
    { name: 'Al-Hanzalah', color: 'Hijau', hex: '#15803D' },
    { name: 'Al-Fateh', color: 'Biru', hex: '#1D4ED8' },
    { name: 'Al-Ayubi', color: 'Kuning', hex: '#CA8A04' },
  ],
};

export const SCHOOL_ANTHEM = {
  title: 'Ummah Berhemah',
  credit: 'Ciptaan Asal 2006: Ustaz Abu Pzize bin Hassim | Gubahan Semula 2016: Patrik Khamis & Hj. Wan Jamaludin bin Wan Bidin',
  verses: [
    [
      'Di sini kami mulakan langkah',
      'Bersama membina ummah berhemah',
      'Berilmu beramal hidup bertakwa',
      'Teguh bersatu takkan bergoyah',
      'Menuju redha Allah.',
    ],
    [
      'Islam tetap bersinar megah',
      'SMA al-Hasanah kian gagah',
      'Melakar ummah pintar berhikmah',
      'Hidup sempurna dunia akhirat.',
    ],
  ],
  arabicLine: 'نبي الله شفيع الله ، كتاب الله كلام الله',
};
