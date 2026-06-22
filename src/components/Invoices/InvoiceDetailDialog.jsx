import { Eye } from '@phosphor-icons/react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog'

const formatMoney = (value) =>
  Number(value || 0).toLocaleString('vi-VN') + ' VND'

function InvoiceDetailDialog({ invoice }) {
  const roomTerm = invoice.invoiceType === 'Room Term'

  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button type="button" variant="outline" size="sm" className="gap-1.5">
            <Eye className="size-4" />
            Xem chi tiết
          </Button>
        }
      />

      <DialogContent className="max-w-xl border-slate-200 bg-white">
        <DialogHeader>
          <DialogTitle>
            {roomTerm
              ? invoice.term
              : `Hóa đơn tháng ${invoice.month}/${invoice.year}`}
          </DialogTitle>
          <DialogDescription>
            Phòng {invoice.room?.roomId || '—'}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <span className="text-slate-500">Trạng thái</span>
            <Badge
              variant="outline"
              className={
                invoice.status === 'Paid'
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                  : 'border-rose-200 bg-rose-50 text-rose-700'
              }
            >
              {invoice.status === 'Paid' ? 'Đã đóng' : 'Chưa trả'}
            </Badge>
          </div>

          {roomTerm ? (
            <div className="space-y-3">
              <div className="flex justify-between gap-4">
                <span>Giá phòng mỗi tháng</span>
                <span>{formatMoney(invoice.roomPricePerMonth)}</span>
              </div>
              <div className="flex justify-between gap-4">
              <span>Thời hạn</span>
                <span>{invoice.roomFeeMonths} tháng</span>
              </div>
              <div className="flex justify-between gap-4">
                <span>Tiền phòng</span>
                <span>{formatMoney(invoice.roomFee)}</span>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex justify-between">
                <span>
                  Điện: {invoice.electricityUsageKwh} kWh ×{' '}
                  {Number(invoice.electricityUnitPrice).toLocaleString('vi-VN')}đ
                </span>
                <span>{formatMoney(invoice.electricityFee)}</span>
              </div>
              <div className="flex justify-between">
                <span>
                  Nước: {invoice.waterUsageM3} m³ ×{' '}
                  {Number(invoice.waterUnitPrice).toLocaleString('vi-VN')}đ
                </span>
                <span>{formatMoney(invoice.waterFee)}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span>
                  Chi phí phát sinh
                  {invoice.otherFeesDescription
                    ? `: ${invoice.otherFeesDescription}`
                    : ''}
                </span>
                <span className="shrink-0">{formatMoney(invoice.otherFees)}</span>
              </div>
            </div>
          )}

          <div className="flex justify-between border-t border-emerald-200 bg-emerald-50 p-4 text-base font-semibold text-emerald-900">
            <span>Tổng tiền</span>
            <span>{formatMoney(invoice.totalAmount)}</span>
          </div>

          {invoice.paidAt && (
            <p className="text-right text-xs text-slate-500">
              Đã thanh toán lúc: {new Date(invoice.paidAt).toLocaleString('vi-VN')}
            </p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default InvoiceDetailDialog
