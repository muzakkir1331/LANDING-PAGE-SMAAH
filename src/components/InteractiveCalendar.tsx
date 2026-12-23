import {
  Calendar as CalendarIcon,
  CalendarPlus,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  List,
  Plus,
  Trash2,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { useContent } from '../context/ContentContext';
import { useMode } from '../context/ModeContext';
import { MONTHS_MS } from '../data/calendar2026';
import type { CalendarCategory, CalendarEvent } from '../types/content';
import {
  buildMonthGrid2026,
  downloadIcsFile,
  eventOccursOnDate,
  getGoogleCalendarUrl,
  isSameDay,
} from '../utils/calendarUtils';

const WEEKDAYS_MS = ['Isn', 'Sel', 'Rab', 'Kha', 'Jum', 'Sab', 'Ahd'];

const CATEGORY_CHIP_STYLE: Record<CalendarCategory, string> = {
  asrama: 'bg-[#E6F4DF] text-[#1D5714] border-[#C4E2B6]',
  cuti: 'bg-[#FEE2E2] text-[#991B1B] border-[#FECACA]',
  peperiksaan: 'bg-[#DBEAFE] text-[#1E40AF] border-[#BFDBFE]',
  kokurikulum: 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]',
  pentadbiran: 'bg-[#F3F4F6] text-[#374151] border-[#E5E7EB]',
  ladap: 'bg-[#F3E8FF] text-[#6B21A8] border-[#E9D5FF]',
};

interface InteractiveCalendarProps {
  events: CalendarEvent[];
  modeLabel: 'parent' | 'teacher';
  defaultMonth?: number;
}

