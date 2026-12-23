export const DELIMA_DOMAIN = 'moe-dl.edu.my';

/**
 * Senarai lalai e-mel DELIMa berstatus Admin (boleh dikemas kini dalam Ruang Admin).
 * Pentadbir ICT boleh menggantikan contoh di bawah dengan e-mel DELIMa rasmi Pengetua,
 * Penolong Kanan, Guru Data, dan Penyelaras Laman Web.
 */
export const DEFAULT_ADMIN_DELIMA_EMAILS: string[] = [
  'admin.smaah@moe-dl.edu.my',
  'g-cft8001@moe-dl.edu.my',
];

export const GOOGLE_CLIENT_ID: string = import.meta.env.VITE_GOOGLE_CLIENT_ID?.trim() || '';

export function isValidDelimaEmail(email: string): boolean {
  const normalized = email.trim().toLowerCase();
  return normalized.endsWith(`@${DELIMA_DOMAIN}`) && normalized.length > DELIMA_DOMAIN.length + 2;
}

export function decodeJwtPayload(token: string): Record<string, unknown> | null {
  try {
    const parts = token.split('.');
    if (parts.length < 2) return null;
    const base64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    );
    return JSON.parse(jsonPayload) as Record<string, unknown>;
  } catch {
    return null;
  }
}
