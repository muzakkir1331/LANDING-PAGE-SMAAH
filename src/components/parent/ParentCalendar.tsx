import { CalendarDays, ChevronDown, ChevronUp } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useContent } from '../../context/ContentContext';
import { SCHOOL_TERMS_2026 } from '../../data/schoolInfo';
import type { CalendarCategory } from '../../types/content';
import { InteractiveCalendar } from '../InteractiveCalendar';

const PARENT_FILTERS: Array<{ key: 'semua' | CalendarCategory; label: string }> = [
  { key: 'semua', label: 'Semua Acara Waris' },
  { key: 'asrama', label: 'Balik Bermalam & Outing' },
  { key: 'cuti', label: 'Cuti Penggal & Umum' },
  { key: 'peperiksaan', label: 'Peperiksaan & Pelaporan' },
  { key: 'kokurikulum', label: 'Kokurikulum & Sukan' },
];

export function ParentCalendar() {
  const { content } = useContent();
  const [category, setCategory] = useState<'semua' | CalendarCategory>('semua');
  const [showTerms, setShowTerms] = useState(false);

  const visibleEvents = useMemo(() => {
    return content.calendarEvents
      .filter((ev) => ev.audience === 'all' || ev.audience === 'parent')
      .filter((ev) => (category === 'semua' ? true : ev.category === category));
  }, [content.calendarEvents, category]);

  return (
    <section id="takwim" className="scroll-mt-20 border-y border-[#E4E8DC] bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-bold tracking-wider text-[#5B8F12] uppercase">
              Kalendar Rasmi 2026
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#182012] sm:text-3xl">
              Takwim Ibu Bapa, Asrama &amp; Peperiksaan 2026
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[#4F5B3E]">
              Klik mana-mana tarikh pada kalendar untuk melihat acara dan terus simpan ke aplikasi{' '}
              <strong>Google Calendar</strong>, <strong>Apple Calendar</strong>, atau{' '}
              <strong>Outlook (.ics)</strong>.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowTerms((v) => !v)}
            aria-expanded={showTerms}
            className="inline-flex min-h-[42px] shrink-0 items-center gap-2 rounded-xl border border-[#D4DCC7] bg-[#F9FAF5] px-4 text-xs font-bold text-[#2A350B] hover:bg-[#EDF2E2]"
          >
            <CalendarDays className="h-4 w-4 text-[#5B8F12]" aria-hidden="true" />
            Jadual Penggal Persekolahan 2026
            {showTerms ? (
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Ringkasan Penggal Persekolahan dalam bentuk bullet point */}
        {showTerms && (
          <div className="mb-6 rounded-2xl border border-[#DCE2D2] bg-[#F9FAF5] p-5">
            <h3 className="mb-3 text-xs font-extrabold tracking-wider text-[#3D4A12] uppercase">
              Ringkasan Penggal Persekolahan 2026 (Kumpulan B - Pahang)
            </h3>
            <ul className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
              {SCHOOL_TERMS_2026.map((term) => (
                <li
                  key={term.label}
                  className="flex items-start gap-2 rounded-xl border border-[#E4E8DC] bg-white p-3.5"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#6DA617]"
                  />
                  <div>
                    <p className="text-xs font-bold text-[#3D4A12]">{term.label}</p>
                    <p className="mt-0.5 text-sm font-extrabold text-[#182012]">{term.range}</p>
                    <p className="mt-0.5 text-xs text-[#556142]">{term.duration}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Penapis Kategori */}
        <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Penapis kategori takwim">
          {PARENT_FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setCategory(f.key)}
              aria-pressed={category === f.key}
              className={`min-h-[38px] rounded-xl px-3.5 text-xs font-semibold transition-colors ${
                category === f.key
                  ? 'bg-[#3D4A12] text-white'
                  : 'border border-[#DCE2D2] bg-[#F9FAF5] text-[#34401C] hover:bg-[#EDF2E2]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Paparan Kalendar Interaktif */}
        <InteractiveCalendar events={visibleEvents} modeLabel="parent" defaultMonth={1} />
      </div>
    </section>
  );
}
