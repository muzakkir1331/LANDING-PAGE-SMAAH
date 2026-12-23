import { AlertCircle, Cloud, Lock, ShieldCheck, SlidersHorizontal, UserCheck, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { DELIMA_DOMAIN } from '../config/delima';
import { useMode } from '../context/ModeContext';
import { isSupabaseConfigured } from '../lib/supabase';

export function DelimaLoginModal() {
  const {
    loginModalOpen,
    authError,
    closeLoginModal,
    loginWithSupabaseGoogle,
    loginWithDelima,
  } = useMode();
  const [emailInput, setEmailInput] = useState('');
  const [nameInput, setNameInput] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submittingOAuth, setSubmittingOAuth] = useState(false);

  useEffect(() => {
    if (!loginModalOpen) {
      setErrorMsg(null);
      setSubmittingOAuth(false);
      return;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLoginModal();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [loginModalOpen, closeLoginModal]);

  if (!loginModalOpen) return null;

  const displayError = errorMsg || authError;

  const handleSupabaseGoogleClick = async () => {
    setErrorMsg(null);
    setSubmittingOAuth(true);
    const res = await loginWithSupabaseGoogle();
    if (!res.ok && res.error) {
      setErrorMsg(res.error);
      setSubmittingOAuth(false);
    }
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const result = loginWithDelima({
      email: emailInput,
      name: nameInput || emailInput.split('@')[0],
      isDemo: !isSupabaseConfigured,
    });
    if (!result.ok && result.error) {
      setErrorMsg(result.error);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#182012]/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="delima-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeLoginModal();
      }}
    >
      <div className="relative w-full max-w-md rounded-2xl border border-[#DCE2D2] bg-white p-6 shadow-xl">
        <button
          type="button"
          onClick={closeLoginModal}
          aria-label="Tutup tetingkap log masuk DELIMa"
          className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-xl text-[#4F5B3E] hover:bg-[#F1F4E8]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EDF2E2] text-[#3D4A12]">
            <Lock className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 id="delima-modal-title" className="text-lg font-bold text-[#182012]">
              Log Masuk ID DELIMa Guru
            </h2>
            <p className="text-xs text-[#556142]">
              Khusus warga pendidik SMA Al-Hasanah (@{DELIMA_DOMAIN})
            </p>
          </div>
        </div>

        {displayError && (
          <div
            role="alert"
            className="mb-4 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
            <span>{displayError}</span>
          </div>
        )}

        {isSupabaseConfigured ? (
          <div className="space-y-3">
            <button
              type="button"
              onClick={handleSupabaseGoogleClick}
              disabled={submittingOAuth}
              className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#3D4A12] px-4 text-sm font-bold text-white transition-colors hover:bg-[#2F3A0D] disabled:opacity-60"
            >
              <Cloud className="h-4 w-4" aria-hidden="true" />
              {submittingOAuth
                ? 'Menghubungkan ke Google DELIMa...'
                : 'Teruskan dengan Google ID DELIMa'}
            </button>
            <p className="text-center text-xs text-[#556142]">
              Pengesahan rasmi melalui Supabase Auth. Hanya akaun @{DELIMA_DOMAIN} dibenarkan.
            </p>
          </div>
        ) : (
          <>
            <div className="mb-4 rounded-xl border border-[#E5D7AE] bg-[#FCF8EC] p-3.5 text-xs text-[#5E450A]">
              <p className="font-semibold text-[#4A3505]">
                Backend Supabase Belum Dikonfigurasi dalam `.env`
              </p>
              <p className="mt-1 leading-relaxed">
                Masukkan <code className="rounded bg-white px-1 py-0.5 font-mono">VITE_SUPABASE_URL</code> dan{' '}
                <code className="rounded bg-white px-1 py-0.5 font-mono">VITE_SUPABASE_ANON_KEY</code> dalam fail{' '}
                <code className="rounded bg-white px-1 py-0.5 font-mono">.env</code> serta jalankan{' '}
                <code className="rounded bg-white px-1 py-0.5 font-mono">supabase/schema.sql</code> untuk mengaktifkan log masuk Google DELIMa &amp; simpanan awan sebenar.
              </p>
            </div>

            <form onSubmit={handleManualSubmit} className="space-y-3">
              <div>
                <label
                  htmlFor="delima-email"
                  className="mb-1 block text-xs font-semibold text-[#2A350B]"
                >
                  E-mel ID DELIMa (Ujian Tempatan)
                </label>
                <input
                  id="delima-email"
                  type="email"
                  required
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder={`contoh: g-12345678@${DELIMA_DOMAIN}`}
                  className="min-h-[44px] w-full rounded-xl border border-[#D4DCC7] bg-[#F9FAF5] px-3.5 text-sm text-[#182012] placeholder:text-[#7D876E] focus:border-[#5B8F12] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="delima-name"
                  className="mb-1 block text-xs font-semibold text-[#2A350B]"
                >
                  Nama Paparan (Pilihan)
                </label>
                <input
                  id="delima-name"
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="Cikgu / Ustaz / Ustazah"
                  className="min-h-[44px] w-full rounded-xl border border-[#D4DCC7] bg-[#F9FAF5] px-3.5 text-sm text-[#182012] placeholder:text-[#7D876E] focus:border-[#5B8F12] focus:bg-white focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#3D4A12] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#2F3A0D]"
              >
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                Sahkan ID DELIMa &amp; Masuk
              </button>
            </form>

            <div className="mt-4 border-t border-[#E4E8DC] pt-4">
              <p className="mb-2 text-xs font-semibold text-[#556142]">
                Akses Pantas Pratonton (Ujian Tempatan):
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() =>
                    loginWithDelima({
                      email: 'g-guru.smaah@moe-dl.edu.my',
                      name: 'Guru SMAAH (Pratonton)',
                      isDemo: true,
                    })
                  }
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-[#D4DCC7] bg-[#F4F7ED] px-3 text-xs font-semibold text-[#2A350B] hover:bg-[#E8EEDB]"
                >
                  <UserCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Pratonton Guru
                </button>
                <button
                  type="button"
                  onClick={() =>
                    loginWithDelima({
                      email: 'admin.smaah@moe-dl.edu.my',
                      name: 'Admin SMAAH (Pratonton)',
                      isDemo: true,
                      forceAdminDemo: true,
                    })
                  }
                  className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border border-[#D9C796] bg-[#FCF7E8] px-3 text-xs font-semibold text-[#6B4E08] hover:bg-[#F5E8C3]"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                  Pratonton Admin
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
