import { useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import { toast } from 'sonner'
import InvoiceFilters from '@/components/Invoices/InvoiceFilters'
import RoomInvoiceCards from '@/components/Invoices/RoomInvoiceCards'
import RoomInvoiceTable from '@/components/Invoices/RoomInvoiceTable'
import StudentInvoiceTable from '@/components/Invoices/StudentInvoiceTable'

const ROOM_API = 'http://localhost:5001/api/rooms'
const INVOICE_API = 'http://localhost:5001/api/invoices'

function AdminInvoiceManagement() {
  const [rooms, setRooms] = useState([])
  const [invoices, setInvoices] = useState([])
  const [selectedRoom, setSelectedRoom] = useState(null)
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState({ search: '', block: '' })

  const fetchInvoices = async () => {
    try {
      const { data } = await axios.get(INVOICE_API)
      setInvoices(data)
    } catch (error) {
      toast.error(error.response?.data?.message || 'Không thể tải hóa đơn')
    }
  }

  useEffect(() => {
    let active = true

    Promise.all([axios.get(ROOM_API), axios.get(INVOICE_API)])
      .then(([roomResponse, invoiceResponse]) => {
        if (!active) return
        setRooms(roomResponse.data)
        setInvoices(invoiceResponse.data)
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
  }, [])

  const blocks = useMemo(
    () => [...new Set(rooms.map((room) => room.block))].sort(),
    [rooms]
  )

  const filteredRooms = useMemo(() => {
    const search = filter.search.trim().toLowerCase()

    return rooms.filter((room) => {
      const matchesSearch =
        !search ||
        [room.roomId, room.roomNumber, room.block]
          .filter(Boolean)
          .some((value) => value.toLowerCase().includes(search))
      const matchesBlock = !filter.block || room.block === filter.block
      return matchesSearch && matchesBlock
    })
  }, [rooms, filter])

  const selectedInvoices = selectedRoom
    ? invoices.filter((invoice) => invoice.room?._id === selectedRoom._id)
    : []

  return (
    <div className="min-h-screen text-slate-900">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-5 py-4 sm:gap-6 sm:py-6">
        <section className="relative overflow-hidden rounded-2xl border border-emerald-200/60 bg-white/85 p-5 shadow-lg shadow-emerald-900/5 backdrop-blur sm:p-6">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-400 via-teal-400 to-amber-300" />
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-700">
            Quản lý ký túc xá
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Quản lý hóa đơn
          </h1>
        </section>

        {!selectedRoom && (
          <>
            <InvoiceFilters
              filter={filter}
              setFilter={setFilter}
              blocks={blocks}
            />

            {loading ? (
              <div className="border border-slate-200 bg-white/80 p-10 text-center text-sm text-slate-500">
                Đang tải dữ liệu...
              </div>
            ) : (
              <RoomInvoiceCards
                rooms={filteredRooms}
                invoices={invoices}
                selectedRoomId={selectedRoom?._id}
                onSelect={setSelectedRoom}
              />
            )}
          </>
        )}

        {selectedRoom && (
          <RoomInvoiceTable
            key={selectedRoom._id}
            room={selectedRoom}
            invoices={selectedInvoices}
            onChanged={fetchInvoices}
            onClose={() => setSelectedRoom(null)}
          />
        )}
      </div>
    </div>
  )
}

function StudentInvoiceManagement({ studentId }) {
  const [invoices, setInvoices] = useState([])
  const [room, setRoom] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true

    axios
      .get(`http://localhost:5001/api/students/${studentId}`)
      .then(async ({ data: student }) => {
        if (!active) return

        const storedUser = JSON.parse(
          localStorage.getItem('authUser') || 'null'
        )
        const freshUser = { ...storedUser, ...student, role: 'student' }
        localStorage.setItem('authUser', JSON.stringify(freshUser))

        if (!student.currentRoom) {
          setRoom(null)
          setInvoices([])
          return
        }

        const [roomResponse, invoiceResponse] = await Promise.all([
          axios.get(`http://localhost:5001/api/rooms/${student.currentRoom}`),
          axios.get(
            `http://localhost:5001/api/invoices/room/${student.currentRoom}`
          )
        ])

        if (!active) return
        setRoom(roomResponse.data)
        setInvoices(invoiceResponse.data)
      })
      .catch((error) => {
        if (active) {
          toast.error(error.response?.data?.message || 'Không thể tải hóa đơn')
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [studentId])

  return (
    <div className="min-h-screen text-slate-900">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-5 py-4 sm:gap-6 sm:py-6">
        <section className="relative overflow-hidden rounded-2xl border border-emerald-200/60 bg-white/85 p-5 shadow-lg shadow-emerald-900/5 backdrop-blur sm:p-6">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-400 via-teal-400 to-amber-300" />
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-700">
            Quản lý ký túc xá
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Hóa đơn của tôi
          </h1>
        </section>

        {!loading && !room ? (
          <div className="border border-slate-200 bg-white/90 p-10 text-center text-sm text-slate-500">
            Bạn chưa được phân phòng nên hiện chưa có hóa đơn.
          </div>
        ) : (
          <StudentInvoiceTable
            key={room?._id || 'student-invoices'}
            invoices={invoices}
            loading={loading}
            room={room}
          />
        )}
      </div>
    </div>
  )
}

function InvoiceManagement() {
  const authUser = JSON.parse(localStorage.getItem('authUser') || 'null')

  return authUser?.role === 'admin' ? (
    <AdminInvoiceManagement />
  ) : (
    <StudentInvoiceManagement studentId={authUser?.studentId} />
  )
}

export default InvoiceManagement
