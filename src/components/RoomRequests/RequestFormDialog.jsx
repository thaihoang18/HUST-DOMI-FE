import { useState } from 'react'
import axios from 'axios'
import { toast } from 'sonner'
import { PlusCircle } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog'

const initialForm = {
  type: 'Dormitory Entry',
  requestedRoom: '',
  reason: ''
}

function RequestFormDialog({ authUser, rooms, onCreated }) {
  const [open, setOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [form, setForm] = useState(initialForm)

  const handleOpenChange = (nextOpen) => {
    if (nextOpen) {
      setForm({
        ...initialForm,
        type: authUser.currentRoom ? 'Room Change' : 'Dormitory Entry'
      })
    }
    setOpen(nextOpen)
  }

  const availableRooms = rooms.filter(
    (room) =>
      room.currentOccupants < room.capacity &&
      (room.genderAllocation === 'All' ||
        room.genderAllocation === authUser.gender) &&
      room._id !== authUser.currentRoom
  )

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitting(true)

    try {
      const { data } = await axios.post(
        'http://localhost:5001/api/room-requests',
        {
          studentId: authUser.studentId,
          ...form,
          requestedRoom:
            form.type === 'Dormitory Exit' ? null : form.requestedRoom
        }
      )
      toast.success(data.message)
      setOpen(false)
      await onCreated()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Không thể gửi yêu cầu')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        render={
          <Button
            type="button"
            className="gap-2 bg-emerald-600 hover:bg-emerald-700"
          >
            <PlusCircle className="size-4" />
            Tạo yêu cầu
          </Button>
        }
      />

      <DialogContent className="max-w-xl border-slate-200 bg-white p-0">
        <form onSubmit={handleSubmit}>
          <div className="border-b border-slate-200 px-5 py-4">
            <DialogHeader>
              <DialogTitle>Tạo yêu cầu phòng</DialogTitle>
              <DialogDescription>
                Chọn loại yêu cầu, phòng mong muốn và trình bày lý do.
              </DialogDescription>
            </DialogHeader>
          </div>

          <div className="space-y-4 px-5 py-5">
            <div className="space-y-2">
              <Label htmlFor="request-type">Loại yêu cầu</Label>
              <select
                id="request-type"
                value={form.type}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    type: event.target.value
                  }))
                }
                className="h-9 w-full border border-slate-200 bg-white px-3 text-xs outline-none focus:border-emerald-500"
              >
                {authUser.currentRoom ? (
                  <>
                    <option value="Room Change">Đổi phòng</option>
                    <option value="Dormitory Exit">Chuyển ra khỏi KTX</option>
                  </>
                ) : (
                  <option value="Dormitory Entry">Xin vào ký túc xá</option>
                )}
              </select>
            </div>

            {form.type !== 'Dormitory Exit' && (
              <div className="space-y-2">
                <Label htmlFor="requested-room">Phòng mong muốn</Label>
                <select
                  id="requested-room"
                  value={form.requestedRoom}
                  onChange={(event) =>
                    setForm((current) => ({
                      ...current,
                      requestedRoom: event.target.value
                    }))
                  }
                  className="h-9 w-full border border-slate-200 bg-white px-3 text-xs outline-none focus:border-emerald-500"
                  required
                >
                  <option value="">Chọn phòng</option>
                  {availableRooms.map((room) => (
                    <option key={room._id} value={room._id}>
                      {room.roomId} · {room.currentOccupants}/{room.capacity}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="request-reason">Lý do</Label>
              <Textarea
                id="request-reason"
                value={form.reason}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    reason: event.target.value
                  }))
                }
                placeholder="Nhập lý do gửi yêu cầu..."
                className="min-h-28"
                required
              />
            </div>
          </div>

          <DialogFooter className="border-t border-slate-200 px-5 py-4">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Hủy
            </Button>
            <Button
              type="submit"
              disabled={submitting}
              className="bg-emerald-600 hover:bg-emerald-700"
            >
              {submitting ? 'Đang gửi...' : 'Gửi yêu cầu'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default RequestFormDialog
