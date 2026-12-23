import { Plus, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useContent } from '../../context/ContentContext';
import { MONTHS_MS } from '../../data/calendar2026';
import type { CalendarCategory, CalendarEvent } from '../../types/content';

export function CalendarEditor({ onToast }: { onToast: (msg: string) => void }) {
  const { content, setCalendarEvents } = useContent();
  const [filterMonth, setFilterMonth] = useState<number>(0);

  const [month, setMonth] = useState<number>(1);
  const [dateLabel, setDateLabel] = useState('');
  const [title, setTitle] = useState('');
  const [sector, setSector] = useState<CalendarEvent['sector']>('Kurikulum');
  const [category, setCategory] = useState<CalendarCategory>('peperiksaan');
  const [audience, setAudience] = useState<CalendarEvent['audience']>('all');

  const filtered = useMemo(
    () =>
      content.calendarEvents
        .filter((ev) => (filterMonth === 0 ? true : ev.month === filterMonth))
        .sort((a, b) => a.month - b.month),
    [content.calendarEvents, filterMonth]
  );

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dateLabel.trim() || !title.trim()) return;
    const item: CalendarEvent = {
      id: `cal-custom-${Date.now()}`,
      month,
      dateLabel: dateLabel.trim(),
      title: title.trim(),
      sector,
      category,
      audience,
    };
    setCalendarEvents([item, ...content.calendarEvents]);
    setDateLabel('');
    setTitle('');
    onToast('Acara takwim 2026 baharu berjaya ditambah.');
  };

  const handleDelete = (id: string) => {
    setCalendarEvents(content.calendarEvents.filter((ev) => ev.id !== id));
    onToast('Acara takwim telah dipadam.');
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#DCE2D2] bg-white p-6">
        <h3 className="text-base font-extrabold text-[#182012]">Tambah Acara Takwim 2026</h3>
        <form onSubmit={handleAdd} className="mt-4 grid gap-3 sm:grid-cols-3">
          <div>
            <label htmlFor="cal-month" className="mb-1 block text-xs font-semibold text-[#2A350B]">
              Bulan
            </label>
            <select
              id="cal-month"
              value={month}
              onChange={(e) => setMonth(Number(e.target.value))}
              className="min-h-[42px] w-full rounded-xl border border-[#D4DCC7] bg-[#F9FAF5] px-3 text-xs font-semibold"
            >
              {MONTHS_MS.map((m, idx) => (
                <option key={m} value={idx + 1}>
                  {m} 2026
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="cal-date" className="mb-1 block text-xs font-semibold text-[#2A350B]">
              Tarikh
            </label>
            <input
              id="cal-date"
              type="text"
              required
              value={dateLabel}
              onChange={(e) => setDateLabel(e.target.value)}
              placeholder="Contoh: 18 Ogo"
              className="min-h-[42px] w-full rounded-xl border border-[#D4DCC7] bg-[#F9FAF5] px-3 text-sm"
            />
          </div>

          <div>
            <label htmlFor="cal-aud" className="mb-1 block text-xs font-semibold text-[#2A350B]">
              Paparan Mod
            </label>
            <select
              id="cal-aud"
              value={audience}
              onChange={(e) => setAudience(e.target.value as CalendarEvent['audience'])}
              className="min-h-[42px] w-full rounded-xl border border-[#D4DCC7] bg-[#F9FAF5] px-3 text-xs font-semibold"
            >
              <option value="all">Ibu Bapa &amp; Guru</option>
              <option value="parent">Ibu Bapa Sahaja</option>
              <option value="teacher">Guru Sahaja</option>
            </select>
          </div>

          <div className="sm:col-span-3">
            <label htmlFor="cal-title" className="mb-1 block text-xs font-semibold text-[#2A350B]">
              Nama Program / Mesyuarat / Cuti
            </label>
            <input
              id="cal-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Contoh: Hari Terbuka Asrama & PIBG SMAAH"
              className="min-h-[42px] w-full rounded-xl border border-[#D4DCC7] bg-[#F9FAF5] px-3 text-sm"
            />
          </div>

          <div>
            <label htmlFor="cal-sector" className="mb-1 block text-xs font-semibold text-[#2A350B]">
              Sektor
            </label>
            <select
              id="cal-sector"
              value={sector}
              onChange={(e) => setSector(e.target.value as CalendarEvent['sector'])}
              className="min-h-[42px] w-full rounded-xl border border-[#D4DCC7] bg-[#F9FAF5] px-3 text-xs font-semibold"
            >
              <option value="Pentadbiran">Pentadbiran</option>
              <option value="Kurikulum">Kurikulum</option>
              <option value="HEM">HEM</option>
              <option value="Kokurikulum">Kokurikulum</option>
              <option value="Cuti Umum">Cuti Umum</option>
            </select>
          </div>

          <div>
            <label htmlFor="cal-cat" className="mb-1 block text-xs font-semibold text-[#2A350B]">
              Kategori
            </label>
            <select
              id="cal-cat"
              value={category}
              onChange={(e) => setCategory(e.target.value as CalendarCategory)}
              className="min-h-[42px] w-full rounded-xl border border-[#D4DCC7] bg-[#F9FAF5] px-3 text-xs font-semibold"
            >
              <option value="asrama">Asrama / Balik Bermalam</option>
              <option value="cuti">Cuti Penggal / Umum</option>
              <option value="peperiksaan">Peperiksaan</option>
              <option value="kokurikulum">Kokurikulum</option>
              <option value="pentadbiran">Pentadbiran</option>
              <option value="ladap">LADAP / Pencerapan</option>
            </select>
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl bg-[#3D4A12] px-4 text-xs font-bold text-white hover:bg-[#2F3A0D]"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Tambah Acara
            </button>
          </div>
        </form>
      </div>

      {/* Senarai Takwim */}
      <div className="rounded-2xl border border-[#DCE2D2] bg-white p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-base font-extrabold text-[#182012]">
            Senarai Acara Takwim ({filtered.length})
          </h3>
          <select
            aria-label="Tapis bulan takwim admin"
            value={filterMonth}
            onChange={(e) => setFilterMonth(Number(e.target.value))}
            className="min-h-[38px] rounded-xl border border-[#D4DCC7] bg-[#F9FAF5] px-3 text-xs font-semibold"
          >
            <option value={0}>Semua Bulan</option>
            {MONTHS_MS.map((m, idx) => (
              <option key={m} value={idx + 1}>
                {m} 2026
              </option>
            ))}
          </select>
        </div>

        <div className="max-h-[420px] space-y-2 overflow-y-auto pr-1">
          {filtered.map((ev) => (
            <div
              key={ev.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-[#E4E8DC] bg-[#F9FAF5] px-3.5 py-2.5"
            >
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#3D4A12]">
                  {ev.dateLabel} ({MONTHS_MS[ev.month - 1]}) | {ev.sector} | Sasaran: {ev.audience}
                </p>
                <p className="truncate text-sm font-semibold text-[#182012]">{ev.title}</p>
              </div>
              <button
                type="button"
                onClick={() => handleDelete(ev.id)}
                aria-label={`Padam acara ${ev.title}`}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-red-200 bg-white text-red-700 hover:bg-red-50"
              >
                <Trash2 className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
