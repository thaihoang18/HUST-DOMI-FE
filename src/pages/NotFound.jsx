import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-emerald-50 px-4 text-center">
      <div className="rounded-2xl border border-emerald-100 bg-white p-10 shadow-xl">
        <p className="text-6xl font-bold text-emerald-600">404</p>
        <h1 className="mt-3 text-2xl font-semibold text-slate-900">
          Không tìm thấy trang
        </h1>
        <Link
          to="/"
          className="mt-6 inline-flex rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-emerald-700"
        >
          Về trang tổng quan
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
