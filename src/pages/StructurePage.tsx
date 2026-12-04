import { useMemo, useState } from 'react'
import { CheckCircle2, Network, Search, Shield } from 'lucide-react'
import { AuroraText } from '@/components/ui/aurora-text'
import { BlurFade } from '@/components/ui/blur-fade'
import { MagicCard } from '@/components/ui/magic-card'
import { ShineBorder } from '@/components/ui/shine-border'
import { adminGroups, schoolProfile, type AdminGroup } from '@/data/schoolData'
import { cn } from '@/lib/utils'

const GROUP_COLORS: Record<AdminGroup['id'], string> = {
  budget: '#1E88E5',
  personnel: '#6C5CE7',
  academic: '#00A6A6',
  general: '#2E9F54',
}

export function StructurePage() {
  const [selectedGroupId, setSelectedGroupId] = useState<AdminGroup['id'] | 'all'>('all')
  const [searchQuery, setSearchQuery] = useState('')

  const visibleGroups = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return adminGroups
      .filter((g) => selectedGroupId === 'all' || g.id === selectedGroupId)
      .map((g) => ({
        ...g,
        filteredDuties: q
          ? g.duties.filter((d) => d.toLowerCase().includes(q))
          : g.duties,
      }))
      .filter((g) => g.filteredDuties.length > 0 || !q)
  }, [selectedGroupId, searchQuery])

  return (
    <div className="space-y-6">
      {/* Top Executive Org Hierarchy */}
      <BlurFade delay={0.03}>
        <div className="glass-surface rounded-3xl p-5 sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#6C5CE7]/15 px-3 py-1 text-xs font-bold text-[#6C5CE7] dark:text-indigo-300">
                <Network className="size-3.5" aria-hidden="true" />
                <span>โครงสร้างการบริหารสถานศึกษา</span>
              </span>
              <h1 className="mt-2 text-2xl font-extrabold text-bpp-navy sm:text-3xl dark:text-white">
                โครงสร้างการบริหารงาน{' '}
                <AuroraText
                  colors={['#6C5CE7', '#1E88E5', '#22C7F4', '#2E9F54']}
                  className="py-0.5 leading-snug"
                >
                  4 กลุ่มงาน
                </AuroraText>
              </h1>
              <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                แบ่งขอบข่ายภารกิจสอดคล้องกับสถานศึกษาขั้นพื้นฐาน รวม 59 งาน
              </p>
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ค้นหางานในกลุ่มบริหาร..."
                aria-label="ค้นหารายการงานในโครงสร้างการบริหาร"
                className="w-full rounded-full border border-border bg-card py-2 pr-4 pl-10 text-sm text-foreground outline-none focus:border-bpp-electric focus:ring-2 focus:ring-bpp-electric/25"
              />
            </div>
          </div>

          {/* Visual Hierarchy Bar */}
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="relative flex items-center gap-3 overflow-hidden rounded-2xl border border-bpp-gold/40 bg-gradient-to-r from-bpp-royal/10 to-bpp-gold/10 p-4">
              <ShineBorder
                borderWidth={1.5}
                duration={12}
                shineColor={['#FFB300', '#1E88E5', '#6C5CE7']}
              />
              <img
                src={schoolProfile.logoUrl}
                alt="ตราโรงเรียน"
                className="size-11 shrink-0 rounded-full bg-white p-0.5 object-contain"
              />
              <div>
                <p className="text-[11px] font-bold text-amber-700 dark:text-bpp-gold">
                  {schoolProfile.director.position}
                </p>
                <p className="text-base font-extrabold text-bpp-navy dark:text-white">
                  {schoolProfile.director.name}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-border bg-secondary/45 p-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-bpp-royal text-white">
                <Shield className="size-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-[11px] font-bold text-bpp-electric dark:text-bpp-cyan">
                  ที่ปรึกษาและกำกับนโยบาย
                </p>
                <p className="text-base font-extrabold text-bpp-navy dark:text-white">
                  คณะกรรมการสถานศึกษาขั้นพื้นฐาน
                </p>
              </div>
            </div>
          </div>

          {/* Group Selector Tabs */}
          <div
            role="tablist"
            aria-label="เลือกกลุ่มบริหาร"
            className="mt-5 flex flex-wrap gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedGroupId === 'all'}
              onClick={() => setSelectedGroupId('all')}
              className={cn(
                'rounded-full border px-4 py-1.5 text-xs font-bold transition-all',
                selectedGroupId === 'all'
                  ? 'border-bpp-royal bg-bpp-royal text-white shadow-sm'
                  : 'border-border bg-card text-bpp-navy hover:bg-secondary dark:text-slate-100'
              )}
            >
              แสดงทั้งหมด 4 กลุ่ม (59 งาน)
            </button>
            {adminGroups.map((group) => {
              const isSelected = selectedGroupId === group.id
              const color = GROUP_COLORS[group.id]
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedGroupId(group.id)}
                  className={cn(
                    'rounded-full border px-4 py-1.5 text-xs font-bold transition-all',
                    isSelected
                      ? 'border-transparent text-white shadow-sm'
                      : 'border-border bg-card text-bpp-navy hover:bg-secondary dark:text-slate-100'
                  )}
                  style={
                    isSelected
                      ? { background: `linear-gradient(135deg, ${color}, #0D47A1)` }
                      : undefined
                  }
                >
                  {group.name} ({group.dutyCount})
                </button>
              )
            })}
          </div>
        </div>
      </BlurFade>

      {/* Admin Group Cards */}
      <div
        className={cn(
          'grid gap-4',
          selectedGroupId === 'all' ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'
        )}
      >
        {visibleGroups.map((group, idx) => {
          const color = GROUP_COLORS[group.id]
          return (
            <BlurFade key={group.id} delay={0.04 * idx}>
              <MagicCard
                gradientFrom={color}
                gradientTo="#0D47A1"
                gradientColor="rgba(30, 136, 229, 0.08)"
                className="h-full rounded-3xl border border-border bg-card shadow-xs"
              >
                <div className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-start justify-between gap-2 border-b border-border/80 pb-4">
                    <div>
                      <span
                        className="inline-flex rounded-full px-3 py-0.5 text-[11px] font-bold text-white"
                        style={{ backgroundColor: color }}
                      >
                        {group.englishLabel}
                      </span>
                      <h2 className="mt-2 text-lg font-extrabold text-bpp-navy dark:text-white">
                        {group.name}
                      </h2>
                      <p className="mt-0.5 text-xs font-semibold text-muted-foreground">
                        หัวหน้ากลุ่มบริหาร: {group.head}
                      </p>
                    </div>
                    <span className="rounded-full bg-secondary px-3 py-1 text-xs font-extrabold text-bpp-royal dark:text-bpp-cyan">
                      {group.filteredDuties.length} งาน
                    </span>
                  </div>

                  <ul className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {group.filteredDuties.map((duty, dutyIdx) => (
                      <li
                        key={duty}
                        className="flex items-start gap-2 rounded-xl border border-border/70 bg-secondary/35 px-3 py-2 text-xs text-foreground"
                      >
                        <CheckCircle2
                          className="mt-0.5 size-3.5 shrink-0"
                          style={{ color }}
                          aria-hidden="true"
                        />
                        <span>
                          {dutyIdx + 1}. {duty}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </MagicCard>
            </BlurFade>
          )
        })}
      </div>
    </div>
  )
}

export default StructurePage
