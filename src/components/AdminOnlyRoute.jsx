import { Navigate, Outlet } from 'react-router-dom'

function AdminOnlyRoute() {
  const authUser = JSON.parse(localStorage.getItem('authUser') || 'null')

  if (authUser?.role !== 'admin') {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}

export default AdminOnlyRoute
