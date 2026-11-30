import { describe, it, expect } from 'vitest';
import { getMediaUrl } from './media';

describe('getMediaUrl', () => {
  it('returns empty string for null, undefined, or empty input', () => {
    expect(getMediaUrl(null)).toBe('');
    expect(getMediaUrl(undefined)).toBe('');
    expect(getMediaUrl('')).toBe('');
    expect(getMediaUrl('   ')).toBe('');
  });

  it('filters out department names mistakenly passed as cover', () => {
    expect(getMediaUrl('Khoa Công nghệ Thông tin')).toBe('');
    expect(getMediaUrl('Viện Cơ khí')).toBe('');
  });

  it('preserves absolute URLs as is', () => {
    expect(getMediaUrl('https://images.unsplash.com/photo-123')).toBe('https://images.unsplash.com/photo-123');
    expect(getMediaUrl('http://example.com/cover.jpg')).toBe('http://example.com/cover.jpg');
    expect(getMediaUrl('data:image/png;base64,xxxx')).toBe('data:image/png;base64,xxxx');
    expect(getMediaUrl('blob:http://localhost:5173/abc-123')).toBe('blob:http://localhost:5173/abc-123');
  });

  it('formats relative media paths correctly', () => {
    const res = getMediaUrl('/media/covers/cover_1.jpg');
    expect(res).toContain('/media/covers/cover_1.jpg');
  });
});
