import { useEffect, useMemo, useState } from 'react'
import {
  BookOpenCheck,
  ChevronDown,
  ChevronUp,
  FolderKanban,
  Layers,
  Search,
  UserCircle2,
  X,
} from 'lucide-react'
import { BlurFade } from '@/components/ui/blur-fade'
import { MagicCard } from '@/components/ui/magic-card'
import {
  adminGroups,
  learningAreas,
  type AdminGroup,
} from '@/data/schoolData'
import { cn } from '@/lib/utils'

type ViewMode = 'all' | 'admin' | 'learning'

export function StructureStaffSection() {
  const [viewMode, setViewMode] = useState<ViewMode>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [expandedGroups, setExpandedGroups] = useState<
    Record<AdminGroup['id'], boolean>
  >({
    budget: true,
    personnel: false,
    academic: false,
    general: false,
  })

  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash === '#learning-areas') {
        setViewMode((prev) => (prev === 'admin' ? 'all' : prev))
      }
    }
    syncFromHash()
    window.addEventListener('hashchange', syncFromHash)
    return () => window.removeEventListener('hashchange', syncFromHash)
  }, [])

  const normalizedQuery = searchQuery.trim().toLowerCase()

  const filteredAdminGroups = useMemo(() => {
    if (!normalizedQuery) return adminGroups
    return adminGroups
      .map((group) => {
        const groupMatches =
          group.name.toLowerCase().includes(normalizedQuery) ||
          group.englishLabel.toLowerCase().includes(normalizedQuery) ||
          group.head.toLowerCase().includes(normalizedQuery)

        const matchingDuties = group.duties.filter((duty) =>
          duty.toLowerCase().includes(normalizedQuery)
        )

        if (!groupMatches && matchingDuties.length === 0) return null
        return {
          ...group,
          duties: groupMatches ? group.duties : matchingDuties,
        }
      })
      .filter((item): item is AdminGroup => item !== null)
  }, [normalizedQuery])

  const filteredLearningAreas = useMemo(() => {
    if (!normalizedQuery) return learningAreas
    return learningAreas.filter(
      (area) =>
        area.name.toLowerCase().includes(normalizedQuery) ||
        area.head.toLowerCase().includes(normalizedQuery) ||
        (area.deputy && area.deputy.toLowerCase().includes(normalizedQuery))
    )
  }, [normalizedQuery])

  const toggleGroup = (id: AdminGroup['id']) => {
    setExpandedGroups((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const showAdmin = viewMode === 'all' || viewMode === 'admin'
  const showLearning = viewMode === 'all' || viewMode === 'learning'

  return (
    <section
      id="structure"
      className="relative border-t border-border/60 bg-secondary/25 py-16 sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <BlurFade delay={0.05} inView>
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-bpp-electric/25 bg-card px-3.5 py-1 text-xs font-semibold text-bpp-royal dark:text-bpp-cyan">
              ORGANIZATION &amp; ACADEMIC STRUCTURE
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-bpp-navy sm:text-4xl dark:text-white">
              โครงสร้างการบริหารและกลุ่มสาระการเรียนรู้
            </h2>
            <p className="mt-3 text-sm text-muted-foreground sm:text-base">
              ค้นหาผู้รับผิดชอบงาน ขอบข่ายภาระหน้าที่ทั้ง 4 กลุ่มงานบริหาร (59 งาน)
              และหัวหน้า-รองหัวหน้า 10 กลุ่มสาระการเรียนรู้
            </p>
          </div>
        </BlurFade>

        {/* Interactive View Switcher & Live Search */}
        <BlurFade delay={0.1} inView>
          <div className="glass-surface mt-9 flex flex-col gap-4 rounded-3xl p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="group"
              aria-label="เลือกมุมมองโครงสร้างและบุคลากร"
              className="flex flex-wrap gap-2"
            >
              <button
                type="button"
                onClick={() => setViewMode('all')}
                aria-pressed={viewMode === 'all'}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm',
                  viewMode === 'all'
                    ? 'bg-bpp-royal text-white shadow-sm'
                    : 'bg-background/70 text-bpp-navy hover:bg-secondary dark:text-slate-200'
                )}
              >
                <Layers className="size-4" aria-hidden="true" />
                <span>แสดงทั้งหมด</span>
              </button>

              <button
                type="button"
                onClick={() => setViewMode('admin')}
                aria-pressed={viewMode === 'admin'}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm',
                  viewMode === 'admin'
                    ? 'bg-bpp-royal text-white shadow-sm'
                    : 'bg-background/70 text-bpp-navy hover:bg-secondary dark:text-slate-200'
                )}
              >
                <FolderKanban className="size-4" aria-hidden="true" />
                <span>4 กลุ่มงานบริหาร</span>
              </button>

              <button
                type="button"
                onClick={() => setViewMode('learning')}
                aria-pressed={viewMode === 'learning'}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm',
                  viewMode === 'learning'
                    ? 'bg-bpp-royal text-white shadow-sm'
                    : 'bg-background/70 text-bpp-navy hover:bg-secondary dark:text-slate-200'
                )}
              >
                <BookOpenCheck className="size-4" aria-hidden="true" />
                <span>10 กลุ่มสาระการเรียนรู้</span>
              </button>
            </div>

            {/* Live Thai Search Input */}
            <div className="relative w-full lg:max-w-sm">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="ค้นหาชื่อครู กลุ่มงาน ภาระหน้าที่ หรือกลุ่มสาระการเรียนรู้"
                placeholder="ค้นหาชื่อครู กลุ่มงาน หรือหน้าที่..."
                className="w-full rounded-full border border-input bg-background/90 py-2.5 pr-9 pl-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-bpp-electric focus:ring-2 focus:ring-bpp-electric/25 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="ล้างคำค้นหา"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-1 text-muted-foreground hover:bg-secondary hover:text-foreground"
                >
                  <X className="size-3.5" />
                </button>
              )}
            </div>
          </div>
        </BlurFade>

        {/* View 1: 4 Admin Groups */}
        {showAdmin && (
          <div className="mt-10">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-xl font-bold text-bpp-navy sm:text-2xl dark:text-white">
                โครงสร้างการบริหาร 4 กลุ่มงาน
              </h3>
              <span className="text-xs font-medium text-muted-foreground sm:text-sm">
                แสดง {filteredAdminGroups.length} จาก {adminGroups.length} กลุ่มงาน
              </span>
            </div>

            {filteredAdminGroups.length === 0 ? (
              <div className="glass-surface rounded-2xl p-8 text-center text-sm text-muted-foreground">
                ไม่พบข้อมูลกลุ่มงานบริหารที่ตรงกับ “{searchQuery}”
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                {filteredAdminGroups.map((group, idx) => {
                  const isExpanded =
                    normalizedQuery.length > 0 || expandedGroups[group.id]

                  return (
                    <BlurFade key={group.id} delay={0.08 + idx * 0.05} inView>
                      <MagicCard
                        gradientFrom="#0D47A1"
                        gradientTo="#1E88E5"
                        gradientColor="rgba(30, 136, 229, 0.08)"
                        className="h-full rounded-3xl border border-border bg-card shadow-sm"
                      >
                        <div className="flex h-full flex-col p-6">
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                              <span className="text-[11px] font-semibold tracking-wider text-bpp-electric uppercase dark:text-bpp-cyan">
                                {group.englishLabel}
                              </span>
                              <h4 className="mt-1 text-lg font-bold text-bpp-navy sm:text-xl dark:text-white">
                                {group.name}
                              </h4>
                            </div>

                            <span className="shrink-0 rounded-full border border-bpp-gold/40 bg-bpp-gold/15 px-3 py-1 text-xs font-bold text-amber-700 dark:text-bpp-gold">
                              {group.dutyCount} งาน
                            </span>
                          </div>

                          <div className="mt-4 flex items-center gap-2.5 rounded-2xl border border-border/80 bg-secondary/45 px-4 py-2.5 text-sm">
                            <UserCircle2
                              className="size-4 shrink-0 text-bpp-royal dark:text-bpp-cyan"
                              aria-hidden="true"
                            />
                            <span className="text-muted-foreground">
                              หัวหน้ากลุ่มงาน:
                            </span>
                            <span className="font-semibold text-bpp-navy dark:text-white">
                              {group.head}
                            </span>
                          </div>

                          <div className="mt-4 flex items-center justify-between gap-2">
                            <span className="text-xs font-medium text-muted-foreground">
                              {normalizedQuery
                                ? `พบ ${group.duties.length} รายการงานที่เกี่ยวข้อง`
                                : `ขอบข่ายภาระงานทั้งหมด ${group.dutyCount} รายการ`}
                            </span>

                            {!normalizedQuery && (
                              <button
                                type="button"
                                onClick={() => toggleGroup(group.id)}
                                aria-expanded={isExpanded}
                                className="inline-flex items-center gap-1 rounded-full border border-border bg-background/80 px-3 py-1 text-xs font-semibold text-bpp-royal transition-colors hover:bg-secondary dark:text-bpp-cyan"
                              >
                                <span>
                                  {isExpanded ? 'ซ่อนรายการงาน' : 'ดูรายการงาน'}
                                </span>
                                {isExpanded ? (
                                  <ChevronUp className="size-3.5" />
                                ) : (
                                  <ChevronDown className="size-3.5" />
                                )}
                              </button>
                            )}
                          </div>

                          {isExpanded && (
                            <ol className="mt-4 grid grid-cols-1 gap-2 border-t border-border/80 pt-4 text-xs text-foreground sm:text-sm">
                              {group.duties.map((duty, dutyIdx) => (
                                <li
                                  key={duty}
                                  className="flex items-start gap-2.5 rounded-xl bg-secondary/35 px-3 py-2"
                                >
                                  <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-bpp-royal/15 text-[11px] font-bold text-bpp-royal dark:bg-bpp-cyan/15 dark:text-bpp-cyan">
                                    {dutyIdx + 1}
                                  </span>
                                  <span className="leading-relaxed">{duty}</span>
                                </li>
                              ))}
                            </ol>
                          )}
                        </div>
                      </MagicCard>
                    </BlurFade>
                  )
                })}
              </div>
            )}
          </div>
        )}

        {/* View 2: 10 Learning Areas */}
        {showLearning && (
          <div id="learning-areas" className="mt-14 scroll-mt-24">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-xl font-bold text-bpp-navy sm:text-2xl dark:text-white">
                  กลุ่มสาระการเรียนรู้และครูผู้รับผิดชอบ (10 กลุ่มสาระ)
                </h3>
                <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                  รายชื่อหัวหน้ากลุ่มสาระและรองหัวหน้ากลุ่มสาระการเรียนรู้โรงเรียนบ้านป่าไผ่
                </p>
              </div>
              <span className="text-xs font-medium text-muted-foreground sm:text-sm">
                แสดง {filteredLearningAreas.length} จาก {learningAreas.length}{' '}
                กลุ่มสาระ
              </span>
            </div>

            {filteredLearningAreas.length === 0 ? (
              <div className="glass-surface rounded-2xl p-8 text-center text-sm text-muted-foreground">
                ไม่พบข้อมูลกลุ่มสาระการเรียนรู้ที่ตรงกับ “{searchQuery}”
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                {filteredLearningAreas.map((area, idx) => (
                  <BlurFade key={area.id} delay={0.04 + idx * 0.03} inView>
                    <MagicCard
                      gradientFrom="#1E88E5"
                      gradientTo="#90CAF9"
                      gradientColor="rgba(30, 136, 229, 0.07)"
                      className="h-full rounded-2xl border border-border bg-card shadow-sm"
                    >
                      <div className="flex h-full flex-col justify-between p-4 sm:p-5">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex size-7 items-center justify-center rounded-lg bg-gradient-to-br from-bpp-royal to-bpp-electric text-xs font-bold text-white">
                              {area.order}
                            </span>
                            <span className="text-[11px] font-medium text-muted-foreground">
                              กลุ่มสาระฯ
                            </span>
                          </div>

                          <h4 className="mt-3 text-base font-bold text-bpp-navy dark:text-white">
                            {area.name}
                          </h4>
                        </div>

                        <dl className="mt-4 space-y-2 border-t border-border/80 pt-3 text-xs">
                          <div>
                            <dt className="text-muted-foreground">
                              หัวหน้ากลุ่มสาระ
                            </dt>
                            <dd className="mt-0.5 font-semibold text-foreground">
                              {area.head}
                            </dd>
                          </div>

                          <div>
                            <dt className="text-muted-foreground">
                              รองหัวหน้ากลุ่มสาระ
                            </dt>
                            <dd className="mt-0.5 font-medium text-foreground/90">
                              {area.deputy ?? '— (ไม่มีตำแหน่งรองฯ)'}
                            </dd>
                          </div>
                        </dl>
                      </div>
                    </MagicCard>
                  </BlurFade>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  )
}

export default StructureStaffSection
