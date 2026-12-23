# LANDING-PAGE-SMAAH

Portal rasmi dwi-mod (**Mod Ibu Bapa** & **Mod Guru ID DELIMa**) untuk **Sekolah Menengah Agama Al-Hasanah (SABK), Felda Keratong 1, 26900 Bandar Tun Abdul Razak, Rompin, Pahang**.

## Ciri Utama
- **Mod Ibu Bapa (Awam)**: Profil rasmi, visi & misi, waktu persekolahan, kurikulum KBD/Tahfiz/KPM, kokurikulum, galeri foto teroptimum, dan hubungan pejabat rasmi.
- **Peta 3D Interaktif**: Peta kampus 3D interaktif dengan sokongan skrin penuh, rujukan peta dron 2D, dan direktori penyelaras bilik khas (Mod Guru).
- **Takwim 2026 Interaktif**: Paparan grid kalendar bulanan (Isnin hingga Ahad) dengan eksport terus ke **Google Calendar** dan **Apple Calendar / Outlook (`.ics`)**.
- **Mod Guru (ID DELIMa `@moe-dl.edu.my`)**: Hab pautan pantas KPM & sekolah, takwim 4 sektor, jadual guru ganti, guru kelas, warden asrama, dan SOP pentadbiran am.
- **Ruang Suntingan Admin (CMS) & Backend Supabase**: Pengurusan pengumuman, profil, takwim, pautan, bangunan 3D, galeri, dan akses admin dengan penyegerakan awan **Supabase PostgreSQL + Realtime + Auth**.

## Pembangunan Tempatan
```bash
npm install
cp .env.example .env
npm run dev
```

## Konfigurasi Supabase
1. Jalankan `supabase/schema.sql` di **Supabase SQL Editor**.
2. Aktifkan penyedia **Google** di **Supabase Authentication**.
3. Masukkan `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY` dalam `.env`.
