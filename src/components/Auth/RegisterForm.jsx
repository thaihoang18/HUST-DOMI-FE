import { useState } from 'react'
import { UserPlus } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import RoleSelector from './RoleSelector'

const initialForm = {
  role: 'student',
  fullName: '',
  email: '',
  identifier: '',
  phone: '',
  gender: 'Male',
  department: '',
  privacyCode: '',
  password: '',
  confirmPassword: ''
}

function RegisterForm({ onSubmit, loading }) {
  const [form, setForm] = useState(initialForm)

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }))
  }

  const handleRoleChange = (role) => {
    setForm((current) => ({
      ...current,
      role,
      identifier: '',
      privacyCode: ''
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit(form)
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <RoleSelector value={form.role} onChange={handleRoleChange} />

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="register-fullName">Họ và tên</Label>
          <Input
            id="register-fullName"
            value={form.fullName}
            onChange={(event) => updateField('fullName', event.target.value)}
            placeholder="Nguyễn Văn A"
            className="h-10 px-3 text-sm"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="register-email">Email</Label>
          <Input
            id="register-email"
            type="email"
            value={form.email}
            onChange={(event) => updateField('email', event.target.value)}
            placeholder="name@example.com"
            className="h-10 px-3 text-sm"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="register-identifier">
            {form.role === 'admin' ? 'Mã cán bộ' : 'Mã sinh viên'}
          </Label>
          <Input
            id="register-identifier"
            value={form.identifier}
            onChange={(event) => updateField('identifier', event.target.value)}
            placeholder={form.role === 'admin' ? 'CB001' : '20231234'}
            className="h-10 px-3 text-sm"
            required
          />
        </div>

        {form.role === 'student' ? (
          <>
            <div className="space-y-2">
              <Label htmlFor="register-phone">Số điện thoại</Label>
              <Input
                id="register-phone"
                value={form.phone}
                onChange={(event) => updateField('phone', event.target.value)}
                placeholder="0912345678"
                className="h-10 px-3 text-sm"
              />
            </div>

            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="register-gender">Giới tính</Label>
              <select
                id="register-gender"
                value={form.gender}
                onChange={(event) => updateField('gender', event.target.value)}
                className="h-10 w-full border border-slate-200 bg-white px-3 text-sm text-slate-700 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/30"
              >
                <option value="Male">Nam</option>
                <option value="Female">Nữ</option>
              </select>
            </div>
          </>
        ) : (
          <>
            <div className="space-y-2">
              <Label htmlFor="register-department">Đơn vị</Label>
              <Input
                id="register-department"
                value={form.department}
                onChange={(event) => updateField('department', event.target.value)}
                placeholder="Ban quản lý KTX"
                className="h-10 px-3 text-sm"
              />
            </div>

            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="register-privacyCode">Mã bảo mật</Label>
              <Input
                id="register-privacyCode"
                type="password"
                value={form.privacyCode}
                onChange={(event) => updateField('privacyCode', event.target.value)}
                placeholder="Nhập mã dành cho cán bộ"
                className="h-10 px-3 text-sm"
                required
              />
            </div>
          </>
        )}

        <div className="space-y-2">
          <Label htmlFor="register-password">Mật khẩu</Label>
          <Input
            id="register-password"
            type="password"
            minLength={6}
            value={form.password}
            onChange={(event) => updateField('password', event.target.value)}
            placeholder="Tối thiểu 6 ký tự"
            autoComplete="new-password"
            className="h-10 px-3 text-sm"
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="register-confirmPassword">Nhập lại mật khẩu</Label>
          <Input
            id="register-confirmPassword"
            type="password"
            minLength={6}
            value={form.confirmPassword}
            onChange={(event) =>
              updateField('confirmPassword', event.target.value)
            }
            placeholder="Nhập lại mật khẩu"
            autoComplete="new-password"
            className="h-10 px-3 text-sm"
            required
          />
        </div>
      </div>

      <Button
        type="submit"
        disabled={loading}
        className="h-10 w-full gap-2 bg-emerald-600 text-sm hover:bg-emerald-700"
      >
        <UserPlus className="size-4" />
        {loading ? 'Đang tạo tài khoản...' : 'Đăng ký'}
      </Button>
    </form>
  )
}

export default RegisterForm
