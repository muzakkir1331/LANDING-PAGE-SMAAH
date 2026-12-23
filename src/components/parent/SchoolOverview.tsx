import { BookOpen, Clock, Trophy } from 'lucide-react';
import { useContent } from '../../context/ContentContext';
import {
  ACADEMIC_STREAMS,
  COCURRICULUM_LIST,
  SCHOOL_HOURS,
} from '../../data/schoolInfo';

export function SchoolOverview() {
  const { content } = useContent();

  return (
    <>
      {/* Profil, Visi, Misi & Waktu Persekolahan */}
      <section id="profil" className="scroll-mt-20 border-b border-[#E4E8DC] bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Kiri: Visi, Misi & Kata Alu-aluan */}
            <div className="space-y-6 lg:col-span-7">
              <div>
                <p className="text-xs font-bold tracking-wider text-[#5B8F12] uppercase">
                  Hala Tuju Institusi
                </p>
                <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#182012] sm:text-3xl">
                  Visi, Misi &amp; Amanat Pengetua 2026
                </h2>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#DCE2D2] bg-[#F9FAF5] p-5">
                  <h3 className="text-xs font-bold tracking-wider text-[#3D4A12] uppercase">
                    Visi Sekolah
                  </h3>
                  <p className="mt-2 text-base font-bold leading-snug text-[#182012]">
                    {content.profile.vision}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#DCE2D2] bg-[#F9FAF5] p-5">
                  <h3 className="text-xs font-bold tracking-wider text-[#3D4A12] uppercase">
                    Misi Sekolah
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#2F3A1E]">
                    {content.profile.mission}
                  </p>
                </div>
              </div>

              <blockquote className="rounded-2xl border border-[#DCE6C8] bg-[#F4F8EC] p-6">
                <p className="text-sm leading-relaxed text-[#253015]">
                  &ldquo;{content.profile.principalMessage}&rdquo;
                </p>
                <footer className="mt-3 text-xs font-bold text-[#3D4A12]">
                  {content.profile.principalName}, Pengetua SMA Al-Hasanah
                </footer>
              </blockquote>
            </div>

            {/* Kanan: Jadual Waktu Persekolahan */}
            <div className="lg:col-span-5">
              <div className="h-full rounded-2xl border border-[#D5DEC6] bg-[#F9FAF5] p-6">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#3D4A12] text-white">
                    <Clock className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold text-[#182012]">
                      Waktu Persekolahan Rasmi
                    </h3>
                    <p className="text-xs text-[#556142]">Kumpulan B (Negeri Pahang)</p>
                  </div>
                </div>

                <div className="mt-5 divide-y divide-[#E4E8DC]">
                  {SCHOOL_HOURS.map((row) => (
                    <div key={row.days} className="py-3.5 first:pt-0 last:pb-0">
                      <p className="text-sm font-bold text-[#182012]">{row.days}</p>
                      <p className="mt-0.5 text-sm font-semibold text-[#5B8F12]">{row.time}</p>
                      <p className="mt-0.5 text-xs text-[#556142]">{row.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Akademik (KBD/Tahfiz/KPM) & Kokurikulum */}
      <section id="program" className="scroll-mt-20 border-b border-[#E4E8DC] bg-[#F9FAF5] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 max-w-2xl">
            <p className="text-xs font-bold tracking-wider text-[#5B8F12] uppercase">
              Kurikulum &amp; Pembangunan Bakat
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#182012] sm:text-3xl">
              Pendidikan Bersepadu Dini, Tahfiz &amp; Kokurikulum
            </h2>
          </div>

          {/* Aliran Akademik */}
          <div className="mb-10 grid gap-5 md:grid-cols-3">
            {ACADEMIC_STREAMS.map((stream) => (
              <div
                key={stream.title}
                className="rounded-2xl border border-[#DCE2D2] bg-white p-6"
              >
                <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#EDF2E2] text-[#3D4A12]">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="text-base font-extrabold text-[#182012]">{stream.title}</h3>
                <ul className="mt-3 space-y-1.5 text-sm text-[#3F4B2F]">
                  {stream.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6DA617]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Kokurikulum & 4 Rumah Sukan */}
          <div className="rounded-2xl border border-[#D5DEC6] bg-white p-6 sm:p-8">
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2.5">
                <Trophy className="h-5 w-5 text-[#B88A1E]" aria-hidden="true" />
                <h3 className="text-lg font-extrabold text-[#182012]">
                  Unit Kokurikulum &amp; Rumah Sukan SMAAH
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {COCURRICULUM_LIST.houses.map((house) => (
                  <span
                    key={house.name}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E4E8DC] bg-[#F9FAF5] px-2.5 py-1 text-xs font-bold text-[#182012]"
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: house.hex }}
                      aria-hidden="true"
                    />
                    {house.name} ({house.color})
                  </span>
                ))}
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              <div>
                <h4 className="text-xs font-bold tracking-wider text-[#3D4A12] uppercase">
                  Badan Beruniform (4 Unit)
                </h4>
                <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm text-[#3F4B2F] marker:text-[#6DA617]">
                  {COCURRICULUM_LIST.uniform.map((u) => (
                    <li key={u}>{u}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-bold tracking-wider text-[#3D4A12] uppercase">
                  Kelab &amp; Persatuan (7 Unit)
                </h4>
                <ul className="mt-2.5 list-disc space-y-1.5 pl-5 text-sm text-[#3F4B2F] marker:text-[#6DA617]">
                  {COCURRICULUM_LIST.clubs.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="text-xs font-bold tracking-wider text-[#3D4A12] uppercase">
                  Sukan &amp; Permainan (12 Acara)
                </h4>
                <ul className="mt-2.5 grid list-disc grid-cols-2 gap-x-4 gap-y-1.5 pl-5 text-sm text-[#3F4B2F] marker:text-[#6DA617]">
                  {COCURRICULUM_LIST.sports.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
