import { DEFAULT_ADMIN_DELIMA_EMAILS } from '../config/delima';
import { DEFAULT_CALENDAR_EVENTS } from '../data/calendar2026';
import { DEFAULT_CAMPUS_BUILDINGS } from '../data/campusBuildings';
import { DEFAULT_GALLERY_ITEMS } from '../data/gallery';
import { DEFAULT_PORTALS } from '../data/portals';
import { DEFAULT_ANNOUNCEMENTS, DEFAULT_SCHOOL_PROFILE } from '../data/schoolInfo';
import { isSupabaseConfigured, supabase } from '../lib/supabase';
import type { SiteContentState } from '../types/content';

const STORAGE_KEY = 'smaah_landing_content_v1';
const CLOUD_DOC_ID = 'smaah-2026';

export type SyncStatus = 'local' | 'loading' | 'saving' | 'synced' | 'error';

export function getDefaultContentState(): SiteContentState {
  return {
    profile: { ...DEFAULT_SCHOOL_PROFILE },
    announcements: DEFAULT_ANNOUNCEMENTS.map((item) => ({ ...item })),
    calendarEvents: DEFAULT_CALENDAR_EVENTS.map((item) => ({ ...item })),
    buildings: DEFAULT_CAMPUS_BUILDINGS.map((item) => ({ ...item })),
    portals: DEFAULT_PORTALS.map((item) => ({ ...item })),
    gallery: DEFAULT_GALLERY_ITEMS.map((item) => ({ ...item })),
    adminEmails: [...DEFAULT_ADMIN_DELIMA_EMAILS],
    lastUpdated: '2026-01-01T00:00:00.000Z',
  };
}

function mergeWithDefaults(parsed: Partial<SiteContentState>): SiteContentState {
  const fallback = getDefaultContentState();
  return {
    profile: parsed.profile ? { ...fallback.profile, ...parsed.profile } : fallback.profile,
    announcements: Array.isArray(parsed.announcements) ? parsed.announcements : fallback.announcements,
    calendarEvents: Array.isArray(parsed.calendarEvents) ? parsed.calendarEvents : fallback.calendarEvents,
    buildings: Array.isArray(parsed.buildings) ? parsed.buildings : fallback.buildings,
    portals: Array.isArray(parsed.portals) ? parsed.portals : fallback.portals,
    gallery: Array.isArray(parsed.gallery) ? parsed.gallery : fallback.gallery,
    adminEmails:
      Array.isArray(parsed.adminEmails) && parsed.adminEmails.length > 0
        ? parsed.adminEmails
        : fallback.adminEmails,
    lastUpdated: typeof parsed.lastUpdated === 'string' ? parsed.lastUpdated : fallback.lastUpdated,
  };
}

export const localContentStorage = {
  load(): SiteContentState {
    const fallback = getDefaultContentState();
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw) as Partial<SiteContentState>;
      return mergeWithDefaults(parsed);
    } catch {
      return fallback;
    }
  },

  save(state: SiteContentState): void {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Abaikan jika storan pelayar penuh atau disekat
    }
  },

  reset(): SiteContentState {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Abaikan
    }
    return getDefaultContentState();
  },
};

export async function fetchCloudContent(): Promise<{
  data: SiteContentState | null;
  error: string | null;
}> {
  if (!isSupabaseConfigured || !supabase) {
    return { data: null, error: null };
  }

  try {
    const { data, error } = await supabase
      .from('site_content')
      .select('data, updated_at')
      .eq('id', CLOUD_DOC_ID)
      .maybeSingle();

    if (error) {
      return { data: null, error: error.message };
    }
    if (!data?.data) {
      return { data: null, error: null };
    }

    const merged = mergeWithDefaults(data.data as Partial<SiteContentState>);
    if (data.updated_at) {
      merged.lastUpdated = data.updated_at;
    }
    localContentStorage.save(merged);
    return { data: merged, error: null };
  } catch (err) {
    return {
      data: null,
      error: err instanceof Error ? err.message : 'Gagal memuat turun data Supabase.',
    };
  }
}

export async function saveCloudContent(
  state: SiteContentState,
  updatedBy?: string
): Promise<{ ok: boolean; error?: string }> {
  if (!isSupabaseConfigured || !supabase) {
    return { ok: true };
  }

  try {
    const { error } = await supabase.from('site_content').upsert(
      {
        id: CLOUD_DOC_ID,
        data: state,
        updated_by: updatedBy || null,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'id' }
    );

    if (error) {
      return { ok: false, error: error.message };
    }
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Gagal menyimpan ke Supabase.',
    };
  }
}

export async function syncAdminEmailsToCloud(
  emails: string[]
): Promise<{ ok: boolean; error?: string }> {
  if (!isSupabaseConfigured || !supabase) return { ok: true };
  try {
    const normalized = Array.from(new Set(emails.map((e) => e.trim().toLowerCase()).filter(Boolean)));
    if (normalized.length === 0) return { ok: true };

    const rows = normalized.map((email) => ({ email, role: 'admin' }));
    const { error } = await supabase.from('admin_users').upsert(rows, { onConflict: 'email' });
    if (error) return { ok: false, error: error.message };
    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'Gagal segerak senarai admin.' };
  }
}

export async function checkIsCloudAdmin(email: string): Promise<boolean | null> {
  if (!isSupabaseConfigured || !supabase) return null;
  try {
    const { data, error } = await supabase
      .from('admin_users')
      .select('email')
      .ilike('email', email.trim())
      .maybeSingle();

    if (error) return null;
    return Boolean(data?.email);
  } catch {
    return null;
  }
}

export function subscribeToCloudContent(
  onUpdate: (nextState: SiteContentState) => void
): () => void {
  if (!isSupabaseConfigured || !supabase) return () => {};

  const channel = supabase
    .channel('smaah-site-content-realtime')
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'site_content',
        filter: `id=eq.${CLOUD_DOC_ID}`,
      },
      (payload) => {
        const record = payload.new as { data?: Partial<SiteContentState>; updated_at?: string } | null;
        if (record?.data) {
          const merged = mergeWithDefaults(record.data);
          if (record.updated_at) merged.lastUpdated = record.updated_at;
          localContentStorage.save(merged);
          onUpdate(merged);
        }
      }
    )
    .subscribe();

  return () => {
    void supabase?.removeChannel(channel);
  };
}

export function validateImportedContent(raw: unknown): SiteContentState | null {
  if (!raw || typeof raw !== 'object') return null;
  const candidate = raw as Partial<SiteContentState>;
  if (!candidate.profile || !Array.isArray(candidate.calendarEvents) || !Array.isArray(candidate.buildings)) {
    return null;
  }
  return {
    ...mergeWithDefaults(candidate),
    lastUpdated: new Date().toISOString(),
  };
}
