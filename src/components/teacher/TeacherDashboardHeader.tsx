import { Bell, Clock, FileCheck, SlidersHorizontal, UserCheck } from 'lucide-react';
import { useContent } from '../../context/ContentContext';
import { useMode } from '../../context/ModeContext';

export function TeacherDashboardHeader() {
  const { content } = useContent();
  const { user, requestAdminMode } = useMode();

  const teacherAnnouncements = content.announcements.filter(
    (a) => a.audience === 'all' || a.audience === 'teacher'
  );

  return (
    <section className="border-b border-[#D5DEC6] bg-[#243012] py-10 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-1 text-xs font-semibold text-[#CBE39E]">
              <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Mod Guru Aktif ({user?.email})
              {user?.isDemo && ' | Pratonton Demo'}
            </div>
            <h1 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Assalamualaikum, {user?.name || 'Warga Pendidik SMAAH'}
            </h1>
            <p className="mt-1.5 text-sm text-[#D6E0C9]">
              Hab Pengurusan Harian, Pautan Sistem KPM, Takwim 4 Sektor, dan Direktori Bilik Khas
              SMA Al-Hasanah 2026.
            </p>
          </div>

          {user?.isAdmin && (
            <button
              type="button"
              onClick={requestAdminMode}
              className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#B88A1E] px-5 text-sm font-bold text-white transition-colors hover:bg-[#9E7414]"
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              Buka Ruang Suntingan Admin
            </button>
          )}
        </div>

        {/* Peringatan Rutin Harian & Makluman Guru */}
        <div className="mt-7 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-white/15 bg-white/8 p-4">
            <p className="flex items-center gap-2 text-xs font-bold text-[#CBE39E]">
              <Clock className="h-4 w-4" aria-hidden="true" />
              Rutin Kehadiran &amp; APDM
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#E4ECDA]">
              Wajib tiba selewat-lewatnya <strong>7:20 pagi</strong> (guru bertugas 7:15 pagi).
              Kemas kini <strong>e-Kehadiran APDM</strong> sebelum jam <strong>10:00 pagi</strong>.
            </p>
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/8 p-4">
            <p className="flex items-center gap-2 text-xs font-bold text-[#CBE39E]">
              <FileCheck className="h-4 w-4" aria-hidden="true" />
              Penghantaran RPH &amp; Etika Pakaian
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#E4ECDA]">
              Hantar <strong>RPH ke Google Drive setiap Jumaat</strong>. Pakaian: Isnin Korporat
              Putih/Denim, Khamis Batik Malaysia, Jumaat Baju Melayu.
            </p>
          </div>

          <div className="rounded-2xl border border-[#B88A1E]/50 bg-[#352C10]/65 p-4">
            <p className="flex items-center gap-2 text-xs font-bold text-[#F3D27A]">
              <Bell className="h-4 w-4" aria-hidden="true" />
              Makluman Dalaman Terkini
            </p>
            {teacherAnnouncements.length > 0 ? (
              <div className="mt-1.5">
                <p className="text-xs font-bold text-white">{teacherAnnouncements[0].title}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-[#EBE5D1]">
                  {teacherAnnouncements[0].summary}
                </p>
              </div>
            ) : (
              <p className="mt-1.5 text-xs text-[#EBE5D1]">Tiada makluman khas buat masa ini.</p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
