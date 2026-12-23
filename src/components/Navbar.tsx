import { Menu, ShieldCheck, SlidersHorizontal, UserCheck, Users, X } from 'lucide-react';
import { useState } from 'react';
import { useContent } from '../context/ContentContext';
import { useMode } from '../context/ModeContext';

export function Navbar() {
  const { content } = useContent();
  const {
    mode,
    user,
    switchToParent,
    requestTeacherMode,
    requestAdminMode,
    logout,
  } = useMode();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks =
    mode === 'parent'
      ? [
          { href: '#profil', label: 'Profil & Waktu' },
          { href: '#program', label: 'Akademik & Koku' },
          { href: '#peta-3d', label: 'Peta 3D' },
          { href: '#takwim', label: 'Takwim 2026' },
          { href: '#galeri', label: 'Galeri' },
          { href: '#hubungi', label: 'Hubungi' },
        ]
      : mode === 'teacher'
        ? [
            { href: '#hab-portal', label: 'Pautan KPM' },
            { href: '#takwim-guru', label: 'Takwim 4 Sektor' },
            { href: '#peta-3d', label: 'Peta Bilik Khas 3D' },
            { href: '#operasi-guru', label: 'Rujukan Operasi' },
          ]
        : [];

  return (
    <header className="sticky top-0 z-40 border-b border-[#E4E8DC] bg-[#F9FAF5]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Identiti Rasmi Sekolah */}
        <a
          href={mode === 'parent' ? '#atas' : mode === 'teacher' ? '#hab-portal' : '#'}
          onClick={(e) => {
            if (mode === 'admin') {
              e.preventDefault();
              switchToParent();
            }
          }}
          className="flex min-w-0 items-center gap-3"
        >
          <img
            src="/images/logo-smaah.png"
            alt="Lencana rasmi SMA Al-Hasanah"
            width={44}
            height={44}
            className="h-11 w-11 shrink-0 object-contain"
          />
          <div className="min-w-0">
            <p className="truncate text-sm font-extrabold tracking-tight text-[#2A350B] sm:text-base">
              {content.profile.shortName}
            </p>
            <p className="truncate text-xs text-[#4F5B3E]">
              SABK Pahang | Kod {content.profile.schoolCode}
            </p>
          </div>
        </a>

        {/* Pautan Navigasi Desktop */}
        {navLinks.length > 0 && (
          <nav aria-label="Navigasi utama" className="hidden items-center gap-1 lg:flex">
            {navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#2F3A1E] transition-colors hover:bg-[#EDF2E2] hover:text-[#182012]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}

        {/* Suis Dwi-Mod & Ruang Admin */}
        <div className="hidden items-center gap-2 md:flex">
          <div
            role="group"
            aria-label="Pilihan mod portal"
            className="inline-flex rounded-xl border border-[#D5DEC6] bg-[#EDF2E2] p-1"
          >
            <button
              type="button"
              onClick={switchToParent}
              aria-pressed={mode === 'parent'}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                mode === 'parent'
                  ? 'bg-[#3D4A12] text-white shadow-xs'
                  : 'text-[#34401C] hover:bg-white/70'
              }`}
            >
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              Ibu Bapa
            </button>
            <button
              type="button"
              onClick={requestTeacherMode}
              aria-pressed={mode === 'teacher'}
              className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                mode === 'teacher'
                  ? 'bg-[#3D4A12] text-white shadow-xs'
                  : 'text-[#34401C] hover:bg-white/70'
              }`}
            >
              {user ? (
                <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              Guru (DELIMa)
            </button>
          </div>

          {user?.isAdmin && (
            <button
              type="button"
              onClick={requestAdminMode}
              aria-pressed={mode === 'admin'}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                mode === 'admin'
                  ? 'border-[#9E7414] bg-[#B88A1E] text-white'
                  : 'border-[#D9C796] bg-[#FCF7E8] text-[#6B4E08] hover:bg-[#F7ECCB]'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              Ruang Admin
            </button>
          )}

          {user && (
            <button
              type="button"
              onClick={logout}
              className="min-h-[40px] rounded-xl border border-[#DCE2D2] bg-white px-3 py-2 text-xs font-semibold text-[#4B553A] transition-colors hover:bg-[#F3F5EE]"
            >
              Log Keluar
            </button>
          )}
        </div>

        {/* Butang Menu Mudah Alih */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#DCE2D2] bg-white text-[#2A350B] md:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Menu Mudah Alih */}
      {mobileOpen && (
        <div className="border-t border-[#E4E8DC] bg-white px-4 py-4 md:hidden">
          <div className="mb-3 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                switchToParent();
                setMobileOpen(false);
              }}
              className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border px-3 text-sm font-semibold ${
                mode === 'parent'
                  ? 'border-[#3D4A12] bg-[#3D4A12] text-white'
                  : 'border-[#DCE2D2] bg-[#F9FAF5] text-[#2A350B]'
              }`}
            >
              <Users className="h-4 w-4" aria-hidden="true" />
              Ibu Bapa
            </button>
            <button
              type="button"
              onClick={() => {
                requestTeacherMode();
                setMobileOpen(false);
              }}
              className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border px-3 text-sm font-semibold ${
                mode === 'teacher'
                  ? 'border-[#3D4A12] bg-[#3D4A12] text-white'
                  : 'border-[#DCE2D2] bg-[#F9FAF5] text-[#2A350B]'
              }`}
            >
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              Guru (DELIMa)
            </button>
          </div>

          {user?.isAdmin && (
            <button
              type="button"
              onClick={() => {
                requestAdminMode();
                setMobileOpen(false);
              }}
              className="mb-3 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#D9C796] bg-[#FCF7E8] px-3 text-sm font-semibold text-[#6B4E08]"
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              Buka Ruang Suntingan Admin
            </button>
          )}

          {navLinks.length > 0 && (
            <nav aria-label="Navigasi mudah alih" className="flex flex-col gap-1">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium text-[#2A350B] hover:bg-[#F1F4E8]"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          )}

          {user && (
            <div className="mt-3 flex items-center justify-between border-t border-[#E4E8DC] pt-3">
              <div className="min-w-0 pr-2">
                <p className="truncate text-xs font-semibold text-[#2A350B]">{user.name}</p>
                <p className="truncate text-xs text-[#556142]">{user.email}</p>
              </div>
              <button
                type="button"
                onClick={() => {
                  logout();
                  setMobileOpen(false);
                }}
                className="min-h-[40px] shrink-0 rounded-lg border border-[#DCE2D2] px-3 text-xs font-semibold text-[#3D4A12]"
              >
                Log Keluar
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
