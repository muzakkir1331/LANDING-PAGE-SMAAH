import { ExternalLink, Map as MapIcon, Maximize2, Minimize2, Search, UserCheck } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import { useContent } from '../context/ContentContext';
import type { BuildingCategory } from '../types/content';

const CATEGORY_LABEL: Record<BuildingCategory, string> = {
  pentadbiran: 'Pentadbiran',
  akademik: 'Akademik & Makmal',
  asrama: 'Asrama & Surau',
  kemudahan: 'Sukan & Kemudahan',
};

export function CampusMap3D({ isTeacherMode = false }: { isTeacherMode?: boolean }) {
  const { content } = useContent();
  const [view2DReference, setView2DReference] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [search, setSearch] = useState('');
  const mapFrameContainerRef = useRef<HTMLDivElement | null>(null);

  const filteredBuildings = useMemo(() => {
    const q = search.trim().toLowerCase();
    return content.buildings.filter(
      (b) =>
        !q ||
        b.name.toLowerCase().includes(q) ||
        b.shortLabel.toLowerCase().includes(q) ||
        b.coordinator.toLowerCase().includes(q)
    );
  }, [content.buildings, search]);

  const toggleFullscreen = async () => {
    const el = mapFrameContainerRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      // Fallback: buka dalam tab baharu jika fullscreen disekat pelayar
      window.open('/peta-3d-smaah.html', '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section id="peta-3d" className="scroll-mt-20 py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-wider text-[#5B8F12] uppercase">
              {isTeacherMode ? 'Peta 3D & Penyelaras Bilik Khas' : 'Panduan Lokasi Kampus'}
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#182012] sm:text-3xl">
              Peta 3D Interaktif SMA Al-Hasanah
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4F5B3E]">
              Terokai susun atur blok bangunan, surau, asrama, makmal, dan kemudahan sekolah secara
              3D interaktif. Gunakan tetikus atau sentuhan untuk memutar, mengezum, dan memilih
              lokasi.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setView2DReference((v) => !v)}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border px-3.5 text-xs font-semibold transition-colors ${
                view2DReference
                  ? 'border-[#3D4A12] bg-[#3D4A12] text-white'
                  : 'border-[#D4DCC7] bg-white text-[#2A350B] hover:bg-[#F1F4E8]'
              }`}
            >
              <MapIcon className="h-3.5 w-3.5" aria-hidden="true" />
              {view2DReference ? 'Kembali ke Peta 3D' : 'Peta Dron Asal (2D)'}
            </button>

            {!view2DReference && (
              <>
                <button
                  type="button"
                  onClick={toggleFullscreen}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#D4DCC7] bg-white px-3.5 text-xs font-semibold text-[#2A350B] transition-colors hover:bg-[#F1F4E8]"
                >
                  {isFullscreen ? (
                    <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  {isFullscreen ? 'Keluar Skrin Penuh' : 'Skrin Penuh'}
                </button>

                <a
                  href="/peta-3d-smaah.html"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#3D4A12] px-3.5 text-xs font-semibold text-white transition-colors hover:bg-[#2F3A0D]"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  Buka Tab Baharu
                </a>
              </>
            )}
          </div>
        </div>

        {/* Bekas Peta 3D Interaktif */}
        <div
          ref={mapFrameContainerRef}
          className="overflow-hidden rounded-2xl border border-[#D5DEC6] bg-white shadow-sm"
        >
          {view2DReference ? (
            <div className="flex flex-col items-center justify-center bg-[#F1F4E8] p-4 sm:p-6">
              <img
                src="/images/peta-smaah-aerial.jpg"
                alt="Peta udara berlabel rasmi SMA Al-Hasanah"
                width={1000}
                height={1600}
                className="max-h-[640px] w-auto rounded-xl object-contain shadow-sm"
              />
              <p className="mt-3 text-xs font-medium text-[#4F5B3E]">
                Peta udara berlabel rasmi kawasan SMA Al-Hasanah (SABK), Felda Keratong 1.
              </p>
            </div>
          ) : (
            <iframe
              src="/peta-3d-smaah.html"
              title="Peta 3D Interaktif Sekolah Menengah Agama Al-Hasanah"
              width={1280}
              height={720}
              className="block h-[580px] w-full border-0 sm:h-[680px] lg:h-[740px]"
              allowFullScreen
            />
          )}
        </div>

        {/* Direktori Penyelaras Bilik Khas (Mod Guru Sahaja, boleh disunting dalam Ruang Admin) */}
        {isTeacherMode && (
          <div className="mt-6 rounded-2xl border border-[#DCE2D2] bg-white p-5 sm:p-6">
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="flex items-center gap-2 text-base font-extrabold text-[#182012]">
                  <UserCheck className="h-4 w-4 text-[#5B8F12]" aria-hidden="true" />
                  Direktori Penyelaras Bilik Khas &amp; Lokasi (2026)
                </h3>
                <p className="mt-0.5 text-xs text-[#556142]">
                  Data penyelaras ini boleh dikemas kini terus oleh pentadbir melalui Ruang Admin.
                </p>
              </div>
              <div className="relative w-full sm:w-64">
                <label htmlFor="coord-search" className="sr-only">
                  Cari bilik khas atau penyelaras
                </label>
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#6B765B]"
                  aria-hidden="true"
                />
                <input
                  id="coord-search"
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Cari bilik khas / nama guru..."
                  className="min-h-[40px] w-full rounded-xl border border-[#D4DCC7] bg-[#F9FAF5] pr-3 pl-9 text-xs text-[#182012] placeholder:text-[#7D876E] focus:border-[#5B8F12] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            {filteredBuildings.length === 0 ? (
              <p className="py-4 text-center text-xs text-[#6B765B]">
                Tiada bilik khas atau penyelaras sepadan ditemui.
              </p>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {filteredBuildings.map((b) => (
                  <div
                    key={b.id}
                    className="rounded-xl border border-[#E4E8DC] bg-[#F9FAF5] p-3.5"
                  >
                    <p className="text-[11px] font-bold text-[#5B8F12]">
                      {CATEGORY_LABEL[b.category]}
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-[#182012]">{b.shortLabel}</p>
                    <p className="mt-1 text-xs leading-relaxed text-[#3F4B2F]">
                      <strong>Penyelaras:</strong> {b.coordinator}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
