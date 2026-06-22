import axios from 'axios'
import { toast } from 'sonner'
import { Trash } from '@phosphor-icons/react'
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
import StudentFormDialog from './StudentFormDialog'

const API_URL = 'http://localhost:5001/api/students'

function AllStudentsTable({ students, rooms, onChanged, loading }) {
  const roomMap = new Map(rooms.map((room) => [room._id, room]))

  const handleDelete = async (student) => {
    const confirmed = window.confirm(
      `Bạn có chắc muốn xóa sinh viên ${student.fullName} (${student.studentId})?`
    )

    if (!confirmed) return

    try {
      await axios.delete(`${API_URL}/${student.studentId}`)
      toast.success('Xóa sinh viên thành công')
      await onChanged()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Không thể xóa sinh viên')
    }
  }

  return (
    <Card className="border-slate-200/80 bg-white/90 shadow-[0_20px_60px_-40px_rgba(15,23,42,0.25)]">
      <CardHeader className="border-b border-slate-200/70">
        <CardTitle>Danh sách sinh viên</CardTitle>
      </CardHeader>

      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50/80">
              <TableHead>MSSV</TableHead>
              <TableHead>Họ tên</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Số điện thoại</TableHead>
              <TableHead>Giới tính</TableHead>
              <TableHead>Phòng hiện tại</TableHead>
              <TableHead className="text-center">Thao tác</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {!loading && students.length === 0 && (
              <TableRow>
                <TableCell colSpan={7} className="h-28 text-center text-slate-500">
                  Không tìm thấy sinh viên.
                </TableCell>
              </TableRow>
            )}

            {loading && (
              <TableRow>
                <TableCell colSpan={7} className="h-28 text-center text-slate-500">
                  Đang tải danh sách...
                </TableCell>
              </TableRow>
            )}

            {!loading &&
              students.map((student) => {
                const room = roomMap.get(student.currentRoom)

                return (
                  <TableRow key={student.studentId}>
                    <TableCell className="font-semibold text-slate-900">
                      {student.studentId}
                    </TableCell>
                    <TableCell>{student.fullName}</TableCell>
                    <TableCell className="text-slate-600">{student.email}</TableCell>
                    <TableCell>{student.phone || '—'}</TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={
                          student.gender === 'Female'
                            ? 'border-rose-200 bg-rose-50 text-rose-700'
                            : 'border-sky-200 bg-sky-50 text-sky-700'
                        }
                      >
                        {student.gender === 'Male' ? 'Nam' : 'Nữ'}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      {room ? (
                        <Badge
                          variant="outline"
                          className="border-emerald-200 bg-emerald-50 text-emerald-700"
                        >
                          {room.roomId || `${room.block}-${room.roomNumber}`}
                        </Badge>
                      ) : (
                        <Badge
                          variant="outline"
                          className="border-amber-200 bg-amber-50 text-amber-700"
                        >
                          Chưa có phòng
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center justify-center gap-2">
                        <StudentFormDialog
                          student={student}
                          rooms={rooms}
                          onSaved={onChanged}
                        />
                        <Button
                          type="button"
                          variant="destructive"
                          size="icon-sm"
                          onClick={() => handleDelete(student)}
                          aria-label={`Delete ${student.studentId}`}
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
  )
}

export default AllStudentsTable
