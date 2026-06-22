import { useEffect, useState } from 'react'
import axios from 'axios'
import { toast } from 'sonner'
import MaintenanceFormDialog from '@/components/Maintenance/MaintenanceFormDialog'
import MaintenanceTable from '@/components/Maintenance/MaintenanceTable'

const API_URL = 'http://localhost:5001/api/maintenance'

function MaintenanceRequest() {
  const authUser = JSON.parse(localStorage.getItem('authUser') || 'null')
  const adminView = authUser?.role === 'admin'
  const [requests, setRequests] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchRequests = async () => {
    try {
      const endpoint = adminView
        ? API_URL
        : `${API_URL}/student/${authUser.studentId}`
      const { data } = await axios.get(endpoint)
      setRequests(data)
    } catch (error) {
      toast.error(
        error.response?.data?.message || 'Không thể tải yêu cầu bảo trì'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let active = true
    const endpoint = adminView
      ? API_URL
      : `${API_URL}/student/${authUser.studentId}`

    axios
      .get(endpoint)
      .then(({ data }) => {
        if (active) setRequests(data)
      })
      .catch((error) => {
        if (active) {
          toast.error(
            error.response?.data?.message || 'Không thể tải yêu cầu bảo trì'
          )
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [adminView, authUser?.studentId])

  return (
    <div className="min-h-screen text-slate-900">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-5 py-4 sm:gap-6 sm:py-6">
        <section className="relative overflow-hidden rounded-2xl border border-emerald-200/60 bg-white/85 p-5 shadow-lg shadow-emerald-900/5 backdrop-blur sm:p-6">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-400 via-teal-400 to-amber-300" />
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-700">
                Quản lý ký túc xá
              </p>
              <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                {adminView
                  ? 'Quản lý bảo trì'
                  : 'Yêu cầu bảo trì của tôi'}
              </h1>
            </div>

            {!adminView && (
              <MaintenanceFormDialog
                authUser={authUser}
                onCreated={fetchRequests}
              />
            )}
          </div>
        </section>

        <MaintenanceTable
          key={adminView ? 'admin' : 'student'}
          requests={requests}
          adminView={adminView}
          loading={loading}
          onChanged={fetchRequests}
        />
      </div>
    </div>
  )
}

export default MaintenanceRequest
