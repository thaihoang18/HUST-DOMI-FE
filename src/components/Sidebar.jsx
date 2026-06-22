import { useEffect, useState } from 'react';
import axios from 'axios';
import {
  Buildings,
  ClipboardText,
  House,
  Receipt,
  SignOut,
  Student,
  Wrench,
  X
} from '@phosphor-icons/react';
import { Link, useLocation, useNavigate } from 'react-router-dom';

function Sidebar({ open, onClose }) {
  const location = useLocation();
  const navigate = useNavigate();
  const authUser = JSON.parse(localStorage.getItem('authUser') || 'null');
  const [unpaidInvoiceCount, setUnpaidInvoiceCount] = useState(0);

  useEffect(() => {
    let active = true;

    if (authUser?.role !== 'student') {
      return () => {
        active = false;
      };
    }

    const fetchUnpaidCount = async () => {
      try {
        const { data } = await axios.get(
          `http://localhost:5001/api/invoices/student/${authUser.studentId}/unpaid-count`
        );
        if (active) setUnpaidInvoiceCount(data.count || 0);
      } catch {
        if (active) setUnpaidInvoiceCount(0);
      }
    };

    fetchUnpaidCount();
    const intervalId = window.setInterval(fetchUnpaidCount, 30000);
    window.addEventListener('focus', fetchUnpaidCount);
    window.addEventListener('invoice-count-changed', fetchUnpaidCount);

    return () => {
      active = false;
      window.clearInterval(intervalId);
      window.removeEventListener('focus', fetchUnpaidCount);
      window.removeEventListener('invoice-count-changed', fetchUnpaidCount);
    };
  }, [authUser?.role, authUser?.studentId, location.pathname]);

  const menuItems = [
    { name: 'Tổng quan', path: '/', Icon: House },
    ...(authUser?.role === 'admin'
      ? [{ name: 'Quản lý phòng', path: '/rooms', Icon: Buildings }]
      : [{ name: 'Yêu cầu phòng', path: '/requests', Icon: ClipboardText }]),
    ...(authUser?.role === 'admin'
      ? [{ name: 'Quản lý sinh viên', path: '/students', Icon: Student }]
      : []),
    ...(authUser?.role === 'admin'
      ? [{ name: 'Yêu cầu phòng', path: '/requests', Icon: ClipboardText }]
      : []),
    {
      name: 'Hóa đơn',
      path: '/invoices',
      Icon: Receipt,
      badge: authUser?.role === 'student' ? unpaidInvoiceCount : 0
    },
    { name: 'Bảo trì', path: '/maintenance', Icon: Wrench },
  ];

  const handleLogout = () => {
    localStorage.removeItem('authUser');
    navigate('/auth', { replace: true });
    onClose?.();
  };

  return (
    <>
      {open && (
        <button
          type="button"
          aria-label="Đóng menu"
          className="fixed inset-0 z-40 bg-slate-950/30 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-dvh w-72 shrink-0 flex-col border-r border-emerald-100 bg-white/95 shadow-2xl backdrop-blur transition-transform duration-200 lg:static lg:z-auto lg:w-64 lg:translate-x-0 lg:shadow-none ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
      <div className="flex h-20 items-center gap-3 border-b border-emerald-100 px-5">
        <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-lg shadow-emerald-200">
          <Buildings className="size-5" weight="fill" />
        </div>
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-sm font-bold tracking-wide text-slate-900">
            HUST DOMI
          </h1>
          <p className="text-xs text-slate-500">Quản lý ký túc xá</p>
        </div>
        <button
          type="button"
          className="flex size-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 lg:hidden"
          onClick={onClose}
          aria-label="Đóng menu"
        >
          <X className="size-5" />
        </button>
      </div>
      
      <nav className="flex-1 space-y-1.5 overflow-y-auto p-4">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.Icon
          return (
            <Link
              key={item.name}
              to={item.path}
              onClick={onClose}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm transition-all ${
                isActive 
                  ? 'bg-emerald-600 text-white font-semibold shadow-md shadow-emerald-200' 
                  : 'text-slate-600 hover:bg-emerald-50 hover:text-emerald-800'
              }`}
            >
              <Icon className="size-5" weight={isActive ? 'fill' : 'regular'} />
              <span>{item.name}</span>
              {authUser?.role === 'student' &&
                item.path === '/invoices' && (
                <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white shadow-sm">
                  {item.badge > 99 ? '99+' : item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-slate-200 p-4">
        <div className="mb-3 rounded-xl bg-slate-50 px-4 py-3">
          <p className="truncate text-sm font-semibold text-slate-800">
            {authUser?.fullName}
          </p>
          <p className="mt-0.5 text-xs capitalize text-slate-500">
            {authUser?.role === 'admin' ? 'Cán bộ quản lý' : 'Sinh viên'}
          </p>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-500 transition-colors hover:bg-rose-50 hover:text-rose-700"
        >
          <SignOut className="size-5" />
          Đăng xuất
        </button>
      </div>
      </aside>
    </>
  );
}

export default Sidebar;
