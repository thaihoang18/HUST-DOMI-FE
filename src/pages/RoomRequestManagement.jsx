import { useEffect, useState } from 'react'
import axios from 'axios'
import { toast } from 'sonner'
import RequestFormDialog from '@/components/RoomRequests/RequestFormDialog'
import RoomRequestTable from '@/components/RoomRequests/RoomRequestTable'

const REQUEST_API = 'http://localhost:5001/api/room-requests'
const ROOM_API = 'http://localhost:5001/api/rooms'

function RoomRequestManagement() {
  const storedUser = JSON.parse(localStorage.getItem('authUser') || 'null')
  const adminView = storedUser?.role === 'admin'
  const studentId = storedUser?.studentId
  const [authUser, setAuthUser] = useState(storedUser)
  const [requests, setRequests] = useState([])
  const [rooms, setRooms] = useState([])
  const [loading, setLoading] = useState(true)

  const fetchRequests = async () => {
    try {
      const endpoint = adminView
        ? REQUEST_API
        : `${REQUEST_API}/student/${authUser.studentId}`
      const { data } = await axios.get(endpoint)
      setRequests(data)
    } catch (error) {
      toast.error(error.response?.data?.message || 'Không thể tải yêu cầu')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    let active = true
    const requestsEndpoint = adminView
      ? REQUEST_API
      : `${REQUEST_API}/student/${studentId}`

    const calls = [axios.get(requestsEndpoint)]
    if (!adminView) {
      calls.push(axios.get(ROOM_API))
      calls.push(
        axios.get(
          `http://localhost:5001/api/students/${studentId}`
        )
      )
    }

    Promise.all(calls)
      .then(([requestResponse, roomResponse, studentResponse]) => {
        if (!active) return
        setRequests(requestResponse.data)
        if (roomResponse) setRooms(roomResponse.data)
        if (studentResponse) {
          const currentStoredUser = JSON.parse(
            localStorage.getItem('authUser') || 'null'
          )
          const freshUser = {
            ...currentStoredUser,
            ...studentResponse.data,
            role: 'student'
          }
          setAuthUser(freshUser)
          localStorage.setItem('authUser', JSON.stringify(freshUser))
        }
      })
      .catch((error) => {
        if (active) {
          toast.error(error.response?.data?.message || 'Không thể tải dữ liệu')
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [adminView, studentId])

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
                {adminView ? 'Quản lý yêu cầu phòng' : 'Yêu cầu phòng của tôi'}
              </h1>
            </div>

            {!adminView && (
              <RequestFormDialog
                authUser={authUser}
                rooms={rooms}
                onCreated={fetchRequests}
              />
            )}
          </div>
        </section>

        <RoomRequestTable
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

export default RoomRequestManagement
