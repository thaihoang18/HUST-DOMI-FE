import { GraduationCap, IdentificationBadge } from '@phosphor-icons/react'

const roles = [
  {
    value: 'student',
    label: 'Sinh viên',
    description: 'Tài khoản dành cho sinh viên',
    Icon: GraduationCap
  },
  {
    value: 'admin',
    label: 'Cán bộ',
    description: 'Cán bộ quản lý ký túc xá',
    Icon: IdentificationBadge
  }
]

function RoleSelector({ value, onChange }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      {roles.map(({ value: role, label, description, Icon }) => {
        const active = value === role

        return (
          <button
            key={role}
            type="button"
            onClick={() => onChange(role)}
            className={`rounded-xl border p-3 text-left transition ${
              active
                ? 'border-emerald-500 bg-emerald-50 text-emerald-900 shadow-[0_10px_30px_-20px_rgba(5,150,105,0.8)]'
                : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-200 hover:bg-emerald-50/40'
            }`}
          >
            <Icon className="mb-2 size-5" weight={active ? 'fill' : 'regular'} />
            <span className="block text-sm font-semibold">{label}</span>
            <span className="mt-1 block text-[11px] text-slate-500">
              {description}
            </span>
          </button>
        )
      })}
    </div>
  )
}

export default RoleSelector
