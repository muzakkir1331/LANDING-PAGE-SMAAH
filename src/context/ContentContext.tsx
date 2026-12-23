import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import {
  fetchCloudContent,
  localContentStorage,
  saveCloudContent,
  subscribeToCloudContent,
  syncAdminEmailsToCloud,
  validateImportedContent,
  type SyncStatus,
} from '../services/contentStorage';
import type {
  AnnouncementItem,
  CalendarEvent,
  CampusBuilding,
  GalleryItem,
  PortalLink,
  SchoolProfile,
  SiteContentState,
} from '../types/content';

interface ContentContextValue {
  content: SiteContentState;
  syncStatus: SyncStatus;
  syncError: string | null;
  isCloudEnabled: boolean;
  updateProfile: (profile: SchoolProfile) => void;
  setAnnouncements: (items: AnnouncementItem[]) => void;
  setCalendarEvents: (items: CalendarEvent[]) => void;
  setBuildings: (items: CampusBuilding[]) => void;
  setPortals: (items: PortalLink[]) => void;
  setGallery: (items: GalleryItem[]) => void;
  setAdminEmails: (emails: string[]) => void;
  syncNow: () => Promise<{ ok: boolean; message: string }>;
  exportContentJson: () => void;
  importContentJson: (file: File) => Promise<{ ok: boolean; message: string }>;
  resetToDefault: () => void;
}

const ContentContext = createContext<ContentContextValue | null>(null);

export function ContentProvider({ children }: { children: React.ReactNode }) {
  const [content, setContent] = useState<SiteContentState>(() => localContentStorage.load());
  const [syncStatus, setSyncStatus] = useState<SyncStatus>(
    isSupabaseConfigured ? 'loading' : 'local'
  );
  const [syncError, setSyncError] = useState<string | null>(null);

  // Muat turun data terkini daripada Supabase semasa aplikasi dibuka + langgan Realtime
  useEffect(() => {
    if (!isSupabaseConfigured) return;

    let active = true;
    void (async () => {
      setSyncStatus('loading');
      const { data, error } = await fetchCloudContent();
      if (!active) return;

      if (error) {
        setSyncStatus('error');
        setSyncError(error);
      } else {
        if (data) {
          setContent(data);
        }
        setSyncStatus('synced');
        setSyncError(null);
      }
    })();

    const unsubscribe = subscribeToCloudContent((nextState) => {
      if (!active) return;
      setContent(nextState);
      setSyncStatus('synced');
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  const persistState = useCallback(async (nextState: SiteContentState) => {
    localContentStorage.save(nextState);

    if (!isSupabaseConfigured || !supabase) {
      setSyncStatus('local');
      return;
    }

    setSyncStatus('saving');
    setSyncError(null);
    const { data: sessionData } = await supabase.auth.getSession();
    const email = sessionData.session?.user?.email;
    const res = await saveCloudContent(nextState, email);

    if (!res.ok) {
      setSyncStatus('error');
      setSyncError(
        res.error ||
          'Gagal menyimpan ke Supabase. Pastikan anda log masuk dengan akaun DELIMa Admin yang sah.'
      );
    } else {
      setSyncStatus('synced');
      setSyncError(null);
    }
  }, []);

  const updateWithTimestamp = useCallback(
    (updater: (prev: SiteContentState) => SiteContentState) => {
      setContent((prev) => {
        const next: SiteContentState = {
          ...updater(prev),
          lastUpdated: new Date().toISOString(),
        };
        void persistState(next);
        return next;
      });
    },
    [persistState]
  );

  const updateProfile = (profile: SchoolProfile) => {
    updateWithTimestamp((prev) => ({ ...prev, profile }));
  };

  const setAnnouncements = (announcements: AnnouncementItem[]) => {
    updateWithTimestamp((prev) => ({ ...prev, announcements }));
  };

  const setCalendarEvents = (calendarEvents: CalendarEvent[]) => {
    updateWithTimestamp((prev) => ({ ...prev, calendarEvents }));
  };

  const setBuildings = (buildings: CampusBuilding[]) => {
    updateWithTimestamp((prev) => ({ ...prev, buildings }));
  };

  const setPortals = (portals: PortalLink[]) => {
    updateWithTimestamp((prev) => ({ ...prev, portals }));
  };

  const setGallery = (gallery: GalleryItem[]) => {
    updateWithTimestamp((prev) => ({ ...prev, gallery }));
  };

  const setAdminEmails = (adminEmails: string[]) => {
    updateWithTimestamp((prev) => ({ ...prev, adminEmails }));
    if (isSupabaseConfigured) {
      void syncAdminEmailsToCloud(adminEmails);
    }
  };

  const syncNow = async (): Promise<{ ok: boolean; message: string }> => {
    if (!isSupabaseConfigured || !supabase) {
      return {
        ok: false,
        message: 'Supabase belum dikonfigurasi. Tetapkan VITE_SUPABASE_URL & VITE_SUPABASE_ANON_KEY dalam .env.',
      };
    }

    setSyncStatus('saving');
    const { data: sessionData } = await supabase.auth.getSession();
    const res = await saveCloudContent(content, sessionData.session?.user?.email);
    if (!res.ok) {
      setSyncStatus('error');
      setSyncError(res.error || 'Ralat segerak Supabase.');
      return { ok: false, message: `Gagal segerak ke Supabase: ${res.error}` };
    }
    setSyncStatus('synced');
    setSyncError(null);
    return { ok: true, message: 'Semua kandungan berjaya disegerakkan ke Supabase.' };
  };

  const exportContentJson = () => {
    const blob = new Blob([JSON.stringify(content, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `smaah-content-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const importContentJson = async (file: File): Promise<{ ok: boolean; message: string }> => {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as unknown;
      const validated = validateImportedContent(parsed);
      if (!validated) {
        return {
          ok: false,
          message: 'Format fail JSON tidak sah. Pastikan fail dieksport daripada Ruang Admin SMAAH.',
        };
      }
      setContent(validated);
      await persistState(validated);
      return { ok: true, message: 'Data kandungan berjaya diimport dan disegerakkan.' };
    } catch {
      return { ok: false, message: 'Gagal membaca fail JSON. Sila semak fail yang dipilih.' };
    }
  };

  const resetToDefault = () => {
    const defaults = localContentStorage.reset();
    setContent(defaults);
    if (isSupabaseConfigured) {
      void persistState(defaults);
    }
  };

  return (
    <ContentContext.Provider
      value={{
        content,
        syncStatus,
        syncError,
        isCloudEnabled: isSupabaseConfigured,
        updateProfile,
        setAnnouncements,
        setCalendarEvents,
        setBuildings,
        setPortals,
        setGallery,
        setAdminEmails,
        syncNow,
        exportContentJson,
        importContentJson,
        resetToDefault,
      }}
    >
      {children}
    </ContentContext.Provider>
  );
}

export function useContent(): ContentContextValue {
  const ctx = useContext(ContentContext);
  if (!ctx) {
    throw new Error('useContent mesti digunakan di dalam ContentProvider');
  }
  return ctx;
}
