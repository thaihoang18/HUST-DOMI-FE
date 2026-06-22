import { useState } from 'react'
import axios from 'axios'
import { toast } from 'sonner'
import {
  ArrowLeft,
  Bell,
  CheckCircle,
  ArrowCounterClockwise,
  Trash
} from '@phosphor-icons/react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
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
import CreateInvoiceDialog from './CreateInvoiceDialog'
import TablePagination from '@/components/TablePagination'

const ITEMS_PER_PAGE = 10
const formatMoney = (value) =>
  Number(value || 0).toLocaleString('vi-VN') + ' VND'

function RoomInvoiceTable({ room, invoices, onChanged, onClose }) {
  const [currentPage, setCurrentPage] = useState(1)
  const sortedInvoices = [...invoices].sort((first, second) => {
    const firstPriority =
      first.invoiceType === 'Room Term' && first.status === 'Unpaid' ? 1 : 0
    const secondPriority =
      second.invoiceType === 'Room Term' && second.status === 'Unpaid' ? 1 : 0

    if (firstPriority !== secondPriority) {
      return secondPriority - firstPriority
    }

    return (
      (second.year || 0) - (first.year || 0) ||
      (second.month || 0) - (first.month || 0) ||
      new Date(second.createdAt) - new Date(first.createdAt)
    )
  })
  const totalPages = Math.max(
    Math.ceil(sortedInvoices.length / ITEMS_PER_PAGE),
    1
  )
  const effectivePage = Math.min(currentPage, totalPages)
  const pageInvoices = sortedInvoices.slice(
    (effectivePage - 1) * ITEMS_PER_PAGE,
    effectivePage * ITEMS_PER_PAGE
  )

  const togglePaid = async (invoice) => {
    const nextStatus = invoice.status === 'Paid' ? 'Unpaid' : 'Paid'

    try {
      await axios.put(`http://localhost:5001/api/invoices/${invoice._id}`, {
        status: nextStatus
      })
      toast.success(
        nextStatus === 'Paid'
          ? 'Đã xác nhận đóng tiền'
          : 'Đã hoàn tác trạng thái thanh toán'
      )
      await onChanged()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Không thể cập nhật hóa đơn')
    }
  }

  const remind = async (invoice) => {
    try {
      const { data } = await axios.patch(
        `http://localhost:5001/api/invoices/${invoice._id}/remind`
      )
      toast.success(data.message)
      await onChanged()
    } catch (error) {
      toast.error(
        error.response?.data?.message || 'Không thể gửi nhắc nhở'
      )
    }
  }

  const deleteInvoice = async (invoice) => {
    const label =
      invoice.invoiceType === 'Room Term'
        ? invoice.term
        : `${String(invoice.month).padStart(2, '0')}/${invoice.year}`

    if (!window.confirm(`Bạn có chắc muốn xóa hóa đơn ${label}?`)) return

    try {
      await axios.delete(
        `http://localhost:5001/api/invoices/${invoice._id}`
      )
      toast.success('Xóa hóa đơn thành công')
      await onChanged()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Không thể xóa hóa đơn')
    }
  }

  return (
    <div className="space-y-6">
      <Card className="border-emerald-200/80 bg-white/95 shadow-[0_22px_70px_-38px_rgba(15,23,42,0.35)]">
      <CardHeader className="border-b border-slate-200/70">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="-ml-2 mb-2 gap-1.5 text-slate-500"
              onClick={onClose}
            >
              <ArrowLeft className="size-4" />
              Quay lại danh sách phòng
            </Button>
            <CardTitle className="text-lg">
              Hóa đơn phòng {room.roomId}
            </CardTitle>
            <CardDescription>
              Giá phòng: {formatMoney(room.pricePerMonth)}/tháng
            </CardDescription>
          </div>

          <CreateInvoiceDialog room={room} onCreated={onChanged} />
        </div>
      </CardHeader>

      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50/80">
              <TableHead>Kỳ</TableHead>
              <TableHead>Loại</TableHead>
              <TableHead>Điện</TableHead>
              <TableHead>Nước</TableHead>
              <TableHead>Phát sinh</TableHead>
              <TableHead>Tiền phòng</TableHead>
              <TableHead>Tổng tiền</TableHead>
              <TableHead>Trạng thái</TableHead>
              <TableHead className="text-right">Thao tác</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {sortedInvoices.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={9}
                  className="h-28 text-center text-slate-500"
                >
                  Phòng chưa có hóa đơn.
                </TableCell>
              </TableRow>
            )}

            {pageInvoices.map((invoice) => {
              const highlighted =
                invoice.invoiceType === 'Room Term' &&
                invoice.status === 'Unpaid'
              const roomTerm = invoice.invoiceType === 'Room Term'

              return (
                <TableRow
                  key={invoice._id}
                  className={highlighted ? 'bg-amber-50/70' : ''}
                >
                  <TableCell className="font-medium">
                    {roomTerm
                      ? invoice.term
                      : `${String(invoice.month).padStart(2, '0')}/${invoice.year}`}
                  </TableCell>
                  <TableCell>
                    {roomTerm ? (
                      <Badge
                        variant="outline"
                        className="border-amber-300 bg-amber-100 text-amber-800"
                      >
                        Tiền phòng
                      </Badge>
                    ) : (
                      <Badge
                        variant="outline"
                        className="border-sky-200 bg-sky-50 text-sky-700"
                      >
                        Điện nước
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell>
                    {roomTerm ? '—' : (
                      <>
                        <div>{invoice.electricityUsageKwh} kWh</div>
                        <div className="text-[11px] text-slate-500">
                          {formatMoney(invoice.electricityFee)}
                        </div>
                      </>
                    )}
                  </TableCell>
                  <TableCell>
                    {roomTerm ? '—' : (
                      <>
                        <div>{invoice.waterUsageM3} m³</div>
                        <div className="text-[11px] text-slate-500">
                          {formatMoney(invoice.waterFee)}
                        </div>
                      </>
                    )}
                  </TableCell>
                  <TableCell className="max-w-44 whitespace-normal">
                    {roomTerm ? '—' : (
                      <>
                        <div>{formatMoney(invoice.otherFees)}</div>
                        {invoice.otherFeesDescription && (
                          <div className="text-[11px] text-slate-500">
                            {invoice.otherFeesDescription}
                          </div>
                        )}
                      </>
                    )}
                  </TableCell>
                  <TableCell>{formatMoney(invoice.roomFee)}</TableCell>
                  <TableCell className="font-semibold text-slate-900">
                    {formatMoney(invoice.totalAmount)}
                  </TableCell>
                  <TableCell>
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
                  </TableCell>
                  <TableCell>
                    <div className="flex justify-end gap-2">
                      {invoice.status === 'Unpaid' && (
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          className="gap-1"
                          onClick={() => remind(invoice)}
                        >
                          <Bell className="size-4" />
                          {invoice.reminderActive ? 'Nhắc lại' : 'Nhắc nhở'}
                        </Button>
                      )}
                      <Button
                        type="button"
                        size="sm"
                        variant={
                          invoice.status === 'Paid' ? 'outline' : 'default'
                        }
                        className={
                          invoice.status === 'Paid'
                            ? 'gap-1'
                            : 'gap-1 bg-emerald-600 hover:bg-emerald-700'
                        }
                        onClick={() => togglePaid(invoice)}
                      >
                        {invoice.status === 'Paid' ? (
                          <>
                            <ArrowCounterClockwise className="size-4" />
                            Hoàn tác
                          </>
                        ) : (
                          <>
                            <CheckCircle className="size-4" />
                            Đã đóng
                          </>
                        )}
                      </Button>
                      <Button
                        type="button"
                        variant="destructive"
                        size="icon-sm"
                        aria-label="Delete invoice"
                        onClick={() => deleteInvoice(invoice)}
                      >
                        <Trash className="size-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </CardContent>
      </Card>
      <TablePagination
        currentPage={effectivePage}
        totalItems={sortedInvoices.length}
        itemsPerPage={ITEMS_PER_PAGE}
        onPageChange={setCurrentPage}
        itemLabel="hóa đơn"
      />
    </div>
  )
}

export default RoomInvoiceTable
