import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

describe('AIChatWidget accessibility controls', () => {
  it('gives every icon-only window control an accessible name', () => {
    const source = readFileSync(
      resolve(process.cwd(), 'src/components/ui/AIChatWidget.tsx'),
      'utf8'
    );

    expect(source).toContain("aria-label={isSidebarOpen ? 'Thu gọn lịch sử chat' : 'Mở lịch sử chat'}");
    expect(source).toContain('aria-label="Làm mới phiên trò chuyện hiện tại"');
    expect(source).toContain("aria-label={isFullscreen ? 'Thu nhỏ bình thường' : 'Mở rộng toàn màn hình'}");
    expect(source).toContain('aria-label="Thu nhỏ về avatar"');
    expect(source).toContain('aria-label="Đóng chat"');
    expect(source).toContain('aria-label="Xóa đoạn chat này"');
  });
});
