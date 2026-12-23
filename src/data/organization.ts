// Semua data kepimpinan dan operasi rasmi diambil daripada Panduan Pengurusan SMAAH 2026.
// Polisi privasi: Nombor telefon peribadi guru TIDAK dipaparkan di laman awam.

export const LEADERSHIP_TEAM = [
  { name: 'Zulkifli Bin Ab Kadir', role: 'Pengetua', group: 'Pentadbiran Tertinggi' },
  { name: 'Abu Pzize Bin Hassim', role: 'PK Pentadbiran & Kurikulum', group: 'Pentadbiran Tertinggi' },
  { name: 'Wan Harun Bin Wan Ali', role: 'PK Hal Ehwal Murid (HEM)', group: 'Pentadbiran Tertinggi' },
  { name: 'Mohd Nazri Bin Mukhtar@Awang', role: 'PK Kokurikulum', group: 'Pentadbiran Tertinggi' },
  { name: 'Aida Azura Binti Ali', role: 'GKMP Bahasa', group: 'Guru Kanan Mata Pelajaran' },
  { name: 'Muhammad Izzat Bin Mohd Nawi', role: 'GKMP Sains & Matematik', group: 'Guru Kanan Mata Pelajaran' },
  { name: 'Norkhamisa Binti Musa@Ahmad', role: 'GKMP Teknik & Vokasional', group: 'Guru Kanan Mata Pelajaran' },
  { name: 'Siti Salwa Binti Abu Bakar', role: 'GKMP Kemanusiaan', group: 'Guru Kanan Mata Pelajaran' },
  { name: 'Ahmad Shahi Bin Mohamad Shah', role: 'GKMP Pendidikan Islam', group: 'Guru Kanan Mata Pelajaran' },
  { name: 'Aisyah Binti Che Ismail', role: 'Guru Bimbingan & Kaunseling', group: 'Khidmat Sokongan' },
  { name: 'Azizah Binti Jaafar', role: 'Guru Cemerlang (Perpustakaan & Media)', group: 'Khidmat Sokongan' },
];

export const RELIEF_SCHEDULE = [
  {
    day: 'Isnin',
    supervisor: 'Muhammad Izzat Bin Mohd Nawi',
    committee: ['Zulkhairil Bin Zakaria', 'Fatanah Binti Md Jazi', 'Faizlan Bin Ibrahim'],
  },
  {
    day: 'Selasa',
    supervisor: 'Norkhamisa Binti Musa@Ahmad',
    committee: ['Siti Nur Aisyah Binti Mahd Nayai', 'Muhammad Alif Bin Muhamed', 'Siti Maysarah Binti Borhan'],
  },
  {
    day: 'Rabu',
    supervisor: 'Siti Salwa Binti Abu Bakar',
    committee: ['Siti Zakirah Binti Mohd Salleh', 'Sakinah Binti Mamat', 'Nurulsuhaida Binti Ramli'],
  },
  {
    day: 'Khamis',
    supervisor: 'Aida Azura Binti Ali',
    committee: ['Mariatun Qibtiah Binti Khalil Safri', 'Siti Anis Najihah Binti Mohd Shaiful Bahri', 'Muhammad Muzakkir Bin Mohd Mohtar'],
  },
  {
    day: 'Jumaat',
    supervisor: 'Ahmad Shahi Bin Mohamad Shah',
    committee: ['Siti Hajar Binti Abdul Rahim', 'Ain Atifah Binti Hamdan', 'Nurul Iza Idani Binti Ismail'],
  },
];

