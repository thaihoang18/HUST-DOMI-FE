import { useMemo, useState } from 'react'
import axios from 'axios'
import { toast } from 'sonner'
import { PlusCircle } from '@phosphor-icons/react'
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

const ELECTRICITY_PRICE = 2200
const WATER_PRICE = 15000

const getInitialForm = () => {
  const now = new Date()
  return {
    invoiceType: 'Monthly Utilities',
    term: '',
    month: now.getMonth() + 1,
    year: now.getFullYear(),
    electricityUsageKwh: '',
    waterUsageM3: '',
    otherFees: '',
    otherFeesDescription: ''
  }
}

const formatMoney = (value) =>
  Number(value || 0).toLocaleString('vi-VN') + ' VND'

function CreateInvoiceDialog({ room, onCreated }) {
  const [open, setOpen] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [form, setForm] = useState(getInitialForm)
  const isRoomTerm = form.invoiceType === 'Room Term'

  const amounts = useMemo(() => {
    if (isRoomTerm) {
      return {
        electricityFee: 0,
        waterFee: 0,
        monthlyAmount: 0,
        total: room.pricePerMonth * 5
      }
    }

    const electricityFee =
      Number(form.electricityUsageKwh || 0) * ELECTRICITY_PRICE
    const waterFee = Number(form.waterUsageM3 || 0) * WATER_PRICE
    const otherFees = Number(form.otherFees || 0)

    return {
      electricityFee,
      waterFee,
      monthlyAmount: electricityFee + waterFee + otherFees,
      total: electricityFee + waterFee + otherFees
    }
  }, [form, isRoomTerm, room.pricePerMonth])

  const handleOpenChange = (nextOpen) => {
    if (nextOpen) setForm(getInitialForm())
    setOpen(nextOpen)
  }

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitting(true)

    const payload = isRoomTerm
      ? {
          room: room._id,
          invoiceType: 'Room Term',
          term: form.term
        }
      : {
          room: room._id,
          invoiceType: 'Monthly Utilities',
          month: Number(form.month),
          year: Number(form.year),
          electricityUsageKwh: Number(form.electricityUsageKwh || 0),
          waterUsageM3: Number(form.waterUsageM3 || 0),
          otherFees: Number(form.otherFees || 0),
          otherFeesDescription: form.otherFeesDescription
        }

    try {
      await axios.post('http://localhost:5001/api/invoices', payload)
      toast.success('Tạo hóa đơn thành công')
      setOpen(false)
      await onCreated()
    } catch (error) {
      toast.error(error.response?.data?.message || 'Không thể tạo hóa đơn')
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
            Thêm hóa đơn
          </Button>
        }
      />

      <DialogContent className="max-h-[92vh] w-[calc(100vw-2rem)] max-w-3xl overflow-y-auto border-slate-200 bg-white p-0">
        <form onSubmit={handleSubmit}>
          <div className="border-b border-slate-200 px-5 py-4">
            <DialogHeader>
              <DialogTitle>Tạo hóa đơn · {room.roomId}</DialogTitle>
              <DialogDescription>
                Chọn hóa đơn tiền phòng theo kỳ hoặc hóa đơn điện nước hàng tháng.
              </DialogDescription>
            </DialogHeader>
          </div>

          <div className="space-y-5 px-5 py-5">
            <div className="grid grid-cols-2 gap-3">
              {[
                ['Monthly Utilities', 'Hóa đơn điện nước', 'Điện, nước và chi phí phát sinh theo tháng'],
                ['Room Term', 'Hóa đơn tiền phòng theo kỳ', 'Tiền phòng cố định trong 5 tháng']
              ].map(([value, title, description]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => updateField('invoiceType', value)}
                  className={`border p-4 text-left transition ${
                    form.invoiceType === value
                      ? 'border-emerald-500 bg-emerald-50 text-emerald-900'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-200'
                  }`}
                >
                  <span className="block text-sm font-semibold">{title}</span>
                  <span className="mt-1 block text-xs text-slate-500">
                    {description}
                  </span>
                </button>
              ))}
            </div>

            {isRoomTerm ? (
              <>
                <div className="space-y-2">
                    <Label htmlFor="invoice-term">Tên kỳ</Label>
                  <Input
                    id="invoice-term"
                    value={form.term}
                    onChange={(event) => updateField('term', event.target.value)}
                    placeholder="Ví dụ: Kỳ 1 - Năm học 2026-2027"
                    required
                  />
                </div>

                <div className="space-y-3 border border-amber-200 bg-amber-50/70 p-5">
                  <h3 className="text-sm font-semibold text-amber-900">
                    Tiền phòng kỳ 5 tháng
                  </h3>
                  <div className="flex justify-between text-sm text-amber-800">
                    <span>{formatMoney(room.pricePerMonth)} × 5 tháng</span>
                    <span className="font-semibold">
                      {formatMoney(amounts.total)}
                    </span>
                  </div>
                  <p className="text-xs text-amber-700">
                    Hóa đơn loại này không bao gồm điện, nước hoặc chi phí phát sinh.
                  </p>
                </div>
              </>
            ) : (
              <>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="invoice-month">Tháng</Label>
                    <Input
                      id="invoice-month"
                      type="number"
                      min="1"
                      max="12"
                      value={form.month}
                      onChange={(event) =>
                        updateField('month', event.target.value)
                      }
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="invoice-year">Năm</Label>
                    <Input
                      id="invoice-year"
                      type="number"
                      min="2020"
                      value={form.year}
                      onChange={(event) =>
                        updateField('year', event.target.value)
                      }
                      required
                    />
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2 border border-slate-200 p-4">
                    <Label htmlFor="electricity-usage">Số điện (kWh)</Label>
                    <div className="flex items-center gap-2">
                      <Input
                        id="electricity-usage"
                        type="number"
                        min="0"
                        step="0.01"
                        value={form.electricityUsageKwh}
                        onChange={(event) =>
                          updateField('electricityUsageKwh', event.target.value)
                        }
                        placeholder="0"
                        required
                      />
                      <span className="shrink-0 text-xs text-slate-500">
                        × 2.200đ
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-emerald-700">
                      = {formatMoney(amounts.electricityFee)}
                    </p>
                  </div>

                  <div className="space-y-2 border border-slate-200 p-4">
                    <Label htmlFor="water-usage">Số nước (m³)</Label>
                    <div className="flex items-center gap-2">
                      <Input
                        id="water-usage"
                        type="number"
                        min="0"
                        step="0.01"
                        value={form.waterUsageM3}
                        onChange={(event) =>
                          updateField('waterUsageM3', event.target.value)
                        }
                        placeholder="0"
                        required
                      />
                      <span className="shrink-0 text-xs text-slate-500">
                        × 15.000đ
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-emerald-700">
                      = {formatMoney(amounts.waterFee)}
                    </p>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-[0.65fr_1.35fr]">
                  <div className="space-y-2">
                    <Label htmlFor="other-fees">Chi phí phát sinh</Label>
                    <Input
                      id="other-fees"
                      type="number"
                      min="0"
                      value={form.otherFees}
                      onChange={(event) =>
                        updateField('otherFees', event.target.value)
                      }
                      placeholder="0"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="other-fees-description">
                      Nội dung chi phí
                    </Label>
                    <Input
                      id="other-fees-description"
                      value={form.otherFeesDescription}
                      onChange={(event) =>
                        updateField('otherFeesDescription', event.target.value)
                      }
                      placeholder="Ví dụ: Phí thay khóa cửa"
                      required={Number(form.otherFees || 0) > 0}
                    />
                  </div>
                </div>

                <div className="flex justify-between border border-emerald-200 bg-emerald-50/70 p-4 text-base font-semibold text-emerald-900">
                  <span>Tổng tiền tháng</span>
                  <span>{formatMoney(amounts.total)}</span>
                </div>
              </>
            )}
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
              {submitting ? 'Đang tạo...' : 'Tạo hóa đơn'}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default CreateInvoiceDialog
