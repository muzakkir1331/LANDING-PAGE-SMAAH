import { ExternalLink, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { useContent } from '../../context/ContentContext';
import type { PortalLink } from '../../types/content';

const PORTAL_CATEGORIES: Array<'Semua' | PortalLink['category']> = [
  'Semua',
  'Pentadbiran & Data',
  'Kurikulum & PdPc',
  'HEM & Disiplin',
  'Kokurikulum & Sekolah',
];

export function PortalHub() {
  const { content } = useContent();
  const [category, setCategory] = useState<'Semua' | PortalLink['category']>('Semua');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return content.portals.filter((p) => {
      const catMatch = category === 'Semua' || p.category === category;
      const qMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.shortCode.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        (p.pic && p.pic.toLowerCase().includes(q));
      return catMatch && qMatch;
    });
  }, [content.portals, category, search]);

  return (
    <section id="hab-portal" className="scroll-mt-20 border-b border-[#E4E8DC] bg-white py-12 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-bold tracking-wider text-[#5B8F12] uppercase">
              Akses Pantas Sistem Rasmi
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#182012]">
              Hab Pautan KPM &amp; Dalaman Sekolah
            </h2>
          </div>

          <div className="relative w-full lg:w-72">
            <label htmlFor="portal-search" className="sr-only">
              Cari sistem KPM atau pautan sekolah
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#6B765B]"
              aria-hidden="true"
            />
            <input
              id="portal-search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari APDM, RPH, HRMIS..."
              className="min-h-[42px] w-full rounded-xl border border-[#D4DCC7] bg-[#F9FAF5] pr-3 pl-9 text-xs text-[#182012] placeholder:text-[#7D876E] focus:border-[#5B8F12] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Penapis kategori portal">
          {PORTAL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              aria-pressed={category === cat}
              className={`min-h-[38px] rounded-xl px-3.5 text-xs font-semibold transition-colors ${
                category === cat
                  ? 'bg-[#3D4A12] text-white'
                  : 'border border-[#DCE2D2] bg-[#F9FAF5] text-[#34401C] hover:bg-[#EDF2E2]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-[#CFD8C2] bg-[#F9FAF5] p-8 text-center text-sm text-[#556142]">
            Tiada pautan sistem sepadan ditemui.
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((portal) => (
              <a
                key={portal.id}
                href={portal.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-[#DCE2D2] bg-[#F9FAF5] p-5 transition-colors hover:border-[#6DA617] hover:bg-white"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-lg bg-[#3D4A12] px-2.5 py-1 text-xs font-extrabold text-white">
                      {portal.shortCode}
                    </span>
                    <ExternalLink
                      className="h-4 w-4 text-[#6B765B] transition-colors group-hover:text-[#3D4A12]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="mt-3 text-base font-extrabold text-[#182012] group-hover:text-[#3D4A12]">
                    {portal.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#4F5B3E]">
                    {portal.description}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-[#E4E8DC] pt-3 text-[11px]">
                  <span className="font-semibold text-[#5B8F12]">{portal.category}</span>
                  {portal.pic && (
                    <span className="truncate pl-2 text-[#5B6849]">PIC: {portal.pic}</span>
                  )}
                </div>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
