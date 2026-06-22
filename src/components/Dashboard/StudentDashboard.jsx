import { useEffect, useState } from 'react'
import axios from 'axios'
import { toast } from 'sonner'
import {
  Bed,
  Buildings,
  CurrencyCircleDollar,
  EnvelopeSimple,
  Phone,
  Receipt,
  Student
} from '@phosphor-icons/react'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table'

const formatMoney = (value) =>
  `${Number(value || 0).toLocaleString('vi-VN')} VND`

const getInvoiceLabel = (invoice) =>
  invoice.invoiceType === 'Room Term'
    ? `tiền phòng ${invoice.term}`
    : `điện nước ${invoice.month}/${invoice.year}`

function RoomStat({ label, value, Icon }) {
  return (
    <div className="flex items-start gap-3 border border-slate-200 bg-white/80 p-4">
      <div className="flex size-9 items-center justify-center border border-emerald-200 bg-emerald-50 text-emerald-700">
        <Icon className="size-5" weight="duotone" />
      </div>
      <div>
        <p className="text-[11px] text-slate-500">{label}</p>
        <p className="mt-1 text-sm font-semibold text-slate-900">{value}</p>
      </div>
    </div>
  )
}

function StudentDashboard({ authUser }) {
  const studentId = authUser.studentId
  const fullName = authUser.fullName
  const [student, setStudent] = useState(null)
  const [room, setRoom] = useState(null)
  const [invoices, setInvoices] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true

    axios
      .get(`http://localhost:5001/api/students/${studentId}`)
      .then(async ({ data: studentData }) => {
        if (!active) return
        setStudent(studentData)

        const storedUser = JSON.parse(
          localStorage.getItem('authUser') || 'null'
        )
        const freshUser = { ...storedUser, ...studentData, role: 'student' }
        localStorage.setItem('authUser', JSON.stringify(freshUser))

        if (!studentData.currentRoom) return

        const [roomResponse, invoiceResponse] = await Promise.all([
          axios.get(
            `http://localhost:5001/api/rooms/${studentData.currentRoom}`
          ),
          axios.get(
            `http://localhost:5001/api/invoices/room/${studentData.currentRoom}`
          )
        ])

        if (!active) return
        setRoom(roomResponse.data)
        setInvoices(invoiceResponse.data)
      })
      .catch((error) => {
        if (active) {
          toast.error(
            error.response?.data?.message || 'Không thể tải thông tin phòng'
          )
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [studentId])

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center text-sm text-slate-500">
        Đang tải thông tin phòng...
      </div>
    )
  }

  if (!student?.currentRoom || !room) {
    return (
      <div className="min-h-screen space-y-6 py-6 text-slate-900">
        <section className="relative overflow-hidden rounded-2xl border border-emerald-200/60 bg-white/85 p-5 shadow-lg shadow-emerald-900/5 backdrop-blur sm:p-6">
          <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-400 via-teal-400 to-amber-300" />
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-700">
            Phòng của tôi
          </p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-900">
            Chào {fullName}
          </h1>
        </section>
        <div className="border border-slate-200 bg-white/90 p-10 text-center text-sm text-slate-500">
          Bạn chưa được phân phòng. Hãy gửi yêu cầu xin vào ký túc xá.
        </div>
      </div>
    )
  }

  const roommates = (room.students || []).filter(
    (roommate) => roommate.studentId !== student.studentId
  )
  const reminders = invoices.filter(
    (invoice) =>
      invoice.status === 'Unpaid' && invoice.reminderActive
  )

  return (
    <div className="min-h-screen space-y-6 py-6 text-slate-900">
      <section className="relative overflow-hidden rounded-2xl border border-emerald-200/60 bg-white/85 p-5 shadow-lg shadow-emerald-900/5 backdrop-blur sm:p-6">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-400 via-teal-400 to-amber-300" />
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-700">
          Phòng của tôi
        </p>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Chào {fullName}
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Thông tin sinh hoạt tại phòng {room.roomId}.
            </p>
          </div>
          <Badge
            variant="outline"
            className="border-emerald-200 bg-emerald-50 text-emerald-700"
          >
            {room.status === 'Full' ? 'Đã đầy' : 'Còn chỗ'}
          </Badge>
        </div>
      </section>

      {reminders.length > 0 && (
        <Card className="border-rose-300 bg-rose-50/90 shadow-[0_18px_50px_-35px_rgba(225,29,72,0.45)]">
          <CardHeader className="border-b border-rose-200">
            <div className="flex items-center gap-2">
              <Receipt className="size-5 text-rose-700" weight="duotone" />
              <CardTitle className="text-base text-rose-900">
                Nhắc nhở hóa đơn
              </CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3 p-5">
            {reminders.map((invoice) => (
              <div
                key={invoice._id}
                className="border-l-2 border-rose-500 bg-white/70 px-4 py-3 text-sm leading-6 text-rose-900"
              >
                Hiện đã quá hạn đóng tiền hóa đơn{' '}
                <strong>{getInvoiceLabel(invoice)}</strong>. Đề nghị đại diện
                phòng lập tức xuống phòng ban quản lý tòa{' '}
                <strong>{room.block}</strong> để hoàn tất thủ tục thanh toán!
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <RoomStat label="Mã phòng" value={room.roomId} Icon={Buildings} />
        <RoomStat label="Loại phòng" value={room.type} Icon={Bed} />
        <RoomStat
          label="Số người"
          value={`${room.currentOccupants}/${room.capacity}`}
          Icon={Student}
        />
        <RoomStat
          label="Giá phòng mỗi tháng"
          value={formatMoney(room.pricePerMonth)}
          Icon={CurrencyCircleDollar}
        />
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.7fr_1.3fr]">
        <Card className="border-slate-200/80 bg-white/90">
          <CardHeader className="border-b border-slate-200/70">
            <CardTitle>Thông tin phòng</CardTitle>
            <CardDescription>{room.block}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 p-5">
            <div>
              <p className="text-xs text-slate-500">Giới tính</p>
              <p className="mt-1 font-medium text-slate-900">
                {room.genderAllocation === 'Male' ? 'Nam' : 'Nữ'}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Tiện nghi</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {(room.facilities || []).length ? (
                  room.facilities.map((facility) => (
                    <Badge
                      key={facility}
                      variant="outline"
                      className="border-emerald-200 bg-emerald-50 text-emerald-700"
                    >
                      {facility}
                    </Badge>
                  ))
                ) : (
                  <span className="text-xs text-slate-400">
                    Chưa có thông tin tiện nghi.
                  </span>
                )}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-slate-200/80 bg-white/90">
          <CardHeader className="border-b border-slate-200/70">
            <CardTitle className="text-base">Bạn cùng phòng</CardTitle>
            <CardDescription>
              {roommates.length} bạn cùng phòng
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow className="bg-slate-50/80">
                  <TableHead>MSSV</TableHead>
                  <TableHead>Họ tên</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Số điện thoại</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {roommates.length === 0 && (
                  <TableRow>
                    <TableCell
                      colSpan={4}
                      className="h-24 text-center text-slate-500"
                    >
                      Hiện chưa có bạn cùng phòng.
                    </TableCell>
                  </TableRow>
                )}
                {roommates.map((roommate) => (
                  <TableRow key={roommate._id}>
                    <TableCell className="font-medium">
                      {roommate.studentId}
                    </TableCell>
                    <TableCell>{roommate.fullName}</TableCell>
                    <TableCell>
                      <span className="flex items-center gap-1.5">
                        <EnvelopeSimple className="size-3.5 text-slate-400" />
                        {roommate.email}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className="flex items-center gap-1.5">
                        <Phone className="size-3.5 text-slate-400" />
                        {roommate.phone || '—'}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}

export default StudentDashboard
