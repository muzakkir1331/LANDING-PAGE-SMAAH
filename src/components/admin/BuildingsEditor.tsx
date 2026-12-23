import { Save } from 'lucide-react';
import { useState } from 'react';
import { useContent } from '../../context/ContentContext';

export function BuildingsEditor({ onToast }: { onToast: (msg: string) => void }) {
  const { content, setBuildings } = useContent();
  const [selectedId, setSelectedId] = useState(content.buildings[0]?.id || '');

  const current = content.buildings.find((b) => b.id === selectedId) || content.buildings[0];

  const handleFieldChange = (field: 'name' | 'description' | 'coordinator' | 'notes', value: string) => {
    if (!current) return;
    setBuildings(
      content.buildings.map((b) => (b.id === current.id ? { ...b, [field]: value } : b))
    );
  };

  if (!current) return null;

  return (
    <div className="rounded-2xl border border-[#DCE2D2] bg-white p-6">
      <h3 className="text-base font-extrabold text-[#182012]">
        Sunting Maklumat Bangunan &amp; Penyelaras Peta 3D
      </h3>
      <p className="mt-1 text-xs text-[#556142]">
        Pilih mana-mana bangunan pada Peta Kampus 3D untuk mengemas kini penerangan awam atau nama
        Penyelaras Bilik Khas 2026.
      </p>

      <div className="mt-5 grid gap-5 lg:grid-cols-12">
        <div className="max-h-[420px] space-y-1.5 overflow-y-auto pr-1 lg:col-span-4">
          {content.buildings.map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setSelectedId(b.id)}
              className={`w-full rounded-xl px-3 py-2.5 text-left text-xs font-semibold transition-colors ${
                b.id === current.id
                  ? 'bg-[#3D4A12] text-white'
                  : 'bg-[#F9FAF5] text-[#2A350B] hover:bg-[#EDF2E2]'
              }`}
            >
              {b.shortLabel}
            </button>
          ))}
        </div>

        <div className="space-y-4 lg:col-span-8">
          <div>
            <label htmlFor="bld-name" className="mb-1 block text-xs font-semibold text-[#2A350B]">
              Nama Penuh Bangunan / Lokasi
            </label>
            <input
              id="bld-name"
              type="text"
              value={current.name}
              onChange={(e) => handleFieldChange('name', e.target.value)}
              className="min-h-[42px] w-full rounded-xl border border-[#D4DCC7] bg-[#F9FAF5] px-3 text-sm"
            />
          </div>

          <div>
            <label htmlFor="bld-desc" className="mb-1 block text-xs font-semibold text-[#2A350B]">
              Penerangan Lokasi (Dipaparkan di Mod Ibu Bapa &amp; Mod Guru)
            </label>
            <textarea
              id="bld-desc"
              rows={3}
              value={current.description}
              onChange={(e) => handleFieldChange('description', e.target.value)}
              className="w-full rounded-xl border border-[#D4DCC7] bg-[#F9FAF5] p-3 text-sm"
            />
          </div>

          <div>
            <label htmlFor="bld-coord" className="mb-1 block text-xs font-semibold text-[#2A350B]">
              Penyelaras Bilik Khas / Warden (Dipaparkan di Mod Guru Sahaja)
            </label>
            <input
              id="bld-coord"
              type="text"
              value={current.coordinator}
              onChange={(e) => handleFieldChange('coordinator', e.target.value)}
              className="min-h-[42px] w-full rounded-xl border border-[#D4DCC7] bg-[#F9FAF5] px-3 text-sm"
            />
          </div>

          <div>
            <label htmlFor="bld-notes" className="mb-1 block text-xs font-semibold text-[#2A350B]">
              Nota Tambahan (Pilihan)
            </label>
            <input
              id="bld-notes"
              type="text"
              value={current.notes || ''}
              onChange={(e) => handleFieldChange('notes', e.target.value)}
              className="min-h-[42px] w-full rounded-xl border border-[#D4DCC7] bg-[#F9FAF5] px-3 text-sm"
            />
          </div>

          <button
            type="button"
            onClick={() => onToast(`Maklumat 3D untuk "${current.shortLabel}" telah disimpan.`)}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#3D4A12] px-4 text-xs font-bold text-white hover:bg-[#2F3A0D]"
          >
            <Save className="h-4 w-4" aria-hidden="true" />
            Sahkan Perubahan Bangunan 3D
          </button>
        </div>
      </div>
    </div>
  );
}
