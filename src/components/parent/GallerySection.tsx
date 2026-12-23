import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useContent } from '../../context/ContentContext';
import type { GalleryItem } from '../../types/content';

export function GallerySection() {
  const { content } = useContent();
  const [category, setCategory] = useState<'Semua' | GalleryItem['category']>('Semua');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visibleItems = useMemo(
    () =>
      content.gallery.filter(
        (item) => item.visible && (category === 'Semua' || item.category === category)
      ),
    [content.gallery, category]
  );

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % visibleItems.length));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [activeIndex, visibleItems.length]);

  const categories: Array<'Semua' | GalleryItem['category']> = [
    'Semua',
    'Unit Beruniform',
    'Aktiviti Sekolah',
    'Kehidupan Asrama',
  ];

  const activePhoto = activeIndex !== null ? visibleItems[activeIndex] : null;

  return (
    <section id="galeri" className="scroll-mt-20 py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold tracking-wider text-[#5B8F12] uppercase">
              Lensa Kampus &amp; Aktiviti
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-[#182012] sm:text-3xl">
              Galeri SMA Al-Hasanah
            </h2>
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label="Penapis galeri">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setActiveIndex(null);
                }}
                aria-pressed={category === cat}
                className={`min-h-[38px] rounded-xl px-3.5 text-xs font-semibold transition-colors ${
                  category === cat
                    ? 'bg-[#3D4A12] text-white'
                    : 'border border-[#DCE2D2] bg-white text-[#34401C] hover:bg-[#EDF2E2]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {visibleItems.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-[#CFD8C2] bg-white p-10 text-center text-sm text-[#556142]">
            Tiada foto dalam kategori ini.
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {visibleItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="group overflow-hidden rounded-2xl border border-[#DCE2D2] bg-white text-left transition-colors hover:border-[#6DA617]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#E9EFE0]">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    width={800}
                    height={600}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-3.5">
                  <p className="text-[11px] font-bold text-[#5B8F12]">{item.category}</p>
                  <h3 className="mt-0.5 text-sm font-bold text-[#182012]">{item.title}</h3>
                  <p className="mt-1 line-clamp-2 text-xs text-[#556142]">{item.caption}</p>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Modal Lightbox */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#10160B]/88 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveIndex(null);
          }}
        >
          <div className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-[#182012] text-white shadow-2xl">
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Tutup paparan foto"
              className="absolute top-3 right-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-black/60 text-white hover:bg-black/80"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="relative flex items-center justify-center bg-black">
              <img
                src={activePhoto.imageUrl}
                alt={activePhoto.title}
                width={1200}
                height={900}
                className="max-h-[72vh] w-auto object-contain"
              />
              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) =>
                        prev === null
                          ? null
                          : (prev - 1 + visibleItems.length) % visibleItems.length
                      )
                    }
                    aria-label="Foto sebelumnya"
                    className="absolute left-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) =>
                        prev === null ? null : (prev + 1) % visibleItems.length
                      )
                    }
                    aria-label="Foto seterusnya"
                    className="absolute right-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5">
              <p className="text-xs font-bold text-[#A9D94C]">{activePhoto.category}</p>
              <h3 className="mt-1 text-lg font-bold text-white">{activePhoto.title}</h3>
              <p className="mt-1 text-sm text-[#D6DFCA]">{activePhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
