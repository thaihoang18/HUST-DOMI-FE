import AdminDashboard from '@/components/Dashboard/AdminDashboard'
import StudentDashboard from '@/components/Dashboard/StudentDashboard'

const HomePage = () => {
  const authUser = JSON.parse(localStorage.getItem('authUser') || 'null')

  if (authUser?.role === 'admin') {
    return <AdminDashboard authUser={authUser} />
  }

  return <StudentDashboard authUser={authUser} />
}

export default HomePage
