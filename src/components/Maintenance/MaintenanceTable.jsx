import { useState } from 'react'
import axios from 'axios'
import { toast } from 'sonner'
import { CheckCircle, Wrench } from '@phosphor-icons/react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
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
import RejectMaintenanceDialog from './RejectMaintenanceDialog'
import TablePagination from '@/components/TablePagination'

const ITEMS_PER_PAGE = 10

const statusStyles = {
  Pending: 'border-amber-200 bg-amber-50 text-amber-700',
  Processing: 'border-sky-200 bg-sky-50 text-sky-700',
  Resolved: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  Rejected: 'border-rose-200 bg-rose-50 text-rose-700'
}

const statusLabels = {
  Pending: 'Chờ xử lý',
  Processing: 'Đang sửa chữa',
  Resolved: 'Đã hoàn thành',
  Rejected: 'Đã từ chối'
}

function MaintenanceTable({ requests, adminView, loading, onChanged }) {
  const [currentPage, setCurrentPage] = useState(1)
  const totalPages = Math.max(
    Math.ceil(requests.length / ITEMS_PER_PAGE),
    1
  )
  const effectivePage = Math.min(currentPage, totalPages)
  const pageRequests = requests.slice(
    (effectivePage - 1) * ITEMS_PER_PAGE,
    effectivePage * ITEMS_PER_PAGE
  )

  const updateStatus = async (request, action) => {
    const message =
      action === 'processing'
        ? 'Tiếp nhận yêu cầu và chuyển sang Processing?'
        : 'Xác nhận sự cố đã được sửa chữa xong?'

    if (!window.confirm(message)) return

    try {
      const { data } = await axios.patch(
        `http://localhost:5001/api/maintenance/${request._id}/${action}`
      )
      toast.success(data.message)
      await onChanged()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Không thể cập nhật yêu cầu')
    }
  }

  return (
    <div className="space-y-6">
      <Card className="border-slate-200/80 bg-white/90 shadow-[0_20px_60px_-40px_rgba(15,23,42,0.25)]">
      <CardHeader className="border-b border-slate-200/70">
        <CardTitle className="text-base">
          {adminView ? 'Danh sách yêu cầu bảo trì' : 'Yêu cầu của tôi'}
        </CardTitle>
      </CardHeader>

      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50/80">
              {adminView && <TableHead>Sinh viên</TableHead>}
              <TableHead>Phòng</TableHead>
              <TableHead>Tiêu đề</TableHead>
              <TableHead>Mô tả</TableHead>
              <TableHead>Trạng thái</TableHead>
              <TableHead>Kết quả</TableHead>
              <TableHead>Ngày tạo</TableHead>
              {adminView && <TableHead className="text-right">Thao tác</TableHead>}
            </TableRow>
          </TableHeader>

          <TableBody>
            {!loading && requests.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={adminView ? 8 : 7}
                  className="h-28 text-center text-slate-500"
                >
                  Chưa có yêu cầu bảo trì.
                </TableCell>
              </TableRow>
            )}

            {loading && (
              <TableRow>
                <TableCell
                  colSpan={adminView ? 8 : 7}
                  className="h-28 text-center text-slate-500"
                >
                  Đang tải yêu cầu...
                </TableCell>
              </TableRow>
            )}

            {!loading &&
              pageRequests.map((request) => (
                <TableRow key={request._id}>
                  {adminView && (
                    <TableCell>
                      <div className="font-medium text-slate-900">
                        {request.student?.fullName}
                      </div>
                      <div className="text-[11px] text-slate-500">
                        {request.student?.studentId}
                      </div>
                    </TableCell>
                  )}
                  <TableCell className="font-medium">
                    {request.room?.roomId || '—'}
                  </TableCell>
                  <TableCell>{request.title}</TableCell>
                  <TableCell className="max-w-64 whitespace-normal">
                    {request.description}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={statusStyles[request.status]}
                    >
                      {statusLabels[request.status]}
                    </Badge>
                  </TableCell>
                  <TableCell className="max-w-52 whitespace-normal text-slate-600">
                    {request.status === 'Rejected'
                      ? request.rejectionReason
                      : request.status === 'Resolved'
                        ? 'Đã hoàn thành sửa chữa'
                        : request.status === 'Processing'
                          ? 'Đang sửa chữa'
                          : 'Đang chờ xử lý'}
                  </TableCell>
                  <TableCell>
                    {new Date(request.createdAt).toLocaleDateString('vi-VN')}
                  </TableCell>
                  {adminView && (
                    <TableCell>
                      <div className="flex justify-end">
                        {request.status === 'Pending' && (
                          <div className="flex gap-2">
                            <Button
                              type="button"
                              size="sm"
                              className="gap-1 bg-sky-600 hover:bg-sky-700"
                              onClick={() => updateStatus(request, 'processing')}
                            >
                              <Wrench className="size-4" />
                              Tiếp nhận
                            </Button>
                            <RejectMaintenanceDialog
                              request={request}
                              onChanged={onChanged}
                            />
                          </div>
                        )}

                        {request.status === 'Processing' && (
                          <Button
                            type="button"
                            size="sm"
                            className="gap-1 bg-emerald-600 hover:bg-emerald-700"
                            onClick={() => updateStatus(request, 'resolved')}
                          >
                            <CheckCircle className="size-4" />
                            Hoàn thành
                          </Button>
                        )}

                        {['Resolved', 'Rejected'].includes(request.status) && (
                          <span className="text-xs text-slate-400">
                            {request.status === 'Resolved'
                              ? 'Đã hoàn thành'
                              : 'Đã từ chối'}
                          </span>
                        )}
                      </div>
                    </TableCell>
                  )}
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </CardContent>
      </Card>
      {!loading && (
        <TablePagination
          currentPage={effectivePage}
          totalItems={requests.length}
          itemsPerPage={ITEMS_PER_PAGE}
          onPageChange={setCurrentPage}
            itemLabel="yêu cầu"
        />
      )}
    </div>
  )
}

export default MaintenanceTable
