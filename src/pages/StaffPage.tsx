import { useMemo, useState } from 'react'
import { GraduationCap, Search, UserCheck, Users } from 'lucide-react'
import { AuroraText } from '@/components/ui/aurora-text'
import { BlurFade } from '@/components/ui/blur-fade'
import { MagicCard } from '@/components/ui/magic-card'
import { ShineBorder } from '@/components/ui/shine-border'
import { learningAreas, schoolProfile, schoolStats } from '@/data/schoolData'

const SUBJECT_ACCENTS = [
  '#1E88E5',
  '#2E9F54',
  '#6C5CE7',
  '#00A6A6',
  '#F2994A',
  '#D85DA1',
  '#0D47A1',
  '#2BB3B8',
  '#FF9500',
  '#36A852',
]

export function StaffPage() {
  const [query, setQuery] = useState('')

  const filteredAreas = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return learningAreas
    return learningAreas.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.head.toLowerCase().includes(q) ||
        (item.deputy ?? '').toLowerCase().includes(q)
    )
  }, [query])

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <BlurFade delay={0.03}>
        <div className="glass-surface relative overflow-hidden rounded-3xl p-5 sm:p-6">
          <ShineBorder
            borderWidth={1.5}
            duration={12}
            shineColor={['#36A852', '#1E88E5', '#22C7F4']}
          />
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-bpp-emerald/15 px-3 py-1 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                <Users className="size-3.5" aria-hidden="true" />
                <span>บุคลากรและกลุ่มสาระการเรียนรู้</span>
              </span>
              <h1 className="mt-2 text-2xl font-extrabold text-bpp-navy sm:text-3xl dark:text-white">
                คณะครูและผู้รับผิดชอบ{' '}
                <AuroraText
                  colors={['#1E88E5', '#22C7F4', '#36A852', '#0EA5E9']}
                  className="py-0.5 leading-snug"
                >
                  10 กลุ่มสาระการเรียนรู้
                </AuroraText>
              </h1>
              <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                ผู้บริหาร {schoolStats.active.executives} คน · ครูและบุคลากร{' '}
                {schoolStats.active.teachersAndStaff} คน · ผู้บริหารสถานศึกษา:{' '}
                {schoolProfile.director.name}
              </p>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <div className="relative w-full sm:w-72">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="ค้นหากลุ่มสาระ หรือชื่อคุณครู..."
                  aria-label="ค้นหากลุ่มสาระการเรียนรู้หรือชื่อครู"
                  className="w-full rounded-full border border-border bg-card py-2 pr-4 pl-10 text-sm text-foreground outline-none focus:border-bpp-electric focus:ring-2 focus:ring-bpp-electric/25"
                />
              </div>
            </div>
          </div>
        </div>
      </BlurFade>

      {/* Subject Grid */}
      {filteredAreas.length === 0 ? (
        <div className="glass-surface rounded-2xl p-8 text-center text-sm text-muted-foreground">
          ไม่พบข้อมูลกลุ่มสาระหรือบุคลากรที่ตรงกับคำค้นหา “{query}”
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredAreas.map((area, idx) => {
            const color = SUBJECT_ACCENTS[(area.order - 1) % SUBJECT_ACCENTS.length]
            return (
              <BlurFade key={area.id} delay={0.03 * idx}>
                <MagicCard
                  gradientFrom={color}
                  gradientTo="#0D47A1"
                  gradientColor="rgba(30, 136, 229, 0.08)"
                  className="h-full rounded-2xl border border-border bg-card shadow-xs"
                >
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span
                          className="flex size-10 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold text-white shadow-sm"
                          style={{
                            background: `linear-gradient(135deg, ${color}, #0D47A1)`,
                          }}
                        >
                          {area.order}
                        </span>
                        <div>
                          <h2 className="text-base font-extrabold text-bpp-navy dark:text-white">
                            {area.name}
                          </h2>
                          <p className="text-[11px] font-medium text-muted-foreground">
                            กลุ่มสาระการเรียนรู้ลำดับที่ {area.order}
                          </p>
                        </div>
                      </div>
                      <GraduationCap
                        className="size-5 shrink-0 opacity-70"
                        style={{ color }}
                        aria-hidden="true"
                      />
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      <div className="rounded-xl border border-border/80 bg-secondary/45 p-3">
                        <p className="flex items-center gap-1 text-[11px] font-bold text-bpp-royal dark:text-bpp-cyan">
                          <UserCheck className="size-3.5" aria-hidden="true" />
                          <span>
                            {area.id === 'early-childhood'
                              ? 'หัวหน้าชั้นปฐมวัย'
                              : 'หัวหน้ากลุ่มสาระ'}
                          </span>
                        </p>
                        <p className="mt-1 text-sm font-bold text-foreground">
                          {area.head}
                        </p>
                      </div>

                      <div className="rounded-xl border border-border/80 bg-secondary/45 p-3">
                        <p className="text-[11px] font-bold text-muted-foreground">
                          รองหัวหน้ากลุ่มสาระ
                        </p>
                        <p className="mt-1 text-sm font-semibold text-foreground">
                          {area.deputy ?? 'ไม่มีรองหัวหน้า'}
                        </p>
                      </div>
                    </div>
                  </div>
                </MagicCard>
              </BlurFade>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default StaffPage
