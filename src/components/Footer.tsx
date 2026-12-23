import { Mail, MapPin, Phone } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { useMode } from '../context/ModeContext';

export function Footer() {
  const { content } = useContent();
  const { switchToParent, requestTeacherMode } = useMode();

  return (
    <footer className="border-t border-[#DCE2D2] bg-[#1E2612] text-[#E6ECE0]">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        {/* Identiti */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <img
              src="/images/logo-smaah.png"
              alt="Lencana SMA Al-Hasanah"
              width={48}
              height={48}
              className="h-12 w-12 rounded-lg bg-white/95 p-1 object-contain"
            />
            <div>
              <p className="font-arabic text-base text-[#D7E6B5]">{content.profile.arabicName}</p>
              <p className="text-sm font-bold text-white">{content.profile.name}</p>
            </div>
          </div>
          <p className="text-xs leading-relaxed text-[#C2CCB4]">
            {content.profile.motto}. {content.profile.slogan}
          </p>
        </div>

        {/* Perhubungan Rasmi */}
        <div className="space-y-2.5 text-sm">
          <h3 className="text-xs font-bold tracking-wider text-[#B6CC88] uppercase">
            Pejabat Pentadbiran
          </h3>
          <p className="flex items-start gap-2 text-xs leading-relaxed text-[#D8E0CE]">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#97C446]" aria-hidden="true" />
            <span>{content.profile.address}</span>
          </p>
          <p className="flex items-center gap-2 text-xs text-[#D8E0CE]">
            <Phone className="h-4 w-4 shrink-0 text-[#97C446]" aria-hidden="true" />
            <a href={`tel:${content.profile.phone}`} className="hover:text-white hover:underline">
              Tel / Faks: {content.profile.phone}
            </a>
          </p>
          <p className="flex items-center gap-2 text-xs text-[#D8E0CE]">
            <Mail className="h-4 w-4 shrink-0 text-[#97C446]" aria-hidden="true" />
            <a href={`mailto:${content.profile.email}`} className="hover:text-white hover:underline">
              {content.profile.email}
            </a>
          </p>
        </div>

        {/* Akses Portal */}
        <div className="space-y-2.5 text-xs">
          <h3 className="text-xs font-bold tracking-wider text-[#B6CC88] uppercase">
            Mod Portal Rasmi
          </h3>
          <div className="flex flex-wrap gap-2 pt-1">
            <button
              type="button"
              onClick={switchToParent}
              className="min-h-[40px] rounded-xl border border-[#43522A] bg-[#2B3619] px-3.5 font-semibold text-white hover:bg-[#3A4822]"
            >
              Mod Ibu Bapa
            </button>
            <button
              type="button"
              onClick={requestTeacherMode}
              className="min-h-[40px] rounded-xl border border-[#6C823E] bg-[#3D4A12] px-3.5 font-semibold text-white hover:bg-[#4F6018]"
            >
              Mod Guru (ID DELIMa)
            </button>
          </div>
          <p className="pt-2 text-[11px] text-[#9EA98F]">
            Sumber rujukan rasmi: Buku Panduan Pengurusan SMA Al-Hasanah 2026 (Kod Sekolah:{' '}
            {content.profile.schoolCode}).
          </p>
        </div>
      </div>
    </footer>
  );
}
