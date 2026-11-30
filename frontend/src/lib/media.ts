/**
 * Utility to resolve media URLs (book covers, digital document covers, user avatars)
 * consistently across development and production environments (Vercel & Render).
 */
export function getMediaUrl(url: string | null | undefined): string {
  if (!url || typeof url !== 'string') return '';
  const trimmed = url.trim();
  if (!trimmed) return '';

  // Filter out any accidental non-URL text strings that might have been stored
  if (
    trimmed.toLowerCase().startsWith('khoa ') ||
    trimmed.toLowerCase().startsWith('viện ') ||
    trimmed.toLowerCase().startsWith('bộ môn') ||
    trimmed.toLowerCase().startsWith('chuyên ngành')
  ) {
    return '';
  }

  // Absolute URLs (http, https, blob, data)
  if (
    trimmed.startsWith('http://') ||
    trimmed.startsWith('https://') ||
    trimmed.startsWith('blob:') ||
    trimmed.startsWith('data:')
  ) {
    return trimmed;
  }

  // Relative media path (e.g. /media/covers/abc.jpg)
  const cleanPath = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;

  // Get backend host from env or default to production Render backend
  const apiBase = import.meta.env.VITE_API_BASE_URL || import.meta.env.VITE_API_URL || '';
  let backendOrigin = '';

  try {
    if (apiBase.startsWith('http')) {
      backendOrigin = new URL(apiBase).origin;
    }
  } catch {
    backendOrigin = '';
  }

  // When deployed on Vercel or any non-localhost domain without explicit backendOrigin
  if (!backendOrigin && typeof window !== 'undefined') {
    if (window.location.hostname.includes('vercel.app') || !window.location.hostname.includes('localhost')) {
      backendOrigin = 'https://uth-library.onrender.com';
    }
  }

  return backendOrigin ? `${backendOrigin}${cleanPath}` : cleanPath;
}
