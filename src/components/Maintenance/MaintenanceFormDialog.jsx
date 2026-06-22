import { useState } from 'react'
import axios from 'axios'
import { toast } from 'sonner'
import { PlusCircle } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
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
  title: '',
  description: ''
}

function MaintenanceFormDialog({ authUser, onCreated }) {
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState(initialForm)
  const [submitting, setSubmitting] = useState(false)

  const handleOpenChange = (nextOpen) => {
    if (nextOpen) setForm(initialForm)
    setOpen(nextOpen)
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitting(true)

    try {
      const { data } = await axios.post(
        'http://localhost:5001/api/maintenance',
        {
          studentId: authUser.studentId,
          ...form
        }
      )
      toast.success(data.message)
      setOpen(false)
      await onCreated()
    } catch (error) {
      toast.error(
        error.response?.data?.message || 'Không thể gửi yêu cầu bảo trì'
      )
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
              <DialogTitle>Tạo yêu cầu bảo trì</DialogTitle>
              <DialogDescription>
                Yêu cầu sẽ được gửi cho phòng hiện tại của bạn.
              </DialogDescription>
            </DialogHeader>
          </div>

          <div className="space-y-4 px-5 py-5">
            <div className="space-y-2">
              <Label htmlFor="maintenance-title">Tiêu đề</Label>
              <Input
                id="maintenance-title"
                value={form.title}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    title: event.target.value
                  }))
                }
                placeholder="Ví dụ: Hỏng quạt trần"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="maintenance-description">Mô tả sự cố</Label>
              <Textarea
                id="maintenance-description"
                value={form.description}
                onChange={(event) =>
                  setForm((current) => ({
                    ...current,
                    description: event.target.value
                  }))
                }
                placeholder="Mô tả chi tiết sự cố..."
                className="min-h-32"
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

export default MaintenanceFormDialog
