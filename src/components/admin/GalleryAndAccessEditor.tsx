import { Eye, EyeOff, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useContent } from '../../context/ContentContext';
import type { GalleryItem } from '../../types/content';

export function GalleryAndAccessEditor({ onToast }: { onToast: (msg: string) => void }) {
  const { content, setGallery } = useContent();

  // Tambah Foto Baharu
  const [title, setTitle] = useState('');
  const [caption, setCaption] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [category, setCategory] = useState<GalleryItem['category']>('Aktiviti Sekolah');

  const handleAddPhoto = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !imageUrl.trim()) return;
    const item: GalleryItem = {
      id: `gal-${Date.now()}`,
      title: title.trim(),
      caption: caption.trim() || title.trim(),
      category,
      imageUrl: imageUrl.trim(),
      visible: true,
    };
    setGallery([item, ...content.gallery]);
    setTitle('');
    setCaption('');
    setImageUrl('');
    onToast('Foto baharu berjaya ditambah ke galeri.');
  };

  const toggleVisible = (id: string) => {
    setGallery(content.gallery.map((g) => (g.id === id ? { ...g, visible: !g.visible } : g)));
    onToast('Status paparan foto dikemas kini.');
  };

  const deletePhoto = (id: string) => {
    setGallery(content.gallery.filter((g) => g.id !== id));
    onToast('Foto telah dipadam daripada galeri.');
  };

  return (
    <div className="rounded-2xl border border-[#DCE2D2] bg-white p-6">
      <h3 className="text-base font-extrabold text-[#182012]">Pengurusan Galeri Foto</h3>
      <form onSubmit={handleAddPhoto} className="mt-4 grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="gal-title" className="mb-1 block text-xs font-semibold text-[#2A350B]">
            Tajuk Foto
          </label>
          <input
            id="gal-title"
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Contoh: Majlis Anugerah Kecemerlangan 2026"
            className="min-h-[42px] w-full rounded-xl border border-[#D4DCC7] bg-[#F9FAF5] px-3 text-sm"
          />
        </div>
        <div>
          <label htmlFor="gal-cat" className="mb-1 block text-xs font-semibold text-[#2A350B]">
            Kategori
          </label>
          <select
            id="gal-cat"
            value={category}
            onChange={(e) => setCategory(e.target.value as GalleryItem['category'])}
            className="min-h-[42px] w-full rounded-xl border border-[#D4DCC7] bg-[#F9FAF5] px-3 text-xs font-semibold"
          >
            <option value="Unit Beruniform">Unit Beruniform</option>
            <option value="Aktiviti Sekolah">Aktiviti Sekolah</option>
            <option value="Kehidupan Asrama">Kehidupan Asrama</option>
            <option value="Kampus">Kampus</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="gal-url" className="mb-1 block text-xs font-semibold text-[#2A350B]">
            URL Imej (/images/... atau https://...)
          </label>
          <input
            id="gal-url"
            type="text"
            required
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="/images/dron-1.jpg atau pautan imej luaran"
            className="min-h-[42px] w-full rounded-xl border border-[#D4DCC7] bg-[#F9FAF5] px-3 text-sm"
          />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="gal-cap" className="mb-1 block text-xs font-semibold text-[#2A350B]">
            Kapsyen Ringkas
          </label>
          <input
            id="gal-cap"
            type="text"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Keterangan aktiviti untuk paparan ibu bapa"
            className="min-h-[42px] w-full rounded-xl border border-[#D4DCC7] bg-[#F9FAF5] px-3 text-sm"
          />
        </div>
        <div className="sm:col-span-2">
          <button
            type="submit"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#3D4A12] px-4 text-xs font-bold text-white hover:bg-[#2F3A0D]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Tambah ke Galeri
          </button>
        </div>
      </form>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {content.gallery.map((g) => (
          <div
            key={g.id}
            className="flex items-center gap-3 rounded-xl border border-[#E4E8DC] bg-[#F9FAF5] p-3"
          >
            <img
              src={g.imageUrl}
              alt={g.title}
              width={80}
              height={60}
              className="h-14 w-20 shrink-0 rounded-lg object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs font-bold text-[#182012]">{g.title}</p>
              <p className="text-[11px] text-[#556142]">
                {g.category} | {g.visible ? 'Dipaparkan' : 'Disembunyikan'}
              </p>
            </div>
            <button
              type="button"
              onClick={() => toggleVisible(g.id)}
              aria-label={g.visible ? `Sembunyikan ${g.title}` : `Paparkan ${g.title}`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#D4DCC7] bg-white text-[#2A350B]"
            >
              {g.visible ? (
                <Eye className="h-4 w-4" aria-hidden="true" />
              ) : (
                <EyeOff className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={() => deletePhoto(g.id)}
              aria-label={`Padam ${g.title}`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-red-200 bg-white text-red-700"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
