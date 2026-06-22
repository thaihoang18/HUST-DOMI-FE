import { useState } from 'react'
import { Badge } from '@/components/ui/badge'
import {
  Card,
  CardContent,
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
import InvoiceDetailDialog from './InvoiceDetailDialog'
import TablePagination from '@/components/TablePagination'

const ITEMS_PER_PAGE = 10
const formatMoney = (value) =>
  Number(value || 0).toLocaleString('vi-VN') + ' VND'

function StudentInvoiceTable({ invoices, loading, room }) {
  const [currentPage, setCurrentPage] = useState(1)
  const sortedInvoices = [...invoices].sort((first, second) => {
    if (first.status !== second.status) {
      return first.status === 'Unpaid' ? -1 : 1
    }
    return new Date(second.createdAt) - new Date(first.createdAt)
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

  return (
    <div className="space-y-6">
      <Card className="border-slate-200/80 bg-white/90 shadow-[0_20px_60px_-40px_rgba(15,23,42,0.25)]">
      <CardHeader className="border-b border-slate-200/70">
        <CardTitle className="text-base">
          Hóa đơn phòng {room?.roomId || '—'}
        </CardTitle>
      </CardHeader>

      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50/80">
              <TableHead>Kỳ</TableHead>
              <TableHead>Loại</TableHead>
              <TableHead>Tổng tiền</TableHead>
              <TableHead>Trạng thái</TableHead>
              <TableHead>Ngày tạo</TableHead>
              <TableHead className="text-right">Chi tiết</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {!loading && sortedInvoices.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="h-28 text-center text-slate-500"
                >
                  Phòng hiện chưa có hóa đơn.
                </TableCell>
              </TableRow>
            )}

            {loading && (
              <TableRow>
                <TableCell
                  colSpan={6}
                  className="h-28 text-center text-slate-500"
                >
                  Đang tải hóa đơn...
                </TableCell>
              </TableRow>
            )}

            {!loading &&
              pageInvoices.map((invoice) => {
                const roomTerm = invoice.invoiceType === 'Room Term'

                return (
                  <TableRow
                    key={invoice._id}
                    className={invoice.status === 'Unpaid' ? 'bg-amber-50/50' : ''}
                  >
                    <TableCell className="font-medium">
                      {roomTerm
                        ? invoice.term
                        : `${String(invoice.month).padStart(2, '0')}/${invoice.year}`}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={
                          roomTerm
                            ? 'border-amber-200 bg-amber-50 text-amber-700'
                            : 'border-sky-200 bg-sky-50 text-sky-700'
                        }
                      >
                        {roomTerm ? 'Tiền phòng' : 'Điện nước'}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-semibold">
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
                      {new Date(invoice.createdAt).toLocaleDateString('vi-VN')}
                    </TableCell>
                    <TableCell>
                      <div className="flex justify-end">
                        <InvoiceDetailDialog invoice={invoice} />
                      </div>
                    </TableCell>
                  </TableRow>
                )
              })}
          </TableBody>
        </Table>
      </CardContent>
      </Card>
      {!loading && (
        <TablePagination
          currentPage={effectivePage}
          totalItems={sortedInvoices.length}
          itemsPerPage={ITEMS_PER_PAGE}
          onPageChange={setCurrentPage}
            itemLabel="hóa đơn"
        />
      )}
    </div>
  )
}

export default StudentInvoiceTable
