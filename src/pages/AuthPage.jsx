import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'sonner'
import AuthHeader from '@/components/Auth/AuthHeader'
import AuthPanel from '@/components/Auth/AuthPanel'

const AUTH_API = 'http://localhost:5001/auth'

function AuthPage() {
  const [mode, setMode] = useState('login')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleLogin = async (form) => {
    try {
      setLoading(true)
      const { data } = await axios.post(`${AUTH_API}/login`, form)

      localStorage.setItem('authUser', JSON.stringify(data.user))
      toast.success(data.message)
      navigate('/')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Đăng nhập thất bại')
    } finally {
      setLoading(false)
    }
  }

  const handleRegister = async (form) => {
    if (form.password !== form.confirmPassword) {
      toast.error('Mật khẩu nhập lại không khớp')
      return
    }

    const payload = {
      role: form.role,
      fullName: form.fullName,
      email: form.email,
      password: form.password,
      ...(form.role === 'admin'
        ? {
            teacherId: form.identifier,
            department: form.department,
            privacyCode: form.privacyCode
          }
        : {
            studentId: form.identifier,
            phone: form.phone,
            gender: form.gender
          })
    }

    try {
      setLoading(true)
      const { data } = await axios.post(`${AUTH_API}/register`, payload)

      toast.success(data.message)
      setMode('login')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Đăng ký thất bại')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(45,212,191,0.18),transparent_28%),radial-gradient(circle_at_top_right,_rgba(251,191,36,0.12),transparent_22%),linear-gradient(180deg,#f7fffd_0%,#eefbf8_45%,#f8fafc_100%)] px-4 py-8 text-slate-900 sm:px-6 lg:px-8">
      <div className="mx-auto grid min-h-[calc(100vh-4rem)] w-full max-w-6xl items-center gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
        <AuthHeader />
        <AuthPanel
          mode={mode}
          onModeChange={setMode}
          onLogin={handleLogin}
          onRegister={handleRegister}
          loading={loading}
        />
      </div>
    </main>
  )
}

export default AuthPage
