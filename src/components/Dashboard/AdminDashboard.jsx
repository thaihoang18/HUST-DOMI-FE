import { useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import { toast } from 'sonner'
import {
  Bed,
  Buildings,
  Student
} from '@phosphor-icons/react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const API = 'http://localhost:5001/api'

const formatMoney = (value) =>
  `${Number(value || 0).toLocaleString('vi-VN')} VND`

function StatCard({ label, value, note, Icon, tone }) {
  const tones = {
    emerald: 'border-emerald-200 bg-emerald-50 text-emerald-700',
    sky: 'border-sky-200 bg-sky-50 text-sky-700',
    amber: 'border-amber-200 bg-amber-50 text-amber-700',
    rose: 'border-rose-200 bg-rose-50 text-rose-700'
  }

  return (
    <Card className="border-slate-200/80 bg-white/90 shadow-[0_18px_50px_-36px_rgba(15,23,42,0.35)]">
      <CardContent className="flex items-start justify-between gap-4 p-5">
        <div>
          <p className="text-xs font-medium text-slate-500">{label}</p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-slate-900">
            {value}
          </p>
          <p className="mt-1 text-[11px] text-slate-500">{note}</p>
        </div>
        <div className={`flex size-10 items-center justify-center border ${tones[tone]}`}>
          <Icon className="size-5" weight="duotone" />
        </div>
      </CardContent>
    </Card>
  )
}

function OccupancyOverview({ rooms }) {
  const capacity = rooms.reduce((sum, room) => sum + room.capacity, 0)
  const occupants = rooms.reduce(
    (sum, room) => sum + room.currentOccupants,
    0
  )
  const rate = capacity ? Math.round((occupants / capacity) * 100) : 0
  const available = Math.max(capacity - occupants, 0)
  return (
    <Card className="border-slate-200/80 bg-white/90 shadow-[0_20px_60px_-40px_rgba(15,23,42,0.3)]">
      <CardHeader className="border-b border-slate-200/70">
        <CardTitle className="text-base">Tỷ lệ lấp đầy toàn KTX</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-6 p-5 sm:grid-cols-[auto_1fr] sm:items-center">
        <div
          className="relative mx-auto flex size-40 items-center justify-center rounded-full"
          style={{
            background: `conic-gradient(#10b981 ${rate * 3.6}deg, #d1fae5 0deg)`
          }}
        >
          <div className="flex size-28 flex-col items-center justify-center rounded-full bg-white shadow-inner">
            <span className="text-3xl font-semibold text-slate-900">{rate}%</span>
            <span className="text-[11px] text-slate-500">đã sử dụng</span>
          </div>
        </div>

        <div className="grid gap-3">
          {[
            ['Đang sử dụng', occupants, 'bg-emerald-500'],
            ['Giường còn trống', available, 'bg-teal-300']
          ].map(([label, value, color]) => (
            <div
              key={label}
              className="flex items-center justify-between border-b border-slate-100 pb-3 last:border-0 last:pb-0"
            >
              <span className="flex items-center gap-2 text-xs text-slate-600">
                <span className={`size-2 ${color}`} />
                {label}
              </span>
              <span className="font-semibold text-slate-900">{value}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

function BlockOccupancyChart({ rooms }) {
  const blocks = Object.values(
    rooms.reduce((result, room) => {
      const key = room.block
      if (!result[key]) {
        result[key] = { block: key, capacity: 0, occupants: 0, rooms: 0 }
      }
      result[key].capacity += room.capacity
      result[key].occupants += room.currentOccupants
      result[key].rooms += 1
      return result
    }, {})
  ).sort((first, second) => second.occupants - first.occupants)

  return (
    <Card className="border-slate-200/80 bg-white/90 shadow-[0_20px_60px_-40px_rgba(15,23,42,0.3)]">
      <CardHeader className="border-b border-slate-200/70">
        <CardTitle className="text-base">Mức sử dụng theo block</CardTitle>
      </CardHeader>
      <CardContent className="space-y-5 p-5">
        {blocks.length === 0 && (
          <p className="py-10 text-center text-xs text-slate-500">
            Chưa có dữ liệu phòng.
          </p>
        )}

        {blocks.map((item) => {
          const rate = item.capacity
            ? Math.round((item.occupants / item.capacity) * 100)
            : 0

          return (
            <div key={item.block} className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <div>
                  <span className="font-semibold text-slate-800">
                    {item.block}
                  </span>
                  <span className="ml-2 text-slate-400">
                    {item.rooms} phòng
                  </span>
                </div>
                <span className="text-slate-500">
                  {item.occupants}/{item.capacity} · {rate}%
                </span>
              </div>
              <div className="h-2.5 overflow-hidden bg-slate-100">
                <div
                  className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all"
                  style={{ width: `${Math.min(rate, 100)}%` }}
                />
              </div>
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}

function FinanceOverview({ invoices }) {
  const paid = invoices
    .filter((invoice) => invoice.status === 'Paid')
    .reduce((sum, invoice) => sum + invoice.totalAmount, 0)
  const unpaidInvoices = invoices.filter(
    (invoice) => invoice.status === 'Unpaid'
  )
  const unpaid = unpaidInvoices.reduce(
    (sum, invoice) => sum + invoice.totalAmount,
    0
  )
  const total = paid + unpaid
  const collectionRate = total ? Math.round((paid / total) * 100) : 0

  return (
    <Card className="border-slate-200/80 bg-white/90 shadow-[0_20px_60px_-40px_rgba(15,23,42,0.3)]">
      <CardHeader className="border-b border-slate-200/70">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">Tình hình thu tiền</CardTitle>
          <Badge
            variant="outline"
            className="border-emerald-200 bg-emerald-50 text-emerald-700"
          >
            Đã thu {collectionRate}%
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-5 p-5">
        <div className="h-4 overflow-hidden bg-rose-100">
          <div
            className="h-full bg-emerald-500"
            style={{ width: `${collectionRate}%` }}
          />
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <div className="border border-emerald-200 bg-emerald-50/70 p-4">
            <p className="text-xs text-emerald-700">Đã thu</p>
            <p className="mt-2 text-lg font-semibold text-emerald-900">
              {formatMoney(paid)}
            </p>
          </div>
          <div className="border border-rose-200 bg-rose-50/70 p-4">
            <p className="text-xs text-rose-700">
              Chưa thu · {unpaidInvoices.length} hóa đơn
            </p>
            <p className="mt-2 text-lg font-semibold text-rose-900">
              {formatMoney(unpaid)}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function AdminDashboard({ authUser }) {
  const [data, setData] = useState({
    rooms: [],
    students: [],
    invoices: []
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true

    Promise.all([
      axios.get(`${API}/rooms`),
      axios.get(`${API}/students`),
      axios.get(`${API}/invoices`)
    ])
      .then(
        ([
          roomsResponse,
          studentsResponse,
          invoicesResponse
        ]) => {
          if (!active) return
          setData({
            rooms: roomsResponse.data,
            students: studentsResponse.data,
            invoices: invoicesResponse.data
          })
        }
      )
      .catch((error) => {
        if (active) {
          toast.error(
            error.response?.data?.message || 'Không thể tải dữ liệu dashboard'
          )
        }
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const overview = useMemo(() => {
    const capacity = data.rooms.reduce((sum, room) => sum + room.capacity, 0)
    const occupants = data.rooms.reduce(
      (sum, room) => sum + room.currentOccupants,
      0
    )
    return {
      capacity,
      occupants,
      availableBeds: Math.max(capacity - occupants, 0),
    }
  }, [data])

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center text-sm text-slate-500">
        Đang tải tổng quan...
      </div>
    )
  }

  return (
    <div className="min-h-screen space-y-6 py-6 text-slate-900">
      <section className="relative overflow-hidden rounded-2xl border border-emerald-200/60 bg-white/85 p-5 shadow-lg shadow-emerald-900/5 backdrop-blur sm:p-6">
        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-emerald-400 via-teal-400 to-amber-300" />
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-700">
          Tổng quan ký túc xá
        </p>
        <div className="mt-2 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
              Chào cán bộ {authUser.fullName}
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Tổng quan vận hành và các đầu việc cần chú ý.
            </p>
          </div>
          <Badge
            variant="outline"
            className="border-emerald-200 bg-emerald-50 text-emerald-700"
          >
            Dữ liệu hiện tại
          </Badge>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <StatCard
          label="Sinh viên nội trú"
          value={overview.occupants}
          note={`${data.students.length} tài khoản sinh viên`}
          Icon={Student}
          tone="emerald"
        />
        <StatCard
          label="Tổng số phòng"
          value={data.rooms.length}
          note={`${overview.capacity} tổng số giường`}
          Icon={Buildings}
          tone="sky"
        />
        <StatCard
          label="Chỗ ở còn trống"
          value={overview.availableBeds}
          note="Có thể tiếp nhận thêm sinh viên"
          Icon={Bed}
          tone="amber"
        />
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <OccupancyOverview rooms={data.rooms} />
        <BlockOccupancyChart rooms={data.rooms} />
      </section>

      <section>
        <FinanceOverview invoices={data.invoices} />
      </section>
    </div>
  )
}

export default AdminDashboard
