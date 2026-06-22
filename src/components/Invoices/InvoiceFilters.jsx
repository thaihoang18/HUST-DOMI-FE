import { MagnifyingGlass, X } from '@phosphor-icons/react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

function InvoiceFilters({ filter, setFilter, blocks }) {
  return (
    <Card className="border-slate-200/80 bg-white/90 shadow-[0_20px_60px_-40px_rgba(15,23,42,0.25)]">
      <CardContent className="p-4">
        <div className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
          Tìm kiếm và lọc
        </div>

        <div className="grid gap-3 md:grid-cols-[minmax(0,1.7fr)_minmax(0,0.8fr)_auto]">
          <div className="space-y-1.5">
            <Label htmlFor="invoice-room-search">Tìm kiếm</Label>
            <div className="relative">
              <MagnifyingGlass className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
              <Input
                id="invoice-room-search"
                value={filter.search}
                onChange={(event) =>
                  setFilter((current) => ({
                    ...current,
                    search: event.target.value
                  }))
                }
                placeholder="Mã phòng, số phòng hoặc tòa"
                className="pl-9"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="invoice-block-filter">Tòa</Label>
            <select
              id="invoice-block-filter"
              value={filter.block}
              onChange={(event) =>
                setFilter((current) => ({
                  ...current,
                  block: event.target.value
                }))
              }
              className="h-8 w-full border border-slate-200 bg-white px-2.5 text-xs outline-none focus:border-emerald-500"
            >
              <option value="">Tất cả các tòa</option>
              {blocks.map((block) => (
                <option key={block} value={block}>
                  {block}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-end">
            <Button
              type="button"
              variant="outline"
              className="w-full gap-2"
              onClick={() => setFilter({ search: '', block: '' })}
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

export default InvoiceFilters
