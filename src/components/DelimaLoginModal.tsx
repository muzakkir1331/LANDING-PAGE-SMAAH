import { AlertCircle, Eye, EyeOff, KeyRound, Lock, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useMode } from '../context/ModeContext';

export function DelimaLoginModal() {
  const { loginModalOpen, closeLoginModal, loginWithPassword } = useMode();
  const [passwordInput, setPasswordInput] = useState('');
  const [nameInput, setNameInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!loginModalOpen) {
      setErrorMsg(null);
      setPasswordInput('');
      setShowPassword(false);
      return;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLoginModal();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [loginModalOpen, closeLoginModal]);

  if (!loginModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    const result = loginWithPassword(passwordInput, nameInput);
    if (!result.ok && result.error) {
      setErrorMsg(result.error);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#182012]/65 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="teacher-login-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeLoginModal();
      }}
    >
      <div className="relative w-full max-w-md rounded-2xl border border-[#DCE2D2] bg-white p-6 shadow-xl">
        <button
          type="button"
          onClick={closeLoginModal}
          aria-label="Tutup tetingkap log masuk guru"
          className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-xl text-[#4F5B3E] hover:bg-[#F1F4E8]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EDF2E2] text-[#3D4A12]">
            <Lock className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 id="teacher-login-title" className="text-lg font-bold text-[#182012]">
              Akses Mod Guru SMAAH
            </h2>
            <p className="text-xs text-[#556142]">
              Masukkan kata laluan rasmi guru SMA Al-Hasanah untuk meneruskan.
            </p>
          </div>
        </div>

        {errorMsg && (
          <div
            role="alert"
            className="mb-4 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
            <span>{errorMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="teacher-password"
              className="mb-1 block text-xs font-semibold text-[#2A350B]"
            >
              Kata Laluan Guru
            </label>
            <div className="relative">
              <input
                id="teacher-password"
                type={showPassword ? 'text' : 'password'}
                required
                autoFocus
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Masukkan kata laluan akses guru"
                className="min-h-[44px] w-full rounded-xl border border-[#D4DCC7] bg-[#F9FAF5] pr-11 pl-3.5 text-sm text-[#182012] placeholder:text-[#7D876E] focus:border-[#5B8F12] focus:bg-white focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Sembunyikan kata laluan' : 'Tunjukkan kata laluan'}
                className="absolute top-1/2 right-2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-[#556142] hover:bg-[#EDF2E2]"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          <div>
            <label
              htmlFor="teacher-name"
              className="mb-1 block text-xs font-semibold text-[#2A350B]"
            >
              Nama Guru (Pilihan)
            </label>
            <input
              id="teacher-name"
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="Contoh: Ustaz / Cikgu..."
              className="min-h-[44px] w-full rounded-xl border border-[#D4DCC7] bg-[#F9FAF5] px-3.5 text-sm text-[#182012] placeholder:text-[#7D876E] focus:border-[#5B8F12] focus:bg-white focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#3D4A12] px-4 text-sm font-bold text-white transition-colors hover:bg-[#2F3A0D]"
          >
            <KeyRound className="h-4 w-4" aria-hidden="true" />
            Masuk ke Mod Guru
          </button>
        </form>
      </div>
    </div>
  );
}
