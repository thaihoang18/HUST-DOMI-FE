import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import axios from 'axios';
import {toast} from 'sonner';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog'
import { PlusCircle } from '@phosphor-icons/react'

const initialForm = {
  roomNumber: '',
  block: '',
  type: '',
  genderAllocation: '',
  pricePerMonth: '',
  facilities: '',
  note: ''
}

function CreateRoom({ fetchRooms }) {
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState(initialForm)

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({
      ...current,
      [name]: value
    }))
  }

const handleSubmit = async (event) => {
    event.preventDefault();
    
    try {
      const newRoomData = {
        ...form,
        facilities: form.facilities
          .split(',')
          .map(item => item.trim())
          .filter(Boolean)
      };

      await axios.post('http://localhost:5001/api/rooms', newRoomData);

      toast.success('Tạo phòng mới thành công!');

      setForm(initialForm);
      setOpen(false);

      if (fetchRooms) {
        fetchRooms();
      }

    } catch (error) {
      console.error('Lỗi khi tạo phòng:', error);
      toast.error(error.response?.data?.message || 'Có lỗi xảy ra khi tạo phòng');
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button
            type="button"
            className="w-full gap-2 bg-emerald-600 hover:bg-emerald-700 sm:w-auto"
          >
            <PlusCircle className="size-4" />
            Tạo phòng
          </Button>
        }
      />

      <DialogContent className="max-w-2xl border-slate-200 bg-white p-0">
        <form onSubmit={handleSubmit}>
          <div className="border-b border-slate-200 px-5 py-4">
            <DialogHeader>
              <DialogTitle>Tạo phòng mới</DialogTitle>
              <DialogDescription>
                Nhập các thông tin cần thiết của phòng.
              </DialogDescription>
            </DialogHeader>
          </div>

          <div className="grid gap-4 px-5 py-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="roomNumber">Số phòng</Label>
              <Input
                id="roomNumber"
                name="roomNumber"
                value={form.roomNumber}
                onChange={handleChange}
                placeholder="A101"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="block">Tòa</Label>
              <Input
                id="block"
                name="block"
                value={form.block}
                onChange={handleChange}
                placeholder="Ví dụ: B9"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="type">Loại phòng</Label>
              <select
                id="type"
                name="type"
                value={form.type}
                onChange={handleChange}
                className="h-10 w-full px-3 text-sm outline-none"
                required
              >
                <option value="">Chọn loại phòng</option>
                <option value="4-beds">4 giường</option>
                <option value="6-beds">6 giường</option>
                <option value="8-beds">8 giường</option>
                <option value="10-beds">10 giường</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="genderAllocation">Giới tính</Label>
              <select
                id="genderAllocation"
                name="genderAllocation"
                value={form.genderAllocation}
                onChange={handleChange}
                className="h-10 w-full px-3 text-sm outline-none"
                required
              >
                <option value="">Chọn giới tính</option>
                <option value="Male">Nam</option>
                <option value="Female">Nữ</option>
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="pricePerMonth">Giá mỗi tháng</Label>
              <Input
                id="pricePerMonth"
                name="pricePerMonth"
                type="number"
                min="0"
                value={form.pricePerMonth}
                onChange={handleChange}
                placeholder="1200000"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="facilities">Tiện nghi</Label>
              <Input
                id="facilities"
                name="facilities"
                value={form.facilities}
                onChange={handleChange}
                placeholder="Quạt, bàn học, tủ quần áo"
              />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label htmlFor="note">Ghi chú</Label>
              <Textarea
                id="note"
                name="note"
                value={form.note}
                onChange={handleChange}
                placeholder="Mô tả ngắn về phòng..."
                className="min-h-24"
              />
            </div>
          </div>

          <DialogFooter className="border-t border-slate-200 px-5 py-4">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Hủy
            </Button>
            <Button type="submit">Lưu phòng</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default CreateRoom
