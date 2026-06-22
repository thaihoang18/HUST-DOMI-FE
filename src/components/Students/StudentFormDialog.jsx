import { useState } from 'react'
import axios from 'axios'
import { toast } from 'sonner'
import { PencilSimple, PlusCircle } from '@phosphor-icons/react'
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

const API_URL = 'http://localhost:5001/api/students'

const emptyForm = {
  studentId: '',
  password: '',
  fullName: '',
  email: '',
  phone: '',
  gender: 'Male',
  currentRoom: ''
}

const getInitialForm = (student) =>
  student
    ? {
        studentId: student.studentId,
        password: '',
        fullName: student.fullName,
        email: student.email,
        phone: student.phone || '',
        gender: student.gender,
        currentRoom: student.currentRoom || ''
      }
    : emptyForm

function StudentFormDialog({ student, rooms, onSaved }) {
  const editing = Boolean(student)
  const [open, setOpen] = useState(false)
  const [saving, setSaving] = useState(false)
  const [form, setForm] = useState(() => getInitialForm(student))

  const handleOpenChange = (nextOpen) => {
    if (nextOpen) {
      setForm(getInitialForm(student))
    }
    setOpen(nextOpen)
  }

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSaving(true)

    const payload = {
      fullName: form.fullName,
      email: form.email,
      phone: form.phone,
      gender: form.gender,
      currentRoom: form.currentRoom || null
    }

    try {
      if (editing) {
        await axios.put(`${API_URL}/${student.studentId}`, payload)
        toast.success('Cập nhật sinh viên thành công')
      } else {
        await axios.post(API_URL, {
          ...payload,
          studentId: form.studentId,
          password: form.password
        })
        toast.success('Tạo sinh viên thành công')
      }

      setOpen(false)
      await onSaved()
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          (editing ? 'Không thể cập nhật sinh viên' : 'Không thể tạo sinh viên')
      )
    } finally {
      setSaving(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          editing ? (
            <Button
              type="button"
              variant="outline"
              size="icon-sm"
              aria-label={`Edit ${student.studentId}`}
            >
              <PencilSimple className="size-4" />
            </Button>
          ) : (
            <Button
              type="button"
              className="w-full gap-2 bg-emerald-600 hover:bg-emerald-700 sm:w-auto"
            >
              <PlusCircle className="size-4" />
              Add new student
            </Button>
          )
        }
      />

      <DialogContent className="max-w-2xl border-slate-200 bg-white p-0">
        <form onSubmit={handleSubmit}>
          <div className="border-b border-slate-200 px-5 py-4">
            <DialogHeader>
              <DialogTitle className="text-base">
                {editing ? 'Chỉnh sửa sinh viên' : 'Tạo sinh viên mới'}
              </DialogTitle>
              <DialogDescription>
                {editing
                  ? 'Cập nhật thông tin và phòng hiện tại.'
                  : 'Nhập thông tin sinh viên.'}
              </DialogDescription>
            </DialogHeader>
          </div>

          <div className="grid gap-4 px-5 py-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor={`${editing ? 'edit' : 'create'}-studentId`}>
                MSSV
              </Label>
              <Input
                id={`${editing ? 'edit' : 'create'}-studentId`}
                name="studentId"
                value={form.studentId}
                onChange={handleChange}
                placeholder="20231234"
                disabled={editing}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor={`${editing ? 'edit' : 'create'}-fullName`}>
                Họ tên
              </Label>
              <Input
                id={`${editing ? 'edit' : 'create'}-fullName`}
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                placeholder="Nguyễn Văn A"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor={`${editing ? 'edit' : 'create'}-email`}>Email</Label>
              <Input
                id={`${editing ? 'edit' : 'create'}-email`}
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="student@hust.edu.vn"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor={`${editing ? 'edit' : 'create'}-phone`}>Số điện thoại</Label>
              <Input
                id={`${editing ? 'edit' : 'create'}-phone`}
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="0912345678"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor={`${editing ? 'edit' : 'create'}-gender`}>Giới tính</Label>
              <select
                id={`${editing ? 'edit' : 'create'}-gender`}
                name="gender"
                value={form.gender}
                onChange={handleChange}
                className="h-8 w-full border border-slate-200 bg-white px-2.5 text-xs text-slate-700 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/30"
                required
              >
                <option value="Male">Nam</option>
                <option value="Female">Nữ</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor={`${editing ? 'edit' : 'create'}-currentRoom`}>
                Phòng
              </Label>
              <select
                id={`${editing ? 'edit' : 'create'}-currentRoom`}
                name="currentRoom"
                value={form.currentRoom}
                onChange={handleChange}
                className="h-8 w-full border border-slate-200 bg-white px-2.5 text-xs text-slate-700 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/30"
              >
                <option value="">Chưa phân phòng</option>
                {rooms.map((room) => (
                  <option key={room._id} value={room._id}>
                    {room.roomId || `${room.block}-${room.roomNumber}`}
                  </option>
                ))}
              </select>
            </div>

            {!editing && (
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="create-password">Mật khẩu</Label>
                <Input
                  id="create-password"
                  name="password"
                  type="password"
                  minLength={6}
                  value={form.password}
                  onChange={handleChange}
                  placeholder="Tối thiểu 6 ký tự"
                  required
                />
              </div>
            )}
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
              {saving ? 'Đang lưu...' : editing ? 'Lưu thay đổi' : 'Lưu sinh viên'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default StudentFormDialog
