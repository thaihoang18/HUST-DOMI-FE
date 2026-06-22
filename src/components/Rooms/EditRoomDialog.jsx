import { useState } from 'react'
import axios from 'axios'
import { toast } from 'sonner'
import { PencilSimple, UserMinus } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table'

const API_URL = 'http://localhost:5001/api/rooms'

const getRoomForm = (room) => ({
  roomNumber: room.roomNumber,
  block: room.block,
  type: room.type,
  genderAllocation: room.genderAllocation,
  pricePerMonth: room.pricePerMonth,
  facilities: (room.facilities || []).join(', ')
})

function EditRoomDialog({ room, onChanged }) {
  const [open, setOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const [removingStudentId, setRemovingStudentId] = useState('')
  const [form, setForm] = useState(() => getRoomForm(room))

  const handleOpenChange = (nextOpen) => {
    if (nextOpen) setForm(getRoomForm(room))
    setOpen(nextOpen)
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSaving(true)

    try {
      await axios.put(`${API_URL}/${encodeURIComponent(room.roomId)}`, {
        ...form,
        pricePerMonth: Number(form.pricePerMonth),
        facilities: form.facilities
          .split(',')
          .map((facility) => facility.trim())
          .filter(Boolean)
      })
      toast.success('Cập nhật phòng thành công')
      setOpen(false)
      await onChanged()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Không thể cập nhật phòng')
    } finally {
      setSaving(false)
    }
  }

  const handleRemoveStudent = async (student) => {
    const confirmed = window.confirm(
      `Đưa ${student.fullName} (${student.studentId}) ra khỏi phòng ${room.roomId}?`
    )

    if (!confirmed) return

    setRemovingStudentId(student.studentId)
    try {
      await axios.delete(
        `${API_URL}/${encodeURIComponent(room.roomId)}/students/${encodeURIComponent(student.studentId)}`
      )
      toast.success('Đã đưa sinh viên ra khỏi phòng')
      await onChanged()
    } catch (error) {
      toast.error(
        error.response?.data?.message || 'Không thể đưa sinh viên ra khỏi phòng'
      )
    } finally {
      setRemovingStudentId('')
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          <Button
            type="button"
            variant="outline"
            size="icon-sm"
            aria-label={`Edit ${room.roomId}`}
          >
            <PencilSimple className="size-4" />
          </Button>
        }
      />

      <DialogContent className="max-h-[92vh] w-[calc(60vw-2rem)] max-w-none overflow-y-auto border-slate-200 bg-white p-0 sm:max-w-[90rem]">
        <form onSubmit={handleSubmit}>
          <div className="border-b border-slate-200 px-5 py-4">
            <DialogHeader>
              <DialogTitle className="text-base">
                Chỉnh sửa phòng {room.roomId}
              </DialogTitle>
              <DialogDescription>
                Cập nhật thông tin và quản lý sinh viên trong phòng.
              </DialogDescription>
            </DialogHeader>
          </div>

          <div className="grid gap-4 px-5 py-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor={`roomNumber-${room._id}`}>Số phòng</Label>
              <Input
                id={`roomNumber-${room._id}`}
                name="roomNumber"
                value={form.roomNumber}
                onChange={handleChange}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor={`block-${room._id}`}>Tòa</Label>
              <Input
                id={`block-${room._id}`}
                name="block"
                value={form.block}
                onChange={handleChange}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor={`type-${room._id}`}>Loại phòng</Label>
              <select
                id={`type-${room._id}`}
                name="type"
                value={form.type}
                onChange={handleChange}
                className="h-8 w-full border border-slate-200 bg-white px-2.5 text-xs outline-none focus:border-emerald-500"
              >
                <option value="4-beds">4-beds</option>
                <option value="6-beds">6-beds</option>
                <option value="8-beds">8-beds</option>
                <option value="10-beds">10-beds</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor={`gender-${room._id}`}>Giới tính</Label>
              <select
                id={`gender-${room._id}`}
                name="genderAllocation"
                value={form.genderAllocation}
                onChange={handleChange}
                className="h-8 w-full border border-slate-200 bg-white px-2.5 text-xs outline-none focus:border-emerald-500"
              >
                <option value="Male">Nam</option>
                <option value="Female">Nữ</option>
                <option value="All">All</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor={`price-${room._id}`}>Giá mỗi tháng</Label>
              <Input
                id={`price-${room._id}`}
                name="pricePerMonth"
                type="number"
                min="0"
                value={form.pricePerMonth}
                onChange={handleChange}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor={`facilities-${room._id}`}>Tiện nghi</Label>
              <Input
                id={`facilities-${room._id}`}
                name="facilities"
                value={form.facilities}
                onChange={handleChange}
                placeholder="Quạt, bàn học, tủ quần áo"
              />
            </div>
          </div>

          <div className="border-t border-slate-200 px-5 py-4">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  Sinh viên trong phòng
                </h3>
                <p className="text-xs text-slate-500">
                  {room.students?.length || 0}/{room.capacity} sinh viên
                </p>
              </div>
            </div>

            <div className="border border-slate-200">
              <Table className="table-fixed">
                <TableHeader>
                  <TableRow className="bg-slate-50">
                    <TableHead className="w-[16%]">MSSV</TableHead>
                    <TableHead className="w-[24%]">Họ tên</TableHead>
                    <TableHead className="w-[30%]">Email</TableHead>
                    <TableHead className="w-[17%]">Số điện thoại</TableHead>
                    <TableHead className="w-[13%] text-right">Thao tác</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {!room.students?.length && (
                    <TableRow>
                      <TableCell
                        colSpan={5}
                        className="h-20 text-center text-slate-500"
                      >
                        Phòng chưa có sinh viên.
                      </TableCell>
                    </TableRow>
                  )}

                  {room.students?.map((student) => (
                    <TableRow key={student._id}>
                      <TableCell className="font-medium whitespace-normal">
                        {student.studentId}
                      </TableCell>
                      <TableCell className="break-words whitespace-normal">
                        {student.fullName}
                      </TableCell>
                      <TableCell className="break-words whitespace-normal">
                        {student.email}
                      </TableCell>
                      <TableCell className="whitespace-normal">
                        {student.phone || '—'}
                      </TableCell>
                      <TableCell>
                        <div className="flex justify-end">
                          <Button
                            type="button"
                            variant="destructive"
                            size="sm"
                            className="gap-1.5"
                            disabled={removingStudentId === student.studentId}
                            onClick={() => handleRemoveStudent(student)}
                          >
                            <UserMinus className="size-4" />
                            Xóa khỏi phòng
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>

          <DialogFooter className="border-t border-slate-200 px-5 py-4">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Hủy
            </Button>
            <Button
              type="submit"
              disabled={saving}
              className="bg-emerald-600 hover:bg-emerald-700"
            >
              {saving ? 'Đang lưu...' : 'Lưu thay đổi'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default EditRoomDialog
