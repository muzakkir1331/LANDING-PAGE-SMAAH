import {
  AlertTriangle,
  ArrowLeft,
  Bell,
  Building2,
  Calendar,
  CheckCircle2,
  Cloud,
  CloudOff,
  Download,
  Image as ImageIcon,
  Link2,
  RefreshCw,
  RotateCcw,
  Upload,
} from 'lucide-react';
import { useRef, useState } from 'react';
import { useContent } from '../../context/ContentContext';
import { useMode } from '../../context/ModeContext';
import { AnnouncementsEditor } from './AnnouncementsEditor';
import { BuildingsEditor } from './BuildingsEditor';
import { CalendarEditor } from './CalendarEditor';
import { GalleryAndAccessEditor } from './GalleryAndAccessEditor';
import { PortalsEditor } from './PortalsEditor';

type AdminTab = 'announcements' | 'calendar' | 'portals' | 'buildings' | 'gallery';

export function AdminPanel() {
  const {
    content,
    syncStatus,
    syncError,
    isCloudEnabled,
    syncNow,
    exportContentJson,
    importContentJson,
    resetToDefault,
  } = useContent();
  const { user, requestTeacherMode, switchToParent } = useMode();
  const [activeTab, setActiveTab] = useState<AdminTab>('announcements');
  const [toast, setToast] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 4000);
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const res = await importContentJson(file);
    showToast(res.message);
    e.target.value = '';
  };

  const handleManualSync = async () => {
    const res = await syncNow();
    showToast(res.message);
  };

  const handleReset = () => {
    const confirmed = window.confirm(
      'Set semula semua suntingan kepada data asal Buku Panduan Pengurusan SMAAH 2026?'
    );
    if (confirmed) {
      resetToDefault();
      showToast('Semua kandungan telah diset semula kepada data rasmi 2026.');
    }
  };

  const tabs: Array<{ key: AdminTab; label: string; icon: React.ReactNode }> = [
    {
      key: 'announcements',
      label: 'Pengumuman & Profil',
      icon: <Bell className="h-4 w-4" aria-hidden="true" />,
    },
    {
      key: 'calendar',
      label: 'Takwim 2026',
      icon: <Calendar className="h-4 w-4" aria-hidden="true" />,
    },
    {
      key: 'portals',
      label: 'Pautan KPM & Guru',
      icon: <Link2 className="h-4 w-4" aria-hidden="true" />,
    },
    {
      key: 'buildings',
      label: 'Bangunan Peta 3D',
      icon: <Building2 className="h-4 w-4" aria-hidden="true" />,
    },
    {
      key: 'gallery',
      label: 'Galeri & Akses Admin',
      icon: <ImageIcon className="h-4 w-4" aria-hidden="true" />,
    },
  ];

  return (
    <div className="min-h-[80vh] bg-[#F4F6EE] py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Kepala Ruang Admin */}
        <div className="mb-6 rounded-2xl border border-[#D9C796] bg-white p-5 shadow-xs">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-xs font-bold tracking-wider text-[#9E7414] uppercase">
                  Ruang Suntingan Admin (CMS Dalaman)
                </p>
                {isCloudEnabled ? (
                  <span
                    className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-bold ${
                      syncStatus === 'error'
                        ? 'bg-red-100 text-red-800'
                        : syncStatus === 'saving' || syncStatus === 'loading'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-[#E6F4DF] text-[#1D5714]'
                    }`}
                  >
                    <Cloud className="h-3 w-3" aria-hidden="true" />
                    {syncStatus === 'saving'
                      ? 'Menyimpan ke Supabase...'
                      : syncStatus === 'loading'
                        ? 'Memuat turun Supabase...'
                        : syncStatus === 'error'
                          ? 'Ralat Segerak Supabase'
                          : 'Supabase Cloud Aktif (Real-Time)'}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-md bg-[#F3F4F6] px-2 py-0.5 text-[11px] font-bold text-[#4B5563]">
                    <CloudOff className="h-3 w-3" aria-hidden="true" />
                    Mod Tempatan (LocalStorage)
                  </span>
                )}
              </div>
              <h1 className="mt-1 text-2xl font-extrabold text-[#182012]">
                Pengurusan Kandungan Portal SMA Al-Hasanah
              </h1>
              <p className="mt-1 text-xs text-[#556142]">
                Log masuk sebagai <strong>{user?.email}</strong> | Kemas kini terakhir:{' '}
                {new Date(content.lastUpdated).toLocaleString('ms-MY')}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {isCloudEnabled && (
                <button
                  type="button"
                  onClick={handleManualSync}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#5B8F12] bg-[#EDF5E1] px-3 text-xs font-bold text-[#2A350B] hover:bg-[#DFEDC9]"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  Segerak Supabase
                </button>
              )}

              <button
                type="button"
                onClick={exportContentJson}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#D4DCC7] bg-[#F9FAF5] px-3 text-xs font-bold text-[#2A350B] hover:bg-[#EDF2E2]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Eksport JSON
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="application/json"
                onChange={handleImportFile}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#D4DCC7] bg-[#F9FAF5] px-3 text-xs font-bold text-[#2A350B] hover:bg-[#EDF2E2]"
              >
                <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                Import JSON
              </button>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3 text-xs font-bold text-red-800 hover:bg-red-100"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Set Semula Lalai
              </button>

              <button
                type="button"
                onClick={requestTeacherMode}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#3D4A12] px-3.5 text-xs font-bold text-white hover:bg-[#2F3A0D]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                Kembali ke Mod Guru
              </button>
            </div>
          </div>

          {syncError && (
            <div
              role="alert"
              className="mt-4 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-800"
            >
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
              <span>Ralat Supabase: {syncError}</span>
            </div>
          )}

          {!isCloudEnabled && (
            <div className="mt-4 rounded-xl border border-[#E5D7AE] bg-[#FCF8EC] px-4 py-3 text-xs text-[#5E450A]">
              <p className="font-bold text-[#4A3505]">
                Cara Aktifkan Penyimpanan Awan Supabase (Real-Time untuk Semua Pengguna):
              </p>
              <ul className="mt-1.5 list-disc space-y-1 pl-5 marker:text-[#B88A1E]">
                <li>
                  Jalankan skrip <code className="rounded bg-white px-1 font-mono">supabase/schema.sql</code> di
                  Supabase Dashboard (SQL Editor).
                </li>
                <li>
                  Aktifkan penyedia <strong>Google</strong> di Supabase Authentication dan masukkan e-mel Admin
                  DELIMa rasmi dalam jadual <code className="rounded bg-white px-1 font-mono">admin_users</code>.
                </li>
                <li>
                  Salin <code className="rounded bg-white px-1 font-mono">.env.example</code> kepada{' '}
                  <code className="rounded bg-white px-1 font-mono">.env</code> dan isi{' '}
                  <code className="rounded bg-white px-1 font-mono">VITE_SUPABASE_URL</code> serta{' '}
                  <code className="rounded bg-white px-1 font-mono">VITE_SUPABASE_ANON_KEY</code>.
                </li>
              </ul>
            </div>
          )}

          {toast && (
            <div
              role="status"
              className="mt-4 flex items-center gap-2 rounded-xl border border-[#BBD48D] bg-[#EEF6DF] px-4 py-2.5 text-xs font-bold text-[#2A350B]"
            >
              <CheckCircle2 className="h-4 w-4 text-[#5B8F12]" aria-hidden="true" />
              {toast}
            </div>
          )}
        </div>

        {/* Susun Atur Tab Sisi + Ruang Suntingan */}
        <div className="grid gap-6 lg:grid-cols-12">
          <aside className="lg:col-span-3">
            <nav
              aria-label="Bahagian suntingan admin"
              className="space-y-1.5 rounded-2xl border border-[#DCE2D2] bg-white p-3"
            >
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveTab(tab.key)}
                  aria-current={activeTab === tab.key ? 'page' : undefined}
                  className={`flex min-h-[44px] w-full items-center gap-2.5 rounded-xl px-3.5 text-left text-xs font-bold transition-colors ${
                    activeTab === tab.key
                      ? 'bg-[#3D4A12] text-white'
                      : 'text-[#2A350B] hover:bg-[#F1F4E8]'
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}

              <div className="mt-3 border-t border-[#E4E8DC] pt-3">
                <button
                  type="button"
                  onClick={switchToParent}
                  className="flex min-h-[42px] w-full items-center justify-center rounded-xl border border-[#D4DCC7] bg-[#F9FAF5] px-3 text-xs font-bold text-[#2A350B] hover:bg-[#EDF2E2]"
                >
                  Pratonton Mod Ibu Bapa
                </button>
              </div>
            </nav>
          </aside>

          <div className="lg:col-span-9">
            {activeTab === 'announcements' && <AnnouncementsEditor onToast={showToast} />}
            {activeTab === 'calendar' && <CalendarEditor onToast={showToast} />}
            {activeTab === 'portals' && <PortalsEditor onToast={showToast} />}
            {activeTab === 'buildings' && <BuildingsEditor onToast={showToast} />}
            {activeTab === 'gallery' && <GalleryAndAccessEditor onToast={showToast} />}
          </div>
        </div>
      </div>
    </div>
  );
}
