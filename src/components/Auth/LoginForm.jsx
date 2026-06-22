import { useState } from 'react'
import { SignIn } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import RoleSelector from './RoleSelector'

function LoginForm({ onSubmit, loading }) {
  const [form, setForm] = useState({
    role: 'student',
    identifier: '',
    password: ''
  })

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit(form)
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <RoleSelector
        value={form.role}
        onChange={(role) => updateField('role', role)}
      />

      <div className="space-y-2">
        <Label htmlFor="login-identifier">
          {form.role === 'admin' ? 'Mã cán bộ' : 'Mã sinh viên'}
        </Label>
        <Input
          id="login-identifier"
          value={form.identifier}
          onChange={(event) => updateField('identifier', event.target.value)}
          placeholder={form.role === 'admin' ? 'VD: CB001' : 'VD: 20231234'}
          autoComplete="username"
          className="h-10 px-3 text-sm"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="login-password">Mật khẩu</Label>
        <Input
          id="login-password"
          type="password"
          value={form.password}
          onChange={(event) => updateField('password', event.target.value)}
          placeholder="Nhập mật khẩu"
          autoComplete="current-password"
          className="h-10 px-3 text-sm"
          required
        />
      </div>

      <Button
        type="submit"
        disabled={loading}
        className="h-10 w-full gap-2 bg-emerald-600 text-sm hover:bg-emerald-700"
      >
        <SignIn className="size-4" />
        {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
      </Button>
    </form>
  )
}

export default LoginForm
