import { ChevronDown, ChevronUp, Mail, MapPin, Music, Phone, ShieldAlert } from 'lucide-react';
import { useState } from 'react';
import { useContent } from '../../context/ContentContext';
import { LEADERSHIP_TEAM } from '../../data/organization';
import { PARENT_CHARTER, SCHOOL_ANTHEM, VISITOR_SOP } from '../../data/schoolInfo';

export function ContactLeadership() {
  const { content } = useContent();
  const [anthemOpen, setAnthemOpen] = useState(false);

  return (
    <section id="hubungi" className="scroll-mt-20 border-t border-[#E4E8DC] bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Barisan Kepimpinan Sekolah (Nama & Jawatan Sahaja) */}
          <div className="lg:col-span-7">
            <p className="text-xs font-bold tracking-wider text-[#5B8F12] uppercase">
              Pengurusan Sekolah 2026
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#182012] sm:text-3xl">
              Barisan Kepimpinan SMA Al-Hasanah
            </h2>
            <p className="mt-2 text-sm text-[#4F5B3E]">
              Bagi menjaga privasi warga pendidik, semua urusan rasmi ibu bapa dan waris disalurkan
              melalui Pejabat Pentadbiran Sekolah.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {LEADERSHIP_TEAM.map((person) => (
                <div
                  key={person.name}
                  className="rounded-xl border border-[#E4E8DC] bg-[#F9FAF5] px-4 py-3"
                >
                  <p className="text-xs font-bold text-[#5B8F12]">{person.role}</p>
                  <p className="mt-0.5 text-sm font-bold text-[#182012]">{person.name}</p>
                </div>
              ))}
            </div>

            {/* Accordion Lagu Sekolah */}
            <div className="mt-6 rounded-2xl border border-[#DCE2D2] bg-[#F9FAF5]">
              <button
                type="button"
                onClick={() => setAnthemOpen((v) => !v)}
                aria-expanded={anthemOpen}
                className="flex min-h-[52px] w-full items-center justify-between px-5 py-3 text-left"
              >
                <span className="flex items-center gap-2 text-sm font-bold text-[#182012]">
                  <Music className="h-4 w-4 text-[#5B8F12]" aria-hidden="true" />
                  Lagu Rasmi Sekolah: {SCHOOL_ANTHEM.title}
                </span>
                {anthemOpen ? (
                  <ChevronUp className="h-4 w-4 text-[#4F5B3E]" aria-hidden="true" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-[#4F5B3E]" aria-hidden="true" />
                )}
              </button>
              {anthemOpen && (
                <div className="border-t border-[#E4E8DC] px-5 py-4 text-sm text-[#2F3A1E]">
                  <div className="grid gap-4 sm:grid-cols-2">
                    {SCHOOL_ANTHEM.verses.map((verse, idx) => (
                      <p key={idx} className="leading-relaxed">
                        {verse.map((line) => (
                          <span key={line} className="block">
                            {line}
                          </span>
                        ))}
                      </p>
                    ))}
                  </div>
                  <p className="font-arabic mt-4 text-lg text-[#3D4A12]">
                    {SCHOOL_ANTHEM.arabicLine}
                  </p>
                  <p className="mt-2 text-xs text-[#556142]">{SCHOOL_ANTHEM.credit}</p>
                </div>
              )}
            </div>
          </div>

          {/* Hubungi Pejabat, Piagam & Prosedur Pelawat */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-[#D5DEC6] bg-[#243012] p-6 text-white">
              <h3 className="text-lg font-extrabold">Hubungi Pejabat Rasmi</h3>
              <div className="mt-4 space-y-3 text-sm text-[#DFE7D5]">
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A7D94C]" aria-hidden="true" />
                  <span>{content.profile.address}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#A7D94C]" aria-hidden="true" />
                  <a href={`tel:${content.profile.phone}`} className="font-semibold hover:underline">
                    Tel / Faks: {content.profile.phone}
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#A7D94C]" aria-hidden="true" />
                  <a
                    href={`mailto:${content.profile.email}`}
                    className="font-semibold hover:underline"
                  >
                    {content.profile.email}
                  </a>
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-[#DCE2D2] bg-[#F9FAF5] p-5">
              <h3 className="text-sm font-extrabold text-[#182012]">
                Piagam Pelanggan (Ibu Bapa &amp; Waris)
              </h3>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#3F4B2F]">
                {PARENT_CHARTER.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6DA617]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#E5D7AE] bg-[#FCF8EC] p-5">
              <h3 className="flex items-center gap-2 text-sm font-extrabold text-[#5E450A]">
                <ShieldAlert className="h-4 w-4 text-[#B88A1E]" aria-hidden="true" />
                Prosedur Pelawat &amp; Waris
              </h3>
              <ol className="mt-2.5 list-decimal space-y-1.5 pl-4 text-xs leading-relaxed text-[#574212]">
                {VISITOR_SOP.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
