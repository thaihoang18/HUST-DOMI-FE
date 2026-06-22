import LoginForm from './LoginForm'
import RegisterForm from './RegisterForm'

function AuthPanel({ mode, onModeChange, onLogin, onRegister, loading }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-emerald-200/70 bg-white/95 shadow-xl shadow-emerald-900/10 backdrop-blur">
      <div className="grid grid-cols-2 border-b border-slate-200">
        {[
          ['login', 'Đăng nhập'],
          ['register', 'Đăng ký']
        ].map(([value, label]) => (
          <button
            key={value}
            type="button"
            onClick={() => onModeChange(value)}
            className={`relative px-4 py-4 text-sm font-semibold transition ${
              mode === value
                ? 'bg-emerald-50/70 text-emerald-800'
                : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
            }`}
          >
            {label}
            {mode === value && (
              <span className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-emerald-400 via-teal-400 to-amber-300" />
            )}
          </button>
        ))}
      </div>

      <div className="p-5 sm:p-7">
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-slate-900">
            {mode === 'login' ? 'Đăng nhập tài khoản' : 'Tạo tài khoản mới'}
          </h2>
          <p className="mt-1 text-xs leading-5 text-slate-500">
            {mode === 'login'
              ? 'Chọn đúng vai trò và nhập thông tin của bạn.'
              : 'Điền đầy đủ thông tin tương ứng với vai trò đăng ký.'}
          </p>
        </div>

        {mode === 'login' ? (
          <LoginForm onSubmit={onLogin} loading={loading} />
        ) : (
          <RegisterForm onSubmit={onRegister} loading={loading} />
        )}
      </div>
    </div>
  )
}

export default AuthPanel
