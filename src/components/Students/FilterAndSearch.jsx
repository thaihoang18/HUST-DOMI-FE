import { MagnifyingGlass, X } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

function FilterAndSearch({ filter, setFilter }) {
  const handleChange = (event) => {
    const { name, value } = event.target
    setFilter((current) => ({ ...current, [name]: value }))
  }

  const clearFilter = () => {
    setFilter({ search: '', gender: '', roomStatus: '' })
  }

  return (
    <Card className="border-slate-200/80 bg-white/90 shadow-[0_20px_60px_-40px_rgba(15,23,42,0.25)]">
      <CardContent className="p-4">
        <div className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
          Tìm kiếm và lọc
        </div>

        <div className="grid gap-3 md:grid-cols-[minmax(0,1.8fr)_minmax(0,0.8fr)_minmax(0,0.9fr)_auto]">
          <div className="space-y-1.5">
            <Label htmlFor="student-search" className="text-xs text-slate-600">
              Tìm kiếm
            </Label>
            <div className="relative">
              <MagnifyingGlass className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
              <Input
                id="student-search"
                name="search"
                value={filter.search}
                onChange={handleChange}
                placeholder="MSSV, họ tên, email hoặc số điện thoại"
                className="pl-9"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="student-gender" className="text-xs text-slate-600">
              Giới tính
            </Label>
            <select
              id="student-gender"
              name="gender"
              value={filter.gender}
              onChange={handleChange}
              className="h-8 w-full border border-slate-200 bg-white px-2.5 text-xs text-slate-700 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/30"
            >
              <option value="">Tất cả</option>
              <option value="Male">Nam</option>
              <option value="Female">Nữ</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="student-room" className="text-xs text-slate-600">
              Trạng thái phòng
            </Label>
            <select
              id="student-room"
              name="roomStatus"
              value={filter.roomStatus}
              onChange={handleChange}
              className="h-8 w-full border border-slate-200 bg-white px-2.5 text-xs text-slate-700 outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500/30"
            >
              <option value="">Tất cả</option>
              <option value="assigned">Đã có phòng</option>
              <option value="unassigned">Chưa có phòng</option>
            </select>
          </div>

          <div className="flex items-end">
            <Button
              type="button"
              variant="outline"
              onClick={clearFilter}
              className="w-full gap-2"
            >
              <X className="size-4" />
              Xóa lọc
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default FilterAndSearch
