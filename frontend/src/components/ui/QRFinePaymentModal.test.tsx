import { render, waitFor } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { api } from '@/lib/api';
import { QRFinePaymentModal } from './QRFinePaymentModal';

vi.mock('@/lib/api', () => ({
  api: { get: vi.fn(), post: vi.fn() },
  formatApiError: vi.fn(),
}));

vi.mock('qrcode', () => ({
  default: { toDataURL: vi.fn().mockResolvedValue('data:image/png;base64,test') },
}));

describe('QRFinePaymentModal', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    vi.mocked(api.get).mockResolvedValue({ data: { data: {} } } as never);
  });

  it('loads the public system configuration from the backend route', async () => {
    render(
      <QRFinePaymentModal
        isOpen={false}
        onClose={vi.fn()}
        amount={20_000}
        patronCardCode="SV001"
      />
    );

    await waitFor(() => expect(api.get).toHaveBeenCalledWith('/system/config/public'));
  });

  it('uses a roomy desktop payment card and a larger QR target', () => {
    const source = readFileSync(
      resolve(process.cwd(), 'src/components/ui/QRFinePaymentModal.tsx'),
      'utf8'
    );

    expect(source).toContain('max-w-3xl');
    expect(source).toContain('sm:w-[210px] sm:h-[210px]');
    expect(source).toContain('sm:gap-7');
  });
});
