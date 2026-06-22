import { Buildings, ShieldCheck } from '@phosphor-icons/react'

function AuthHeader() {
  return (
    <div className="space-y-5">
      <div className="flex size-12 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700 shadow-sm">
        <Buildings className="size-6" weight="duotone" />
      </div>

      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-700">
          Quản lý ký túc xá
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          Chào mừng đến với HUST Domi
        </h1>
        <p className="mt-3 max-w-lg text-sm leading-6 text-slate-600">
          Đăng nhập để quản lý thông tin ký túc xá hoặc tạo tài khoản mới
          dành cho sinh viên và cán bộ quản lý.
        </p>
      </div>

      <div className="flex items-center gap-3 border-l-2 border-amber-300 bg-amber-50/80 px-4 py-3 text-xs text-amber-900">
        <ShieldCheck className="size-5 shrink-0" weight="duotone" />
        Tài khoản cán bộ cần mã bảo mật hợp lệ khi đăng ký.
      </div>
    </div>
  )
}

export default AuthHeader
