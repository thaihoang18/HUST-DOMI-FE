import { ArrowRight, Buildings, Receipt } from '@phosphor-icons/react'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'

function RoomInvoiceCards({ rooms, invoices, selectedRoomId, onSelect }) {
  const invoicesByRoom = invoices.reduce((result, invoice) => {
    const roomId = invoice.room?._id
    if (!roomId) return result
    result[roomId] = [...(result[roomId] || []), invoice]
    return result
  }, {})

  if (rooms.length === 0) {
    return (
      <div className="border border-slate-200 bg-white/80 p-10 text-center text-sm text-slate-500">
        Không tìm thấy phòng.
      </div>
    )
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {rooms.map((room) => {
        const roomInvoices = invoicesByRoom[room._id] || []
        const unpaidCount = roomInvoices.filter(
          (invoice) => invoice.status === 'Unpaid'
        ).length
        const selected = selectedRoomId === room._id

        return (
          <button
            key={room._id}
            type="button"
            onClick={() => onSelect(room)}
            className="text-left"
          >
            <Card
              className={`h-full transition ${
                selected
                  ? 'border-emerald-500 bg-emerald-50/80 shadow-[0_18px_50px_-28px_rgba(5,150,105,0.7)] ring-1 ring-emerald-400'
                  : 'border-slate-200/80 bg-white/90 hover:border-emerald-300 hover:bg-emerald-50/40'
              }`}
            >
              <CardContent className="space-y-4 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex size-10 items-center justify-center border border-emerald-200 bg-emerald-50 text-emerald-700">
                    <Buildings className="size-5" weight="duotone" />
                  </div>
                  {unpaidCount > 0 && (
                    <Badge
                      variant="outline"
                      className="border-amber-200 bg-amber-50 text-amber-700"
                    >
                      {unpaidCount} chưa trả
                    </Badge>
                  )}
                </div>

                <div>
                  <h3 className="text-base font-semibold text-slate-900">
                    Hóa đơn phòng {room.roomId}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500">
                    {room.type.replace('-beds', ' giường')} ·{' '}
                    {room.currentOccupants}/{room.capacity} sinh viên
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-slate-200/80 pt-3 text-xs">
                  <span className="flex items-center gap-1.5 text-slate-500">
                    <Receipt className="size-4" />
                    {roomInvoices.length} hóa đơn
                  </span>
                  <span className="flex items-center gap-1 text-emerald-700">
                    Xem chi tiết
                    <ArrowRight className="size-4" />
                  </span>
                </div>
              </CardContent>
            </Card>
          </button>
        )
      })}
    </div>
  )
}

export default RoomInvoiceCards
