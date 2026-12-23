import { Bell, Calendar, Compass, Phone } from 'lucide-react';
import { useContent } from '../../context/ContentContext';

export function HeroSection() {
  const { content } = useContent();
  const parentAnnouncements = content.announcements.filter(
    (a) => a.audience === 'all' || a.audience === 'parent'
  );

  return (
    <section id="atas" className="relative overflow-hidden bg-[#1D2610] text-white">
      <div className="absolute inset-0">
        <img
          src="/images/dron-1.jpg"
          alt="Pemandangan udara aktiviti kokurikulum di gelanggang SMA Al-Hasanah"
          width={1600}
          height={1200}
          fetchPriority="high"
          className="h-full w-full object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#182012]/95 via-[#1E2A12]/88 to-[#253314]/72" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="font-arabic text-2xl text-[#D6E7B0] sm:text-3xl">
              {content.profile.arabicName}
            </p>
            <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-5xl sm:leading-[1.12]">
              {content.profile.name}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#E3EAD9] sm:text-lg">
              {content.profile.motto}. Membina generasi rabbani yang seimbang dalam Kurikulum
              Bersepadu Dini (KBD), Tahfiz, akademik kebangsaan, serta sahsiah berteraskan nilai
              Islam di Bandar Tun Abdul Razak, Pahang.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#peta-3d"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#6DA617] px-5 py-2.5 text-sm font-bold text-[#101707] transition-colors hover:bg-[#7BB81E]"
              >
                <Compass className="h-4 w-4" aria-hidden="true" />
                Terokai Peta Kampus 3D
              </a>
              <a
                href="#takwim"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                Semak Takwim 2026
              </a>
              <a
                href={`tel:${content.profile.phone}`}
                className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-white/20 px-4 py-2.5 text-sm font-medium text-[#E6ECE0] transition-colors hover:bg-white/10"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Pejabat: {content.profile.phone}
              </a>
            </div>
          </div>

          {/* Panel Pengumuman Rasmi Terkini */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/15 bg-[#161E0D]/88 p-5 shadow-lg">
              <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-3">
                <h2 className="flex items-center gap-2 text-sm font-bold text-[#D9EAAD]">
                  <Bell className="h-4 w-4 text-[#9ED144]" aria-hidden="true" />
                  Makluman Rasmi Waris &amp; Pelawat
                </h2>
                <span className="text-xs font-medium text-[#B5C3A2]">
                  {content.profile.slogan}
                </span>
              </div>

              {parentAnnouncements.length === 0 ? (
                <p className="py-4 text-xs text-[#C4CEB8]">
                  Tiada pengumuman terkini buat masa ini.
                </p>
              ) : (
                <ul className="space-y-3">
                  {parentAnnouncements.slice(0, 3).map((item) => (
                    <li
                      key={item.id}
                      className="rounded-xl border border-white/10 bg-white/5 p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-semibold text-[#C6DB9B]">
                          {item.date}
                        </span>
                        {item.priority === 'important' && (
                          <span className="rounded bg-[#B88A1E] px-2 py-0.5 text-[10px] font-bold text-white">
                            Penting
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-sm font-bold text-white">{item.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#D7E0CC]">
                        {item.summary}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
