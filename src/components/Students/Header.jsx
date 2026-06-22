function Header({ totalStudents }) {
  return (
    <section className="relative overflow-hidden rounded-2xl border border-emerald-200/60 bg-white/85 p-5 shadow-lg shadow-emerald-900/5 backdrop-blur sm:p-6">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-400 via-teal-400 to-amber-300" />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-700">
            Quản lý ký túc xá
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Quản lý sinh viên
          </h1>
        </div>

        <p className="text-xs text-slate-500">
          {totalStudents} sinh viên
        </p>
      </div>
    </section>
  )
}

export default Header
