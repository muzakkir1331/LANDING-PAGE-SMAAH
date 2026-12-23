import React, { createContext, useContext, useEffect, useState } from 'react';
import { DELIMA_DOMAIN, isValidDelimaEmail } from '../config/delima';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import { checkIsCloudAdmin } from '../services/contentStorage';
import type { AppMode, DelimaUser } from '../types/content';
import { useContent } from './ContentContext';

const SESSION_KEY = 'smaah_delima_session_v1';

interface ModeContextValue {
  mode: AppMode;
  user: DelimaUser | null;
  authError: string | null;
  loginModalOpen: boolean;
  openLoginModal: (targetMode?: 'teacher' | 'admin') => void;
  closeLoginModal: () => void;
  switchToParent: () => void;
  requestTeacherMode: () => void;
  requestAdminMode: () => void;
  loginWithSupabaseGoogle: () => Promise<{ ok: boolean; error?: string }>;
  loginWithDelima: (payload: {
    email: string;
    name: string;
    picture?: string;
    isDemo?: boolean;
    forceAdminDemo?: boolean;
  }) => { ok: boolean; error?: string };
  logout: () => void;
}

const ModeContext = createContext<ModeContextValue | null>(null);

export function ModeProvider({ children }: { children: React.ReactNode }) {
  const { content } = useContent();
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
  const [authError, setAuthError] = useState<string | null>(null);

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

  // Segerakkan sesi Supabase Auth (Google DELIMa OAuth) secara automatik
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;

    const handleSessionUser = async (sbUser: {
      email?: string;
      user_metadata?: Record<string, unknown>;
    } | null) => {
      if (!sbUser?.email) return;
      const cleanEmail = sbUser.email.trim().toLowerCase();

      if (!isValidDelimaEmail(cleanEmail)) {
        await supabase?.auth.signOut();
        setUser(null);
        setAuthError(
          `Akaun ${cleanEmail} ditolak. Sila log masuk menggunakan ID DELIMa rasmi (@${DELIMA_DOMAIN}) sahaja.`
        );
        setLoginModalOpen(true);
        return;
      }

      const cloudAdmin = await checkIsCloudAdmin(cleanEmail);
      const localAdmins = content.adminEmails.map((e) => e.trim().toLowerCase());
      const isAdmin = cloudAdmin !== null ? cloudAdmin : localAdmins.includes(cleanEmail);

      const displayName =
        typeof sbUser.user_metadata?.full_name === 'string'
          ? sbUser.user_metadata.full_name
          : cleanEmail.split('@')[0];
      const picture =
        typeof sbUser.user_metadata?.avatar_url === 'string'
          ? sbUser.user_metadata.avatar_url
          : undefined;

      setAuthError(null);
      setUser({
        email: cleanEmail,
        name: displayName,
        picture,
        isAdmin,
        isDemo: false,
      });
      setLoginModalOpen(false);
      setMode((prev) => (prev === 'parent' ? 'teacher' : prev));
    };

    void supabase.auth.getSession().then(({ data }) => {
      if (data.session?.user) {
        void handleSessionUser(data.session.user);
      }
    });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        void handleSessionUser(session.user);
      }
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, [content.adminEmails]);

  const openLoginModal = (targetMode: 'teacher' | 'admin' = 'teacher') => {
    setPendingTarget(targetMode);
    setAuthError(null);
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

  const loginWithSupabaseGoogle = async (): Promise<{ ok: boolean; error?: string }> => {
    if (!isSupabaseConfigured || !supabase) {
      return {
        ok: false,
        error: 'Supabase belum dikonfigurasi dalam fail .env.',
      };
    }

    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin,
        queryParams: {
          hd: DELIMA_DOMAIN,
          prompt: 'select_account',
        },
      },
    });

    if (error) {
      return { ok: false, error: error.message };
    }
    return { ok: true };
  };

  const loginWithDelima = ({
    email,
    name,
    picture,
    isDemo = false,
    forceAdminDemo = false,
  }: {
    email: string;
    name: string;
    picture?: string;
    isDemo?: boolean;
    forceAdminDemo?: boolean;
  }): { ok: boolean; error?: string } => {
    const cleanEmail = email.trim().toLowerCase();
    if (!isValidDelimaEmail(cleanEmail)) {
      return {
        ok: false,
        error: `Akses ditolak. Sila gunakan e-mel rasmi ID DELIMa yang berakhir dengan @${DELIMA_DOMAIN} sahaja.`,
      };
    }

    const normalizedAdmins = content.adminEmails.map((e) => e.trim().toLowerCase());
    const isAdmin = forceAdminDemo || normalizedAdmins.includes(cleanEmail);

    const authenticatedUser: DelimaUser = {
      email: cleanEmail,
      name: name.trim() || cleanEmail.split('@')[0],
      picture,
      isAdmin,
      isDemo,
    };

    setAuthError(null);
    setUser(authenticatedUser);
    setLoginModalOpen(false);

    if (pendingTarget === 'admin' && isAdmin) {
      setMode('admin');
    } else {
      setMode('teacher');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return { ok: true };
  };

  const logout = () => {
    if (isSupabaseConfigured && supabase) {
      void supabase.auth.signOut();
    }
    setUser(null);
    setMode('parent');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <ModeContext.Provider
      value={{
        mode,
        user,
        authError,
        loginModalOpen,
        openLoginModal,
        closeLoginModal,
        switchToParent,
        requestTeacherMode,
        requestAdminMode,
        loginWithSupabaseGoogle,
        loginWithDelima,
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
