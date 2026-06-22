import { useState } from 'react';
import { List } from '@phosphor-icons/react';
import Sidebar from './Sidebar';
import { Outlet } from 'react-router-dom';

function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen w-full overflow-hidden">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="relative h-full min-w-0 flex-1 overflow-y-auto bg-[#f0fdfa] px-3 pb-6 pt-20 sm:px-5 lg:p-8">
        <div className="fixed inset-x-0 top-0 z-30 flex h-16 items-center border-b border-emerald-100 bg-white/90 px-4 backdrop-blur lg:hidden">
          <button
            type="button"
            onClick={() => setSidebarOpen(true)}
            className="flex size-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700"
            aria-label="Mở menu"
          >
            <List className="size-5" />
          </button>
          <div className="ml-3">
            <p className="text-sm font-semibold text-slate-900">HUST DOMI</p>
            <p className="text-xs text-slate-500">Quản lý ký túc xá</p>
          </div>
        </div>
        <div
          className="pointer-events-none fixed inset-0 z-0 lg:left-64"
          style={{
            backgroundImage: `
              linear-gradient(45deg,
                rgba(240,253,250,1) 0%,
                rgba(204,251,241,0.7) 30%,
                rgba(153,246,228,0.5) 60%,
                rgba(94,234,212,0.4) 100%
              ),
              radial-gradient(circle at 40% 30%, rgba(255,255,255,0.8) 0%, transparent 40%),
              radial-gradient(circle at 80% 70%, rgba(167,243,208,0.5) 0%, transparent 50%),
              radial-gradient(circle at 20% 80%, rgba(209,250,229,0.6) 0%, transparent 45%)
            `
          }}
        />

        <div className="relative z-10 mx-auto max-w-7xl">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default AdminLayout;
