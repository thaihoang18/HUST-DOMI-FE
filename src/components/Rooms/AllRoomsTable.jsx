import axios from 'axios'
import { toast } from 'sonner'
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
import { Trash } from '@phosphor-icons/react'
import EditRoomDialog from './EditRoomDialog'

const statusStyles = {
  Available: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  Full: 'border-amber-200 bg-amber-50 text-amber-700'
}

const statusLabels = {
  Available: 'Còn chỗ',
  Full: 'Đã đầy'
}

function AllRoomsTable({ rooms, onChanged }) {
  const handleDelete = async (room) => {
    const confirmed = window.confirm(
      `Bạn có chắc muốn xóa phòng ${room.roomId}? Sinh viên trong phòng sẽ được chuyển về trạng thái chưa phân phòng.`
    )

    if (!confirmed) return

    try {
      await axios.delete(
        `http://localhost:5001/api/rooms/${encodeURIComponent(room.roomId)}`
      )
      toast.success('Xóa phòng thành công')
      await onChanged()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Không thể xóa phòng')
    }
  }

  return (
    <Card className="border-slate-200/80 bg-white/90 shadow-[0_20px_60px_-40px_rgba(15,23,42,0.25)]">
      <CardHeader className="border-b border-slate-200/70">
        <CardTitle>Danh sách phòng</CardTitle>
        <CardDescription>
        </CardDescription>
      </CardHeader>

      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50/80">
              <TableHead>Phòng</TableHead>
              <TableHead>Tòa</TableHead>
              <TableHead>Loại</TableHead>
              <TableHead>Số người</TableHead>
              <TableHead>Giới tính</TableHead>
              <TableHead>Giá</TableHead>
              <TableHead>Trạng thái</TableHead>
              <TableHead>Tiện nghi</TableHead>
              <TableHead className="text-right">Thao tác</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {rooms.map((room) => (
              <TableRow key={room._id}>
                <TableCell className="font-medium text-slate-900">
                  {room.roomId || `${room.block}-${room.roomNumber}`}
                </TableCell>
                <TableCell>{room.block}</TableCell>
                <TableCell>{room.type.replace('-beds', ' giường')}</TableCell>
                <TableCell>
                  {room.currentOccupants}/{room.capacity}
                </TableCell>
                <TableCell>
                  {room.genderAllocation === 'Male' ? 'Nam' : 'Nữ'}
                </TableCell>
                <TableCell>{room.pricePerMonth.toLocaleString('vi-VN')} VND</TableCell>
                <TableCell>
                  <Badge
                    variant="outline"
                    className={statusStyles[room.status] ?? 'border-slate-200 bg-slate-50 text-slate-700'}
                  >
                    {statusLabels[room.status] || room.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1.5">
                    {room.facilities.map((facility) => (
                      <Badge key={facility} variant="secondary" className="bg-slate-50 text-slate-700">
                        {facility}
                      </Badge>
                    ))}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center justify-end gap-2">
                    <EditRoomDialog room={room} onChanged={onChanged} />
                    <Button
                      type="button"
                      variant="destructive"
                      size="icon-sm"
                      aria-label={`Delete ${room.roomId}`}
                      onClick={() => handleDelete(room)}
                    >
                      <Trash className="size-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

export default AllRoomsTable
