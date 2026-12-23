import { Plus, Save, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { useContent } from '../../context/ContentContext';
import type { AnnouncementItem } from '../../types/content';

export function AnnouncementsEditor({ onToast }: { onToast: (msg: string) => void }) {
  const { content, updateProfile, setAnnouncements } = useContent();

  // Borang Pengumuman Baharu
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [date, setDate] = useState('');
  const [audience, setAudience] = useState<AnnouncementItem['audience']>('all');
  const [priority, setPriority] = useState<AnnouncementItem['priority']>('normal');

  // Borang Profil Sekolah
  const [profileForm, setProfileForm] = useState(content.profile);

  const handleAddAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim()) return;
    const next: AnnouncementItem = {
      id: `ann-${Date.now()}`,
      title: title.trim(),
      summary: summary.trim(),
      date: date.trim() || 'Terkini 2026',
      audience,
      priority,
    };
    setAnnouncements([next, ...content.announcements]);
    setTitle('');
    setSummary('');
    setDate('');
    setAudience('all');
    setPriority('normal');
    onToast('Pengumuman baharu berjaya diterbitkan.');
  };

  const handleDeleteAnnouncement = (id: string) => {
    setAnnouncements(content.announcements.filter((a) => a.id !== id));
    onToast('Pengumuman telah dipadam.');
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(profileForm);
    onToast('Profil dan maklumat rasmi sekolah telah dikemas kini.');
  };

  return (
    <div className="space-y-8">
      {/* Bahagian 1: Tambah Pengumuman */}
      <div className="rounded-2xl border border-[#DCE2D2] bg-white p-6">
        <h3 className="text-base font-extrabold text-[#182012]">Tambah Pengumuman Terkini</h3>
        <p className="mt-1 text-xs text-[#556142]">
          Pengumuman akan terpapar serta-merta pada Mod Ibu Bapa dan/atau Mod Guru mengikut sasaran.
        </p>

        <form onSubmit={handleAddAnnouncement} className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label htmlFor="ann-title" className="mb-1 block text-xs font-semibold text-[#2A350B]">
              Tajuk Pengumuman
            </label>
            <input
              id="ann-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Contoh: Makluman Cuti Peristiwa & Balik Bermalam"
              className="min-h-[42px] w-full rounded-xl border border-[#D4DCC7] bg-[#F9FAF5] px-3 text-sm focus:border-[#5B8F12] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="ann-summary" className="mb-1 block text-xs font-semibold text-[#2A350B]">
              Ringkasan Kandungan
            </label>
            <textarea
              id="ann-summary"
              required
              rows={2}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Nyatakan tarikh, masa, atau tindakan ibu bapa / guru..."
              className="w-full rounded-xl border border-[#D4DCC7] bg-[#F9FAF5] p-3 text-sm focus:border-[#5B8F12] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="ann-date" className="mb-1 block text-xs font-semibold text-[#2A350B]">
              Label Tarikh
            </label>
            <input
              id="ann-date"
              type="text"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              placeholder="Contoh: 15 Mac 2026"
              className="min-h-[42px] w-full rounded-xl border border-[#D4DCC7] bg-[#F9FAF5] px-3 text-sm focus:border-[#5B8F12] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label htmlFor="ann-aud" className="mb-1 block text-xs font-semibold text-[#2A350B]">
                Sasaran
              </label>
              <select
                id="ann-aud"
                value={audience}
                onChange={(e) => setAudience(e.target.value as AnnouncementItem['audience'])}
                className="min-h-[42px] w-full rounded-xl border border-[#D4DCC7] bg-[#F9FAF5] px-2.5 text-xs font-semibold"
              >
                <option value="all">Semua Mod</option>
                <option value="parent">Ibu Bapa Sahaja</option>
                <option value="teacher">Guru Sahaja</option>
              </select>
            </div>
            <div>
              <label htmlFor="ann-prio" className="mb-1 block text-xs font-semibold text-[#2A350B]">
                Keutamaan
              </label>
              <select
                id="ann-prio"
                value={priority}
                onChange={(e) => setPriority(e.target.value as AnnouncementItem['priority'])}
                className="min-h-[42px] w-full rounded-xl border border-[#D4DCC7] bg-[#F9FAF5] px-2.5 text-xs font-semibold"
              >
                <option value="normal">Biasa</option>
                <option value="important">Penting</option>
              </select>
            </div>
          </div>

          <div className="sm:col-span-2">
            <button
              type="submit"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#3D4A12] px-4 text-xs font-bold text-white hover:bg-[#2F3A0D]"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Terbitkan Pengumuman
            </button>
          </div>
        </form>

        {/* Senarai Pengumuman Aktif */}
        <div className="mt-6 space-y-2.5 border-t border-[#E4E8DC] pt-5">
          <h4 className="text-xs font-bold tracking-wider text-[#556142] uppercase">
            Senarai Pengumuman Aktif ({content.announcements.length})
          </h4>
          {content.announcements.length === 0 ? (
            <p className="text-xs text-[#6B765B]">Tiada pengumuman aktif.</p>
          ) : (
            content.announcements.map((item) => (
              <div
                key={item.id}
                className="flex items-start justify-between gap-3 rounded-xl border border-[#E4E8DC] bg-[#F9FAF5] p-3.5"
              >
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#5B8F12]">
                    {item.date} | Sasaran: {item.audience} | {item.priority}
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-[#182012]">{item.title}</p>
                  <p className="mt-0.5 text-xs text-[#4F5B3E]">{item.summary}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteAnnouncement(item.id)}
                  aria-label={`Padam pengumuman ${item.title}`}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-red-200 bg-white text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Bahagian 2: Sunting Profil Rasmi Sekolah */}
      <div className="rounded-2xl border border-[#DCE2D2] bg-white p-6">
        <h3 className="text-base font-extrabold text-[#182012]">
          Sunting Profil &amp; Hubungi Rasmi Sekolah
        </h3>
        <form onSubmit={handleSaveProfile} className="mt-4 grid gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="prof-phone" className="mb-1 block text-xs font-semibold text-[#2A350B]">
              Telefon / Faks Pejabat
            </label>
            <input
              id="prof-phone"
              type="text"
              value={profileForm.phone}
              onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
              className="min-h-[42px] w-full rounded-xl border border-[#D4DCC7] bg-[#F9FAF5] px-3 text-sm"
            />
          </div>
          <div>
            <label htmlFor="prof-email" className="mb-1 block text-xs font-semibold text-[#2A350B]">
              E-mel Rasmi Sekolah
            </label>
            <input
              id="prof-email"
              type="email"
              value={profileForm.email}
              onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
              className="min-h-[42px] w-full rounded-xl border border-[#D4DCC7] bg-[#F9FAF5] px-3 text-sm"
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="prof-address" className="mb-1 block text-xs font-semibold text-[#2A350B]">
              Alamat Rasmi
            </label>
            <input
              id="prof-address"
              type="text"
              value={profileForm.address}
              onChange={(e) => setProfileForm({ ...profileForm, address: e.target.value })}
              className="min-h-[42px] w-full rounded-xl border border-[#D4DCC7] bg-[#F9FAF5] px-3 text-sm"
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="prof-msg" className="mb-1 block text-xs font-semibold text-[#2A350B]">
              Kata Alu-aluan Pengetua
            </label>
            <textarea
              id="prof-msg"
              rows={3}
              value={profileForm.principalMessage}
              onChange={(e) =>
                setProfileForm({ ...profileForm, principalMessage: e.target.value })
              }
              className="w-full rounded-xl border border-[#D4DCC7] bg-[#F9FAF5] p-3 text-sm"
            />
          </div>
          <div className="sm:col-span-2">
            <button
              type="submit"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#3D4A12] px-4 text-xs font-bold text-white hover:bg-[#2F3A0D]"
            >
              <Save className="h-4 w-4" aria-hidden="true" />
              Simpan Perubahan Profil
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
