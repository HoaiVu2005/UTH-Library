import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';

import { AppLayout } from './AppLayout';

vi.mock('./Header', () => ({ Header: () => <header>Header</header> }));
vi.mock('./SidebarDrawer', () => ({ SidebarDrawer: () => null }));
vi.mock('./Footer', () => ({ Footer: () => <footer>Footer</footer> }));
vi.mock('@/features/notifications/RealtimeNotificationManager', () => ({ RealtimeNotificationManager: () => null }));
vi.mock('@/components/ui/AIChatWidget', () => ({ AIChatWidget: () => <div data-testid="ai-chat-widget" /> }));

describe('AppLayout accessibility', () => {
  it('offers a keyboard skip link targeting the main content', async () => {
    render(
      <MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<h1>Trang thử nghiệm</h1>} />
          </Route>
        </Routes>
      </MemoryRouter>,
    );

    expect(screen.getByRole('link', { name: 'Bỏ qua đến nội dung chính' })).toHaveAttribute('href', '#main-content');
    expect(screen.getByRole('main')).toHaveAttribute('id', 'main-content');
    expect(await screen.findByTestId('ai-chat-widget')).toBeInTheDocument();
  });
});
