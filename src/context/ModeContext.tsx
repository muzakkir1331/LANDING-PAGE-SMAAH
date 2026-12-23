import React, { createContext, useContext, useEffect, useState } from 'react';
import { verifyTeacherPassword } from '../config/delima';
import type { AppMode, DelimaUser } from '../types/content';

const SESSION_KEY = 'smaah_teacher_session_v2';

interface ModeContextValue {
  mode: AppMode;
  user: DelimaUser | null;
  loginModalOpen: boolean;
  openLoginModal: (targetMode?: 'teacher' | 'admin') => void;
  closeLoginModal: () => void;
  switchToParent: () => void;
  requestTeacherMode: () => void;
  requestAdminMode: () => void;
  loginWithPassword: (password: string, displayName?: string) => { ok: boolean; error?: string };
  logout: () => void;
}

const ModeContext = createContext<ModeContextValue | null>(null);

export function ModeProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<DelimaUser | null>(() => {
    try {
      const raw = window.sessionStorage.getItem(SESSION_KEY);
      if (!raw) return null;
      return JSON.parse(raw) as DelimaUser;
    } catch {
      return null;
    }
  });

  const [mode, setMode] = useState<AppMode>('parent');
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [pendingTarget, setPendingTarget] = useState<'teacher' | 'admin'>('teacher');

  useEffect(() => {
    try {
      if (user) {
        window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
      } else {
        window.sessionStorage.removeItem(SESSION_KEY);
      }
    } catch {
      // Abaikan jika sessionStorage disekat
    }
  }, [user]);

  const openLoginModal = (targetMode: 'teacher' | 'admin' = 'teacher') => {
    setPendingTarget(targetMode);
    setLoginModalOpen(true);
  };

  const closeLoginModal = () => {
    setLoginModalOpen(false);
  };

  const switchToParent = () => {
    setMode('parent');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const requestTeacherMode = () => {
    if (user) {
      setMode('teacher');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      openLoginModal('teacher');
    }
  };

  const requestAdminMode = () => {
    if (user && user.isAdmin) {
      setMode('admin');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      openLoginModal('admin');
    }
  };

  const loginWithPassword = (
    password: string,
    displayName?: string
  ): { ok: boolean; error?: string } => {
    if (!verifyTeacherPassword(password)) {
      return {
        ok: false,
        error: 'Kata laluan tidak sah. Sila masukkan kata laluan akses guru SMA Al-Hasanah yang betul.',
      };
    }

    const authenticatedUser: DelimaUser = {
      email: 'Kod Sekolah CFT8001',
      name: displayName?.trim() || 'Warga Pendidik SMAAH',
      isAdmin: true,
      isDemo: false,
    };

    setUser(authenticatedUser);
    setLoginModalOpen(false);
    setMode(pendingTarget === 'admin' ? 'admin' : 'teacher');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return { ok: true };
  };

  const logout = () => {
    setUser(null);
    setMode('parent');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <ModeContext.Provider
      value={{
        mode,
        user,
        loginModalOpen,
        openLoginModal,
        closeLoginModal,
        switchToParent,
        requestTeacherMode,
        requestAdminMode,
        loginWithPassword,
        logout,
      }}
    >
      {children}
    </ModeContext.Provider>
  );
}

export function useMode(): ModeContextValue {
  const ctx = useContext(ModeContext);
  if (!ctx) {
    throw new Error('useMode mesti digunakan di dalam ModeProvider');
  }
  return ctx;
}
