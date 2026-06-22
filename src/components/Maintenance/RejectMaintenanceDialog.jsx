import { useState } from 'react'
import axios from 'axios'
import { toast } from 'sonner'
import { XCircle } from '@phosphor-icons/react'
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

function RejectMaintenanceDialog({ request, onChanged }) {
  const [open, setOpen] = useState(false)
  const [reason, setReason] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitting(true)

    try {
      const { data } = await axios.patch(
        `http://localhost:5001/api/maintenance/${request._id}/reject`,
        { rejectionReason: reason }
      )
      toast.success(data.message)
      setOpen(false)
      setReason('')
      await onChanged()
    } catch (error) {
      toast.error(
        error.response?.data?.message || 'Không thể từ chối yêu cầu'
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button type="button" variant="destructive" size="sm" className="gap-1">
            <XCircle className="size-4" />
            Từ chối
          </Button>
        }
      />

      <DialogContent className="max-w-md border-slate-200 bg-white p-0">
        <form onSubmit={handleSubmit}>
          <div className="border-b border-slate-200 px-5 py-4">
            <DialogHeader>
              <DialogTitle>Từ chối yêu cầu bảo trì</DialogTitle>
              <DialogDescription>
                Lý do từ chối sẽ được hiển thị cho sinh viên.
              </DialogDescription>
            </DialogHeader>
          </div>

          <div className="space-y-2 px-5 py-5">
            <Label htmlFor={`maintenance-reject-${request._id}`}>
              Lý do từ chối
            </Label>
            <Textarea
              id={`maintenance-reject-${request._id}`}
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              placeholder="Nhập lý do từ chối..."
              className="min-h-28"
              required
            />
          </div>

          <DialogFooter className="border-t border-slate-200 px-5 py-4">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Hủy
            </Button>
            <Button type="submit" variant="destructive" disabled={submitting}>
              {submitting ? 'Đang xử lý...' : 'Xác nhận từ chối'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default RejectMaintenanceDialog