export function InteractiveCalendar({
  events,
  modeLabel,
  defaultMonth = 1,
}: InteractiveCalendarProps) {
  const { content, setCalendarEvents } = useContent();
  const { user } = useMode();
  const isAdmin = Boolean(user?.isAdmin);

  const [currentMonth, setCurrentMonth] = useState<number>(defaultMonth);
  const [viewType, setViewType] = useState<'calendar' | 'list'>('calendar');
  const [selectedDate, setSelectedDate] = useState<Date>(() => new Date(2026, defaultMonth - 1, 11));
  const [quickAddOpen, setQuickAddOpen] = useState(false);

  // Borang tambah acara pantas untuk Admin terus pada kalendar
  const [newTitle, setNewTitle] = useState('');
  const [newSector, setNewSector] = useState<CalendarEvent['sector']>('Kurikulum');
  const [newCategory, setNewCategory] = useState<CalendarCategory>('peperiksaan');
  const [newAudience, setNewAudience] = useState<CalendarEvent['audience']>('all');

  const gridCells = useMemo(() => buildMonthGrid2026(currentMonth), [currentMonth]);

  const monthEvents = useMemo(() => {
    return events.filter((ev) => {
      if (ev.month === currentMonth) return true;
      // Semak jika acara merentas bulan ke bulan semasa (contoh: 23 Mei - 7 Jun)
      return gridCells.some((cell) => cell !== null && eventOccursOnDate(ev, cell));
    });
  }, [events, currentMonth, gridCells]);

  const selectedDayEvents = useMemo(() => {
    return monthEvents.filter((ev) => eventOccursOnDate(ev, selectedDate));
  }, [monthEvents, selectedDate]);

  const goPrevMonth = () => {
    const next = currentMonth === 1 ? 12 : currentMonth - 1;
    setCurrentMonth(next);
    setSelectedDate(new Date(2026, next - 1, 1));
  };

  const goNextMonth = () => {
    const next = currentMonth === 12 ? 1 : currentMonth + 1;
    setCurrentMonth(next);
    setSelectedDate(new Date(2026, next - 1, 1));
  };

  const handleQuickAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const dayNum = selectedDate.getDate();
    const mNum = selectedDate.getMonth() + 1;
    const shortMonth = MONTHS_MS[mNum - 1].slice(0, 3);
    const created: CalendarEvent = {
      id: `cal-admin-${Date.now()}`,
      month: mNum,
      dateLabel: `${dayNum} ${shortMonth}`,
      title: newTitle.trim(),
      sector: newSector,
      category: newCategory,
      audience: newAudience,
    };
    setCalendarEvents([created, ...content.calendarEvents]);
    setNewTitle('');
    setQuickAddOpen(false);
  };

  const handleDeleteEvent = (id: string) => {
    setCalendarEvents(content.calendarEvents.filter((ev) => ev.id !== id));
  };

  return (
    <div className="space-y-4">
      {/* Bar Kawalan Kalendar & Eksport ke Aplikasi Kalendar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-[#DCE2D2] bg-[#F9FAF5] p-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Navigasi Bulan */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={goPrevMonth}
            aria-label="Bulan sebelumnya"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4DCC7] bg-white text-[#2A350B] hover:bg-[#EDF2E2]"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <label htmlFor={`cal-month-nav-${modeLabel}`} className="sr-only">
            Pilih bulan takwim 2026
          </label>
          <select
            id={`cal-month-nav-${modeLabel}`}
            value={currentMonth}
            onChange={(e) => {
              const m = Number(e.target.value);
              setCurrentMonth(m);
              setSelectedDate(new Date(2026, m - 1, 1));
            }}
            className="min-h-[40px] rounded-xl border border-[#D4DCC7] bg-white px-3.5 text-sm font-extrabold text-[#182012] focus:border-[#5B8F12] focus:outline-none"
          >
            {MONTHS_MS.map((m, idx) => (
              <option key={m} value={idx + 1}>
                {m} 2026
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={goNextMonth}
            aria-label="Bulan seterusnya"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4DCC7] bg-white text-[#2A350B] hover:bg-[#EDF2E2]"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Suis Paparan & Butang Kemas Kini ke Aplikasi Kalendar */}
        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Tukar paparan kalendar atau senarai"
            className="inline-flex rounded-xl border border-[#D4DCC7] bg-white p-1"
          >
            <button
              type="button"
              onClick={() => setViewType('calendar')}
              aria-pressed={viewType === 'calendar'}
              className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-3 text-xs font-bold ${
                viewType === 'calendar'
                  ? 'bg-[#3D4A12] text-white'
                  : 'text-[#34401C] hover:bg-[#F1F4E8]'
              }`}
            >
              <CalendarIcon className="h-3.5 w-3.5" aria-hidden="true" />
              Kalendar
            </button>
            <button
              type="button"
              onClick={() => setViewType('list')}
              aria-pressed={viewType === 'list'}
              className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg px-3 text-xs font-bold ${
                viewType === 'list'
                  ? 'bg-[#3D4A12] text-white'
                  : 'text-[#34401C] hover:bg-[#F1F4E8]'
              }`}
            >
              <List className="h-3.5 w-3.5" aria-hidden="true" />
              Senarai
            </button>
          </div>

          <button
            type="button"
            onClick={() =>
              downloadIcsFile(
                monthEvents,
                `takwim-smaah-${MONTHS_MS[currentMonth - 1].toLowerCase()}-2026.ics`
              )
            }
            disabled={monthEvents.length === 0}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#5B8F12] bg-[#EDF5E1] px-3 text-xs font-bold text-[#2A350B] hover:bg-[#E0EECD]"
          >
            <CalendarPlus className="h-3.5 w-3.5 text-[#3D4A12]" aria-hidden="true" />
            Simpan Bulan Ini (.ics)
          </button>

          <button
            type="button"
            onClick={() => downloadIcsFile(events, `takwim-smaah-2026-${modeLabel}.ics`)}
            disabled={events.length === 0}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#3D4A12] px-3.5 text-xs font-bold text-white hover:bg-[#2F3A0D]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Eksport Semua 2026 (.ics)
          </button>
        </div>
      </div>

      {/* PAPARAN KALENDAR BULANAN (GRID 7 LAJUR) */}
      {viewType === 'calendar' ? (
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Grid Kalendar */}
          <div className="overflow-hidden rounded-2xl border border-[#DCE2D2] bg-white lg:col-span-8">
            <div className="grid grid-cols-7 border-b border-[#E4E8DC] bg-[#F4F7ED]">
              {WEEKDAYS_MS.map((day, idx) => (
                <div
                  key={day}
                  className={`py-2.5 text-center text-xs font-extrabold uppercase ${
                    idx >= 5 ? 'text-[#8C3B2B]' : 'text-[#2A350B]'
                  }`}
                >
                  {day}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 divide-x divide-y divide-[#EDF1E6]">
              {gridCells.map((cell, idx) => {
                if (!cell) {
                  return <div key={`empty-${idx}`} className="min-h-[82px] bg-[#FAFBF7] sm:min-h-[96px]" />;
                }

                const dayEvents = monthEvents.filter((ev) => eventOccursOnDate(ev, cell));
                const isSelected = isSameDay(cell, selectedDate);
                const isWeekend = cell.getDay() === 0 || cell.getDay() === 6;

                return (
                  <button
                    key={cell.toISOString()}
                    type="button"
                    onClick={() => setSelectedDate(cell)}
                    aria-pressed={isSelected}
                    className={`flex min-h-[82px] flex-col items-start justify-start p-1.5 text-left transition-colors sm:min-h-[96px] sm:p-2 ${
                      isSelected
                        ? 'bg-[#EEF6DF] ring-2 ring-[#5B8F12] ring-inset'
                        : isWeekend
                          ? 'bg-[#FCFBF8] hover:bg-[#F3F6EC]'
                          : 'bg-white hover:bg-[#F5F8EE]'
                    }`}
                  >
                    <span
                      className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                        isSelected
                          ? 'bg-[#3D4A12] text-white'
                          : isWeekend
                            ? 'text-[#8C3B2B]'
                            : 'text-[#182012]'
                      }`}
                    >
                      {cell.getDate()}
                    </span>

                    <div className="mt-1 flex w-full flex-col gap-1">
                      {dayEvents.slice(0, 2).map((ev) => (
                        <span
                          key={ev.id}
                          className={`block w-full truncate rounded border px-1 py-0.5 text-[10px] font-bold leading-tight ${
                            CATEGORY_CHIP_STYLE[ev.category]
                          }`}
                        >
                          {ev.title}
                        </span>
                      ))}
                      {dayEvents.length > 2 && (
                        <span className="text-[10px] font-bold text-[#4F5B3E]">
                          +{dayEvents.length - 2} lagi
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Panel Butiran Tarikh Dipilih & Butang Tambah ke Aplikasi Kalendar */}
          <div className="flex flex-col gap-4 lg:col-span-4">
            <div className="rounded-2xl border border-[#D5DEC6] bg-white p-5">
              <div className="flex items-start justify-between gap-2 border-b border-[#E4E8DC] pb-3">
                <div>
                  <p className="text-[11px] font-bold tracking-wider text-[#5B8F12] uppercase">
                    Tarikh Dipilih
                  </p>
                  <h3 className="mt-0.5 text-lg font-extrabold text-[#182012]">
                    {selectedDate.getDate()} {MONTHS_MS[selectedDate.getMonth()]} 2026
                  </h3>
                </div>

                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => setQuickAddOpen((v) => !v)}
                    className="inline-flex min-h-[36px] items-center gap-1 rounded-lg bg-[#FCF7E8] px-2.5 text-xs font-bold text-[#6B4E08] ring-1 ring-[#D9C796] hover:bg-[#F6E9C3]"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    Tambah
                  </button>
                )}
              </div>

              {/* Borang Tambah Pantas Admin */}
              {isAdmin && quickAddOpen && (
                <form
                  onSubmit={handleQuickAdd}
                  className="mt-3 space-y-2.5 rounded-xl border border-[#D9C796] bg-[#FCF8EC] p-3"
                >
                  <p className="text-xs font-bold text-[#5E450A]">
                    Tambah Acara pada {selectedDate.getDate()} {MONTHS_MS[selectedDate.getMonth()]}{' '}
                    2026
                  </p>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="Tajuk program / mesyuarat..."
                    className="min-h-[38px] w-full rounded-lg border border-[#D4DCC7] bg-white px-2.5 text-xs"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <select
                      aria-label="Sektor acara"
                      value={newSector}
                      onChange={(e) => setNewSector(e.target.value as CalendarEvent['sector'])}
                      className="min-h-[36px] rounded-lg border border-[#D4DCC7] bg-white px-2 text-xs"
                    >
                      <option value="Pentadbiran">Pentadbiran</option>
                      <option value="Kurikulum">Kurikulum</option>
                      <option value="HEM">HEM</option>
                      <option value="Kokurikulum">Kokurikulum</option>
                      <option value="Cuti Umum">Cuti Umum</option>
                    </select>
                    <select
                      aria-label="Kategori acara"
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value as CalendarCategory)}
                      className="min-h-[36px] rounded-lg border border-[#D4DCC7] bg-white px-2 text-xs"
                    >
                      <option value="asrama">Asrama</option>
                      <option value="cuti">Cuti</option>
                      <option value="peperiksaan">Peperiksaan</option>
                      <option value="kokurikulum">Kokurikulum</option>
                      <option value="pentadbiran">Pentadbiran</option>
                      <option value="ladap">LADAP</option>
                    </select>
                  </div>
                  <select
                    aria-label="Sasaran acara"
                    value={newAudience}
                    onChange={(e) => setNewAudience(e.target.value as CalendarEvent['audience'])}
                    className="min-h-[36px] w-full rounded-lg border border-[#D4DCC7] bg-white px-2 text-xs"
                  >
                    <option value="all">Paparan: Ibu Bapa &amp; Guru</option>
                    <option value="parent">Paparan: Ibu Bapa Sahaja</option>
                    <option value="teacher">Paparan: Guru Sahaja</option>
                  </select>
                  <button
                    type="submit"
                    className="min-h-[38px] w-full rounded-lg bg-[#3D4A12] text-xs font-bold text-white hover:bg-[#2F3A0D]"
                  >
                    Simpan ke Takwim
                  </button>
                </form>
              )}

              {/* Senarai Acara pada Tarikh Dipilih (Bullet Points) */}
              {selectedDayEvents.length === 0 ? (
                <p className="py-6 text-center text-xs text-[#6B765B]">
                  Tiada acara khas dijadualkan pada tarikh ini. Klik tarikh bertanda warna pada
                  kalendar untuk melihat butiran.
                </p>
              ) : (
                <ul className="mt-4 space-y-3">
                  {selectedDayEvents.map((ev) => (
                    <li
                      key={ev.id}
                      className="rounded-xl border border-[#E4E8DC] bg-[#F9FAF5] p-3.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#6DA617]"
                          />
                          <div>
                            <span
                              className={`inline-block rounded border px-1.5 py-0.5 text-[10px] font-bold ${
                                CATEGORY_CHIP_STYLE[ev.category]
                              }`}
                            >
                              {ev.sector}
                            </span>
                            <p className="mt-1 text-sm font-bold leading-snug text-[#182012]">
                              {ev.title}
                            </p>
                            <p className="mt-0.5 text-[11px] font-medium text-[#556142]">
                              Tarikh: {ev.dateLabel} ({MONTHS_MS[ev.month - 1]} 2026)
                            </p>
                          </div>
                        </div>

                        {isAdmin && (
                          <button
                            type="button"
                            onClick={() => handleDeleteEvent(ev.id)}
                            aria-label={`Padam acara ${ev.title}`}
                            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-red-200 bg-white text-red-700 hover:bg-red-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        )}
                      </div>

                      {/* Butang Kemas Kini ke Aplikasi Kalendar */}
                      <div className="mt-3 flex flex-wrap gap-2 border-t border-[#E4E8DC] pt-2.5">
                        <a
                          href={getGoogleCalendarUrl(ev)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[34px] items-center gap-1 rounded-lg bg-[#3D4A12] px-2.5 text-[11px] font-bold text-white hover:bg-[#2F3A0D]"
                        >
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                          Google Calendar
                        </a>
                        <button
                          type="button"
                          onClick={() => downloadIcsFile([ev], `smaah-${ev.id}.ics`)}
                          className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-[#D4DCC7] bg-white px-2.5 text-[11px] font-bold text-[#2A350B] hover:bg-[#EDF2E2]"
                        >
                          <CalendarPlus className="h-3 w-3" aria-hidden="true" />
                          Apple / Outlook (.ics)
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Ringkasan Bullet Point Acara Bulan Ini */}
            <div className="rounded-2xl border border-[#DCE2D2] bg-[#F9FAF5] p-4">
              <h4 className="text-xs font-extrabold tracking-wider text-[#3D4A12] uppercase">
                Ringkasan {MONTHS_MS[currentMonth - 1]} 2026 ({monthEvents.length} Acara)
              </h4>
              {monthEvents.length === 0 ? (
                <p className="mt-2 text-xs text-[#6B765B]">Tiada acara bagi penapis semasa.</p>
              ) : (
                <ul className="mt-2.5 max-h-[210px] space-y-1.5 overflow-y-auto pr-1 text-xs text-[#2F3A1E]">
                  {monthEvents.map((ev) => (
                    <li key={ev.id} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6DA617]"
                      />
                      <span>
                        <strong className="text-[#182012]">{ev.dateLabel}:</strong> {ev.title}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </div>
      ) : (
        /* PAPARAN SENARAI BULLET POINT */
        <div className="rounded-2xl border border-[#DCE2D2] bg-white p-5">
          <h3 className="mb-4 text-sm font-extrabold text-[#182012]">
            Senarai Acara Bulan {MONTHS_MS[currentMonth - 1]} 2026 ({monthEvents.length})
          </h3>
          {monthEvents.length === 0 ? (
            <p className="py-6 text-center text-xs text-[#6B765B]">
              Tiada acara ditemui bagi bulan ini.
            </p>
          ) : (
            <ul className="divide-y divide-[#EDF1E6]">
              {monthEvents.map((ev) => (
                <li
                  key={ev.id}
                  className="flex flex-col gap-3 py-3.5 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-2 w-2 shrink-0 rounded-full bg-[#6DA617]"
                    />
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-extrabold text-[#3D4A12]">
                          {ev.dateLabel} 2026
                        </span>
                        <span
                          className={`rounded border px-2 py-0.5 text-[10px] font-bold ${
                            CATEGORY_CHIP_STYLE[ev.category]
                          }`}
                        >
                          {ev.sector}
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-bold text-[#182012]">{ev.title}</p>
                    </div>
                  </div>

                  <div className="flex shrink-0 flex-wrap gap-2 pl-4 sm:pl-0">
                    <a
                      href={getGoogleCalendarUrl(ev)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-lg bg-[#3D4A12] px-3 text-xs font-bold text-white hover:bg-[#2F3A0D]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      Google Calendar
                    </a>
                    <button
                      type="button"
                      onClick={() => downloadIcsFile([ev], `smaah-${ev.id}.ics`)}
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-[#D4DCC7] bg-[#F9FAF5] px-3 text-xs font-bold text-[#2A350B] hover:bg-[#EDF2E2]"
                    >
                      <CalendarPlus className="h-3.5 w-3.5" aria-hidden="true" />
                      .ics
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
