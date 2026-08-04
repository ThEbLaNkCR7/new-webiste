/**
 * Builds API URLs for media/gallery.
 * - Dev: relative `/api/...` (Vite proxy)
 * - Prod: `VITE_API_BASE_URL` + `/api/...`
 */
export function apiUrl(path: string): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;

  // Local Vite proxy handles /api → admin panel
  if (import.meta.env.DEV) {
    return normalized;
  }

  const base = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");
  return base ? `${base}${normalized}` : normalized;
}
