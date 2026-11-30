import React, { lazy, useState, Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from './Header';
import { SidebarDrawer } from './SidebarDrawer';
import { Footer } from './Footer';
import { RealtimeNotificationManager } from '@/features/notifications/RealtimeNotificationManager';
import { APP_CONTENT_RAIL } from './layoutPresentation';

const PageFallback: React.FC = () => (
  <div className="min-h-[40vh] flex flex-col items-center justify-center space-y-3 py-16 animate-pulse">
    <div className="w-9 h-9 border-3 border-teal-600 border-t-transparent rounded-full animate-spin" />
    <span className="text-xs text-gray-500 font-medium tracking-tight">Đang tải dữ liệu trang...</span>
  </div>
);

const AIChatWidget = lazy(() => import('@/components/ui/AIChatWidget').then((module) => ({
  default: module.AIChatWidget,
})));

export const AppLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';
  const isAdminPage = location.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen flex flex-col bg-pageBg text-textPrimary">
      <a
        href="#main-content"
        className="fixed left-3 top-3 z-[100] -translate-y-20 rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white shadow-dropdown transition-transform focus:translate-y-0"
      >
        Bỏ qua đến nội dung chính
      </a>
      <RealtimeNotificationManager />
      <Header onToggleSidebar={() => setSidebarOpen(true)} />
      <SidebarDrawer isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main id="main-content" tabIndex={-1} className={`flex-1 w-full ${isHomePage ? '' : APP_CONTENT_RAIL} ${isAdminPage ? 'admin-shell' : 'patron-shell'}`}>
        <Suspense fallback={<PageFallback />}>
          <div key={location.pathname} className="page-stage animate-page-enter">
            <Outlet />
          </div>
        </Suspense>
      </main>

      <Footer />
      <Suspense fallback={null}>
        <AIChatWidget />
      </Suspense>
    </div>
  );
};
