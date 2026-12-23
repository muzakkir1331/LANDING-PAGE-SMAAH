import { Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useContent } from '../../context/ContentContext';
import type { CalendarEvent } from '../../types/content';
import { InteractiveCalendar } from '../InteractiveCalendar';

const SECTORS: Array<'Semua' | CalendarEvent['sector']> = [
  'Semua',
  'Pentadbiran',
  'Kurikulum',
  'HEM',
  'Kokurikulum',
  'Cuti Umum',
];

export function TeacherCalendar() {
  const { content } = useContent();
  const [sector, setSector] = useState<'Semua' | CalendarEvent['sector']>('Semua');
  const [search, setSearch] = useState('');

  const events = useMemo(() => {
    const q = search.trim().toLowerCase();
    return content.calendarEvents
      .filter((ev) => (sector === 'Semua' ? true : ev.sector === sector))
      .filter(
        (ev) => !q || ev.title.toLowerCase().includes(q) || ev.dateLabel.toLowerCase().includes(q)
      );
  }, [content.calendarEvents, sector, search]);

  return (
    <section
      id="takwim-guru"
      className="scroll-mt-20 border-b border-[#E4E8DC] bg-[#F9FAF5] py-12 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-bold tracking-wider text-[#5B8F12] uppercase">
              Pengurusan 4 Sektor
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#182012]">
              Takwim Penuh Guru &amp; Pentadbiran 2026
            </h2>
            <p className="mt-1.5 text-sm text-[#4F5B3E]">
              Paparan kalendar interaktif bagi Mesyuarat Pengurusan, LADAP, SKPM, Pencerapan PdPc,
              Dialog Prestasi, HEM, dan Kokurikulum. Klik acara untuk simpan ke Google Calendar atau
              eksport `.ics`.
            </p>
          </div>

          <div className="relative w-full lg:w-64">
            <label htmlFor="teacher-cal-search" className="sr-only">
              Cari acara takwim 2026
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#6B765B]"
              aria-hidden="true"
            />
            <input
              id="teacher-cal-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari LADAP, SKPM, mesyuarat..."
              className="min-h-[40px] w-full rounded-xl border border-[#D4DCC7] bg-white pr-3 pl-9 text-xs text-[#182012] placeholder:text-[#7D876E] focus:border-[#5B8F12] focus:outline-none"
            />
          </div>
        </div>

        <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Penapis sektor takwim">
          {SECTORS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSector(s)}
              aria-pressed={sector === s}
              className={`min-h-[38px] rounded-xl px-3.5 text-xs font-semibold transition-colors ${
                sector === s
                  ? 'bg-[#3D4A12] text-white'
                  : 'border border-[#DCE2D2] bg-white text-[#34401C] hover:bg-[#EDF2E2]'
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        <InteractiveCalendar events={events} modeLabel="teacher" defaultMonth={1} />
      </div>
    </section>
  );
}
