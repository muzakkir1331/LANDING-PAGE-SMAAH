import { Plus, Save, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useContent } from '../../context/ContentContext';
import type { PortalLink } from '../../types/content';

export function PortalsEditor({ onToast }: { onToast: (msg: string) => void }) {
  const { content, setPortals } = useContent();
  const [name, setName] = useState('');
  const [shortCode, setShortCode] = useState('');
  const [url, setUrl] = useState('');
  const [category, setCategory] = useState<PortalLink['category']>('Kurikulum & PdPc');
  const [description, setDescription] = useState('');
  const [pic, setPic] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !url.trim()) return;
    const item: PortalLink = {
      id: `portal-${Date.now()}`,
      name: name.trim(),
      shortCode: shortCode.trim() || name.trim().slice(0, 8),
      url: url.trim(),
      category,
      description: description.trim() || 'Pautan rasmi dalaman guru SMA Al-Hasanah.',
      pic: pic.trim() || undefined,
    };
    setPortals([item, ...content.portals]);
    setName('');
    setShortCode('');
    setUrl('');
    setDescription('');
    setPic('');
    onToast('Pautan sistem guru baharu berjaya ditambah.');
  };

  const handleUrlChange = (id: string, newUrl: string) => {
    setPortals(
      content.portals.map((p) =>
        p.id === id ? { ...p, url: newUrl, isPlaceholderUrl: false } : p
      )
    );
  };

  const handleDelete = (id: string) => {
    setPortals(content.portals.filter((p) => p.id !== id));
    onToast('Pautan sistem telah dipadam.');
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[#DCE2D2] bg-white p-6">
        <h3 className="text-base font-extrabold text-[#182012]">
          Tambah Pautan Pantas Guru (Google Drive / Borang / Sistem KPM)
        </h3>
        <form onSubmit={handleAdd} className="mt-4 grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="p-name" className="mb-1 block text-xs font-semibold text-[#2A350B]">
              Nama Sistem / Folder
            </label>
            <input
              id="p-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Contoh: Borang Tempahan Makmal Komputer"
              className="min-h-[42px] w-full rounded-xl border border-[#D4DCC7] bg-[#F9FAF5] px-3 text-sm"
            />
          </div>
          <div>
            <label htmlFor="p-code" className="mb-1 block text-xs font-semibold text-[#2A350B]">
              Kod Ringkas
            </label>
            <input
              id="p-code"
              type="text"
              value={shortCode}
              onChange={(e) => setShortCode(e.target.value)}
              placeholder="Contoh: ICT-BOOK"
              className="min-h-[42px] w-full rounded-xl border border-[#D4DCC7] bg-[#F9FAF5] px-3 text-sm"
            />
          </div>
          <div>
            <label htmlFor="p-url" className="mb-1 block text-xs font-semibold text-[#2A350B]">
              URL Rasmi (https://...)
            </label>
            <input
              id="p-url"
              type="url"
              required
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://drive.google.com/..."
              className="min-h-[42px] w-full rounded-xl border border-[#D4DCC7] bg-[#F9FAF5] px-3 text-sm"
            />
          </div>
          <div>
            <label htmlFor="p-cat" className="mb-1 block text-xs font-semibold text-[#2A350B]">
              Kategori
            </label>
            <select
              id="p-cat"
              value={category}
              onChange={(e) => setCategory(e.target.value as PortalLink['category'])}
              className="min-h-[42px] w-full rounded-xl border border-[#D4DCC7] bg-[#F9FAF5] px-3 text-xs font-semibold"
            >
              <option value="Pentadbiran & Data">Pentadbiran &amp; Data</option>
              <option value="Kurikulum & PdPc">Kurikulum &amp; PdPc</option>
              <option value="HEM & Disiplin">HEM &amp; Disiplin</option>
              <option value="Kokurikulum & Sekolah">Kokurikulum &amp; Sekolah</option>
            </select>
          </div>
          <div>
            <label htmlFor="p-pic" className="mb-1 block text-xs font-semibold text-[#2A350B]">
              Penyelaras / PIC (Pilihan)
            </label>
            <input
              id="p-pic"
              type="text"
              value={pic}
              onChange={(e) => setPic(e.target.value)}
              placeholder="Nama guru penyelaras"
              className="min-h-[42px] w-full rounded-xl border border-[#D4DCC7] bg-[#F9FAF5] px-3 text-sm"
            />
          </div>
          <div>
            <label htmlFor="p-desc" className="mb-1 block text-xs font-semibold text-[#2A350B]">
              Penerangan Ringkas
            </label>
            <input
              id="p-desc"
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Fungsi sistem atau pautan ini"
              className="min-h-[42px] w-full rounded-xl border border-[#D4DCC7] bg-[#F9FAF5] px-3 text-sm"
            />
          </div>
          <div className="sm:col-span-2">
            <button
              type="submit"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#3D4A12] px-4 text-xs font-bold text-white hover:bg-[#2F3A0D]"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Tambah Pautan Guru
            </button>
          </div>
        </form>
      </div>

      {/* Kemas kini URL pautan sedia ada */}
      <div className="rounded-2xl border border-[#DCE2D2] bg-white p-6">
        <h3 className="text-base font-extrabold text-[#182012]">
          Kemas Kini URL Pautan Sedia Ada ({content.portals.length})
        </h3>
        <div className="mt-4 space-y-3">
          {content.portals.map((p) => (
            <div
              key={p.id}
              className="rounded-xl border border-[#E4E8DC] bg-[#F9FAF5] p-3.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="rounded bg-[#3D4A12] px-2 py-0.5 text-[11px] font-bold text-white">
                    {p.shortCode}
                  </span>
                  <span className="ml-2 text-sm font-bold text-[#182012]">{p.name}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(p.id)}
                  aria-label={`Padam pautan ${p.name}`}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-red-200 bg-white text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
              <div className="mt-2.5 flex flex-col gap-2 sm:flex-row">
                <input
                  type="url"
                  aria-label={`URL untuk ${p.name}`}
                  value={p.url}
                  onChange={(e) => handleUrlChange(p.id, e.target.value)}
                  className="min-h-[38px] flex-1 rounded-lg border border-[#D4DCC7] bg-white px-3 text-xs text-[#182012]"
                />
                <button
                  type="button"
                  onClick={() => onToast(`URL ${p.shortCode} telah disimpan.`)}
                  className="inline-flex min-h-[38px] items-center justify-center gap-1 rounded-lg bg-[#EDF2E2] px-3 text-xs font-bold text-[#2A350B] hover:bg-[#DDE7CB]"
                >
                  <Save className="h-3.5 w-3.5" aria-hidden="true" />
                  Disimpan
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
