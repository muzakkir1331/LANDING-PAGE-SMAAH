import { MONTHS_MS } from '../data/calendar2026';
import type { CalendarEvent } from '../types/content';

const MONTH_ABBR_MAP: Record<string, number> = {
  jan: 1,
  feb: 2,
  mac: 3,
  apr: 4,
  mei: 5,
  jun: 6,
  jul: 7,
  ogo: 8,
  sep: 9,
  sept: 9,
  okt: 10,
  nov: 11,
  dis: 12,
};

export interface ParsedDateSpan {
  startDate: Date; // inclusive
  endDate: Date; // inclusive
}

/**
 * Menghuraikan dateLabel (contoh: "11 Jan", "12 - 16 Jan", "23 Mei - 7 Jun", "14 & 21 Apr")
 * kepada senarai julat tarikh tepat tahun 2026 bagi tujuan pemetaan ke grid kalendar & eksport .ics.
 */
export function parseEventDates2026(ev: CalendarEvent): ParsedDateSpan[] {
  const year = 2026;
  const label = ev.dateLabel.trim();

  // Kes berbilang tarikh berasingan dengan "&" seperti "14 & 21 Apr" atau "23 & 29 Okt"
  if (label.includes('&')) {
    const parts = label.split('&').map((p) => p.trim());
    const spans: ParsedDateSpan[] = [];
    for (const part of parts) {
      const rangeMatch = part.match(/^(\d{1,2})\s*-\s*(\d{1,2})/);
      if (rangeMatch) {
        const d1 = Number(rangeMatch[1]);
        const d2 = Number(rangeMatch[2]);
        spans.push({
          startDate: new Date(year, ev.month - 1, d1),
          endDate: new Date(year, ev.month - 1, d2),
        });
      } else {
        const singleMatch = part.match(/(\d{1,2})/);
        if (singleMatch) {
          const d = Number(singleMatch[1]);
          const dt = new Date(year, ev.month - 1, d);
          spans.push({ startDate: dt, endDate: dt });
        }
      }
    }
    if (spans.length > 0) return spans;
  }

  // Kes julat merentas bulan seperti "23 Mei - 7 Jun" atau "29 Ogo - 6 Sep"
  const crossMonth = label.match(/^(\d{1,2})\s+([A-Za-z]+)\s*-\s*(\d{1,2})\s+([A-Za-z]+)/i);
  if (crossMonth) {
    const d1 = Number(crossMonth[1]);
    const m1 = MONTH_ABBR_MAP[crossMonth[2].toLowerCase().slice(0, 3)] || ev.month;
    const d2 = Number(crossMonth[3]);
    const m2 = MONTH_ABBR_MAP[crossMonth[4].toLowerCase().slice(0, 3)] || ev.month;
    return [
      {
        startDate: new Date(year, m1 - 1, d1),
        endDate: new Date(year, m2 - 1, d2),
      },
    ];
  }

  // Kes julat dalam bulan yang sama seperti "12 - 16 Jan"
  const sameMonthRange = label.match(/^(\d{1,2})\s*-\s*(\d{1,2})/);
  if (sameMonthRange) {
    const d1 = Number(sameMonthRange[1]);
    const d2 = Number(sameMonthRange[2]);
    return [
      {
        startDate: new Date(year, ev.month - 1, d1),
        endDate: new Date(year, ev.month - 1, d2),
      },
    ];
  }

  // Kes tarikh tunggal seperti "11 Jan" atau "10"
  const single = label.match(/(\d{1,2})/);
  const day = single ? Number(single[1]) : 1;
  const dt = new Date(year, ev.month - 1, Math.min(Math.max(day, 1), 31));
  return [{ startDate: dt, endDate: dt }];
}

