import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { MagnifyingGlass } from '@phosphor-icons/react'

// 1. Nhận props từ cha truyền xuống
function FilterAndSearch({ filter, setFilter }) {
  
  // 2. Hàm xử lý khi người dùng gõ phím vào ô input
  const handleChange = (e) => {
    const { id, value } = e.target;
    // Cập nhật đúng trường đang được gõ (dựa vào id của ô input)
    setFilter(prev => ({ ...prev, [id]: value }));
  };
  
  return (
    <Card className="border-slate-200/80 bg-white/90 shadow-[0_20px_60px_-40px_rgba(15,23,42,0.25)]">
      <CardContent className="p-4">
        <div className="flex flex-col gap-4">
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-[minmax(0,1.6fr)_repeat(3,minmax(0,1fr))]">
            <div className="space-y-1.5">
              <Label htmlFor="search" className="text-xs text-slate-600">
                Tìm kiếm
              </Label>
              <div className="relative">
                <MagnifyingGlass className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
                <Input
                  id="search"
                  className="pl-9"
                  placeholder="Mã phòng, số phòng hoặc tòa"
                  value={filter.search}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="status" className="text-xs text-slate-600">
                Trạng thái
              </Label>
              <select
                id="status"
                value={filter.status}
                onChange={handleChange}
                className="h-10 w-full px-3 text-sm outline-none"
              >
                <option value="">Tất cả</option>
                <option value="Available">Còn chỗ</option>
                <option value="Full">Đã đầy</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="type" className="text-xs text-slate-600">
                Loại phòng
              </Label>
              <select
                id="type"
                value={filter.type}
                onChange={handleChange}
                className="h-10 w-full px-3 text-sm outline-none"
              >
                <option value="">Tất cả</option>
                <option value="4-beds">4 giường</option>
                <option value="6-beds">6 giường</option>
                <option value="8-beds">8 giường</option>
                <option value="10-beds">10 giường</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="gender" className="text-xs text-slate-600">
                Giới tính
              </Label>
              <select
                id="gender"
                value={filter.gender}
                onChange={handleChange}
                className="h-10 w-full px-3 text-sm outline-none"
              >
                <option value="">Tất cả</option>
                <option value="Male">Nam</option>
                <option value="Female">Nữ</option>
              </select>
            </div>

          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default FilterAndSearch