export const CLASS_TEACHERS = [
  { form: '1 Bukhari', teacher: 'Mariatun Qibtiah Binti Khalil Safri', assistant: 'Fatanah Binti Md. Jazi' },
  { form: '1 Muslim', teacher: 'Sakinah Binti Mamat', assistant: 'Nurulsuhaida Binti Ramli' },
  { form: '2 Bukhari', teacher: 'Siti Nur Aisyah Binti Mahd Nayai', assistant: 'Muhammad Izzat Bin Mohd Nawi' },
  { form: '2 Muslim', teacher: 'Siti Maysarah Binti Borhan', assistant: 'Siti Jaslina Binti Jaafar' },
  { form: '3 Bukhari', teacher: 'Siti Zakirah Binti Mohd Salleh', assistant: 'Siti Salwa Binti Abu Bakar' },
  { form: '3 Muslim', teacher: 'Nurul Iza Idani Binti Ismail', assistant: 'Muhammad Muzakkir Bin Mohd Mohtar' },
  { form: '4 Bukhari', teacher: 'Amirah Hakimah Binti Abdul Rahman', assistant: 'Muhammad Alif Bin Muhamed' },
  { form: '4 Muslim', teacher: 'Ain Atifah Binti Hamdan', assistant: 'Faizlan Bin Ibrahim' },
  { form: '5 Bukhari', teacher: 'Siti Hajar Binti Abdul Rahim', assistant: 'Aida Azura Binti Ali' },
  { form: '5 Muslim', teacher: 'Siti Anis Najihah Binti Mohd Saiful Bahri', assistant: 'Zulkhairil Bin Zakaria' },
];

export const HOSTEL_WARDENS = [
  { name: 'Mohamad Shahir Ashraf Bin Abd Razak', role: 'Ketua Warden', dorm: 'ASPURA (Dorm 6 - 10)' },
  { name: 'Faizlan Bin Ibrahim', role: 'Warden ASPURA', dorm: 'ASPURA (Dorm 1 - 4)' },
  { name: 'Nur Ain Binti Ab. Hamid', role: 'Setiausaha Asrama / Warden', dorm: 'ASPURI (Dorm 1 - 3)' },
  { name: 'Siti Jaslina Binti Jaafar', role: 'Warden ASPURI', dorm: 'ASPURI (Dorm 4 - 6)' },
  { name: 'Fatanah Binti Md Jazi', role: 'Pen. Setiausaha / Warden', dorm: 'ASPURI (Dorm 7 - 10)' },
  { name: 'Muhammad Shahir Bin Hamzah', role: 'Penyelia Asrama', dorm: 'Pengurusan Operasi Asrama' },
];

export const TEACHER_SOP_SUMMARY = [
  {
    title: 'Waktu Hadir & Punch Card',
    detail: 'Semua guru wajib tiba selewat-lewatnya 7:20 pagi (guru bertugas harian 7:15 pagi). Merakam kehadiran sendiri; rekod kehadiran ialah dokumen audit sekolah.',
  },
  {
    title: 'e-Kehadiran & Ketidakhadiran Murid',
    detail: 'Guru kelas/pembantu wajib mengemas kini e-Kehadiran APDM sebelum jam 10:00 pagi. Murid tidak hadir 3 hari berturut-turut atau 10 hari berselang sebulan perlu dihubungi secara bertulis.',
  },
  {
    title: 'Rekod Persediaan Mengajar (RPH)',
    detail: 'Semua guru wajib menghantar RPH setiap hari Jumaat melalui Google Drive untuk semakan pentadbir dan GKMP tanpa gagal.',
  },
  {
    title: 'Cuti Rehat Khas (CRK) & Tugas Luar',
    detail: 'Mohon CRK sekurang-kurangnya 3 hari awal dengan menemui Pengetua secara peribadi. Bagi tugas luar/mesyuarat, sediakan Minit Curai serta bahan tugasan kelas untuk guru ganti.',
  },
  {
    title: 'Etika Pemakaian Rasmi',
    detail: 'Perhimpunan rasmi: Baju korporat putih atau biru (Denim). Hari Khamis: Batik Malaysia. Hari Jumaat (lelaki): Baju Melayu. Perhimpunan kokurikulum: Pakaian uniform lengkap.',
  },
  {
    title: 'Pencerapan PdPc 2026',
    detail: 'Pencerapan PdPc & penyeliaan buku latihan murid dilaksanakan dalam dua fasa: Fasa 1 pada April 2026 dan Fasa 2 pada Julai/Ogos 2026.',
  },
];