export function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function eventOccursOnDate(ev: CalendarEvent, target: Date): boolean {
  const spans = parseEventDates2026(ev);
  const t = new Date(target.getFullYear(), target.getMonth(), target.getDate()).getTime();
  return spans.some((span) => {
    const s = new Date(
      span.startDate.getFullYear(),
      span.startDate.getMonth(),
      span.startDate.getDate()
    ).getTime();
    const e = new Date(
      span.endDate.getFullYear(),
      span.endDate.getMonth(),
      span.endDate.getDate()
    ).getTime();
    return t >= s && t <= e;
  });
}

/**
 * Membina grid 7 lajur (Isnin hingga Ahad) bagi bulan tertentu pada tahun 2026.
 */
export function buildMonthGrid2026(month: number): Array<Date | null> {
  const year = 2026;
  const firstDay = new Date(year, month - 1, 1);
  const daysInMonth = new Date(year, month, 0).getDate();
  // Tukar getDay() (0=Ahad..6=Sabtu) kepada indeks bermula Isnin (0=Isnin..6=Ahad)
  const startOffset = (firstDay.getDay() + 6) % 7;

  const cells: Array<Date | null> = [];
  for (let i = 0; i < startOffset; i++) {
    cells.push(null);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push(new Date(year, month - 1, d));
  }
  while (cells.length % 7 !== 0) {
    cells.push(null);
  }
  return cells;
}

function formatIcsDate(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}${m}${day}`;
}

function addDays(d: Date, days: number): Date {
  const next = new Date(d);
  next.setDate(next.getDate() + days);
  return next;
}

function escapeIcsText(text: string): string {
  return text.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
}

/**
 * Menjana pautan rasmi "Tambah ke Google Calendar" bagi acara tertentu.
 */
export function getGoogleCalendarUrl(ev: CalendarEvent): string {
  const spans = parseEventDates2026(ev);
  const primary = spans[0];
  const startStr = formatIcsDate(primary.startDate);
  // Google Calendar all-day end date adalah eksklusif (+1 hari)
  const endStr = formatIcsDate(addDays(primary.endDate, 1));

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `[SMAAH] ${ev.title}`,
    dates: `${startStr}/${endStr}`,
    details: `Takwim Rasmi SMA Al-Hasanah (SABK) 2026\nSektor: ${ev.sector}\nTarikh: ${ev.dateLabel} (${MONTHS_MS[ev.month - 1]} 2026)`,
    location: 'SMA Al-Hasanah (SABK), Felda Keratong 1, 26900 Bandar Tun Abdul Razak, Pahang',
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

/**
 * Menjana dan memuat turun fail .ics (serasi Apple Calendar, Google Calendar, Outlook & telefon).
 */
export function downloadIcsFile(events: CalendarEvent[], filename: string): void {
  const nowStamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const lines: string[] = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//SMA Al-Hasanah SABK//Takwim 2026//MS',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:Takwim SMA Al-Hasanah 2026',
    'X-WR-TIMEZONE:Asia/Kuala_Lumpur',
  ];

  for (const ev of events) {
    const spans = parseEventDates2026(ev);
    spans.forEach((span, idx) => {
      const dtStart = formatIcsDate(span.startDate);
      const dtEnd = formatIcsDate(addDays(span.endDate, 1));
      lines.push('BEGIN:VEVENT');
      lines.push(`UID:${ev.id}-${idx}@smaah-2026.edu.my`);
      lines.push(`DTSTAMP:${nowStamp}`);
      lines.push(`DTSTART;VALUE=DATE:${dtStart}`);
      lines.push(`DTEND;VALUE=DATE:${dtEnd}`);
      lines.push(`SUMMARY:${escapeIcsText(`[SMAAH] ${ev.title}`)}`);
      lines.push(
        `DESCRIPTION:${escapeIcsText(
          `Sektor: ${ev.sector} | Takwim Rasmi SMA Al-Hasanah (SABK) 2026`
        )}`
      );
      lines.push(
        'LOCATION:SMA Al-Hasanah (SABK)\\, Felda Keratong 1\\, 26900 Bandar Tun Abdul Razak\\, Pahang'
      );
      lines.push('END:VEVENT');
    });
  }

  lines.push('END:VCALENDAR');

  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
