import { useEffect, useState } from 'react'
import {
  Calendar,
  ChevronDown,
  ExternalLink,
  FileCheck2,
  FolderOpen,
  Megaphone,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react'

import { BlurFade } from '@/components/ui/blur-fade'
import { MagicCard } from '@/components/ui/magic-card'
import { Marquee } from '@/components/ui/marquee'
import { ShimmerButton } from '@/components/ui/shimmer-button'
import {
  announcements,
  itaOnline2025,
  schoolProfile,
  type AnnouncementItem,
} from '@/data/schoolData'
import { cn } from '@/lib/utils'

type CategoryFilter = 'ทั้งหมด' | AnnouncementItem['category']

const CATEGORIES: CategoryFilter[] = [
  'ทั้งหมด',
  'ประชาสัมพันธ์',
  'วิชาการ',
  'กิจกรรม',
  'ความโปร่งใส',
]

const CATEGORY_STYLES: Record<AnnouncementItem['category'], string> = {
  ประชาสัมพันธ์:
    'bg-bpp-electric/12 text-bpp-royal dark:text-bpp-cyan border-bpp-electric/25',
  วิชาการ:
    'bg-bpp-royal/12 text-bpp-royal dark:text-bpp-cyan border-bpp-royal/25',
  กิจกรรม:
    'bg-bpp-gold/18 text-amber-800 dark:text-bpp-gold border-bpp-gold/35',
  ความโปร่งใส:
    'bg-bpp-emerald/15 text-emerald-800 dark:text-bpp-emerald border-bpp-emerald/30',
}

function isExternalUrl(url?: string): boolean {
  return Boolean(url && /^https?:\/\//.test(url))
}

export function NewsItaSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryFilter>('ทั้งหมด')
  const [activeAnnouncement, setActiveAnnouncement] =
    useState<AnnouncementItem | null>(null)
  const [selectedItaId, setSelectedItaId] = useState<string>(
    itaOnline2025.categories[0]?.id ?? ''
  )
  const [showAllIta, setShowAllIta] = useState(false)

  const filteredAnnouncements =
    selectedCategory === 'ทั้งหมด'
      ? announcements
      : announcements.filter((item) => item.category === selectedCategory)

  useEffect(() => {
    if (!activeAnnouncement) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveAnnouncement(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeAnnouncement])

  const visibleItaCategories = showAllIta
    ? itaOnline2025.categories
    : itaOnline2025.categories.filter((cat) => cat.id === selectedItaId)

  return (
    <section
      id="news-ita"
      className="relative overflow-hidden py-20 md:py-28"
      aria-labelledby="news-ita-heading"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Part A: ข่าวสารและกิจกรรมโรงเรียน */}
        <div id="announcements" className="scroll-mt-24">
          <BlurFade inView>
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-bpp-electric/25 bg-bpp-electric/10 px-3.5 py-1 text-xs font-semibold text-bpp-royal dark:text-bpp-cyan">
                  <Megaphone className="size-3.5" aria-hidden="true" />
                  <span>ข่าวสารและกิจกรรมโรงเรียน</span>
                </div>
                <h2
                  id="news-ita-heading"
                  className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl"
                >
                  ประชาสัมพันธ์ &amp; ความเคลื่อนไหวล่าสุด
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  ติดตามประกาศสำคัญ กิจกรรมพัฒนาผู้เรียน และข้อมูลเผยแพร่สาธารณะของโรงเรียนบ้านป่าไผ่
                  รายการที่มีป้ายตัวอย่างสามารถแก้ไขข้อความและลิงก์จริงได้โดยตรงใน{' '}
                  <code className="rounded bg-secondary px-1.5 py-0.5 text-xs font-medium text-secondary-foreground">
                    src/data/schoolData.ts
                  </code>
                </p>
              </div>

              <a
                href={schoolProfile.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-bpp-electric/25 bg-card px-4 py-2.5 text-sm font-semibold text-bpp-royal shadow-sm transition-all hover:-translate-y-0.5 hover:border-bpp-electric hover:shadow-md dark:text-bpp-cyan md:self-auto"
              >
                <svg
                  className="size-4 shrink-0"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
                <span>เพจ Facebook โรงเรียนบ้านป่าไผ่</span>
                <ExternalLink className="size-3.5 opacity-75" aria-hidden="true" />
              </a>
            </div>
          </BlurFade>

          {/* Marquee highlight strip */}
          <div className="mt-8 rounded-2xl border border-border bg-card/60 p-2 backdrop-blur-md">
            <Marquee pauseOnHover className="[--duration:34s] [--gap:1rem]">
              {announcements.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveAnnouncement(item)}
                  className="flex items-center gap-3 rounded-xl border border-border/80 bg-background/85 px-4 py-2.5 text-left transition-colors hover:border-bpp-electric/50 hover:bg-secondary/60"
                >
                  <span
                    className={cn(
                      'shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold',
                      CATEGORY_STYLES[item.category]
                    )}
                  >
                    {item.category}
                  </span>
                  <span className="max-w-xs truncate text-sm font-medium text-foreground">
                    {item.title}
                  </span>
                  <span className="shrink-0 text-xs text-muted-foreground">
                    {item.dateDisplay}
                  </span>
                </button>
              ))}
            </Marquee>
          </div>

          {/* Category filter pills */}
          <div
            className="mt-8 flex flex-wrap items-center gap-2"
            role="group"
            aria-label="กรองข่าวสารตามหมวดหมู่"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  aria-pressed={active}
                  className={cn(
                    'rounded-full px-4 py-1.5 text-sm font-medium transition-all',
                    active
                      ? 'bg-bpp-royal text-white shadow-sm'
                      : 'border border-border bg-card/80 text-muted-foreground hover:border-bpp-electric/40 hover:text-foreground'
                  )}
                >
                  {category}
                </button>
              )
            })}
          </div>

          {/* Interactive Announcement Cards */}
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredAnnouncements.map((item, idx) => (
              <BlurFade key={item.id} delay={0.05 * idx} inView>
                <MagicCard
                  gradientFrom="#1E88E5"
                  gradientTo="#FFB300"
                  gradientColor="rgba(30, 136, 229, 0.12)"
                  className="h-full rounded-2xl"
                >
                  <article className="flex h-full flex-col justify-between p-5">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={cn(
                            'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold',
                            CATEGORY_STYLES[item.category]
                          )}
                        >
                          {item.category}
                        </span>
                        {item.isPlaceholder && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2 py-0.5 text-[11px] font-medium text-amber-800 dark:text-amber-300">
                            <Sparkles className="size-3" aria-hidden="true" />
                            ตัวอย่าง (schoolData.ts)
                          </span>
                        )}
                      </div>

                      <h3 className="mt-3 line-clamp-2 text-base font-bold leading-snug text-foreground">
                        {item.title}
                      </h3>

                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                        {item.summary}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-border/70 pt-3.5">
                      <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Calendar className="size-3.5" aria-hidden="true" />
                        {item.dateDisplay}
                      </span>

                      <button
                        type="button"
                        onClick={() => setActiveAnnouncement(item)}
                        className="text-xs font-semibold text-bpp-royal transition-colors hover:text-bpp-electric dark:text-bpp-cyan"
                      >
                        อ่านรายละเอียด →
                      </button>
                    </div>
                  </article>
                </MagicCard>
              </BlurFade>
            ))}
          </div>
        </div>

        {/* Part B: ศูนย์เปิดเผยข้อมูลสาธารณะ ITA Online 2025 */}
        <div
          id="ita-online"
          className="mt-24 scroll-mt-24 rounded-3xl border border-bpp-electric/20 bg-card/70 p-6 shadow-lg backdrop-blur-xl sm:p-8 lg:p-10"
        >
          <BlurFade inView>
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-bpp-emerald/30 bg-bpp-emerald/12 px-3.5 py-1 text-xs font-semibold text-emerald-800 dark:text-bpp-emerald">
                  <ShieldCheck className="size-3.5" aria-hidden="true" />
                  <span>
                    ศูนย์เปิดเผยข้อมูลสาธารณะ • ปีงบประมาณ พ.ศ.{' '}
                    {itaOnline2025.fiscalYearTh}
                  </span>
                </div>
                <h3 className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  ITA Online 2025 (OIT {itaOnline2025.categories.length} หมวด ·{' '}
                  {itaOnline2025.totalPages} หน้าข้อมูล)
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  เข้าถึงข้อมูลสาธารณะด้านความโปร่งใส การบริหารงาน การจัดซื้อจัดจ้าง
                  และการป้องกันทุจริตของโรงเรียนบ้านป่าไผ่ ครบทั้ง 18 หน้าย่อยและหน้าหลักพอร์ทัล
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <ShimmerButton
                  type="button"
                  background="linear-gradient(135deg, #0D47A1, #1E88E5)"
                  shimmerColor="#FFB300"
                  onClick={() =>
                    window.open(
                      itaOnline2025.mainPageUrl,
                      '_blank',
                      'noopener,noreferrer'
                    )
                  }
                  aria-label="เปิดหน้าหลัก ITA Online 2025 ในแท็บใหม่"
                >
                  <span className="inline-flex items-center gap-2 text-sm font-semibold">
                    <FileCheck2 className="size-4" aria-hidden="true" />
                    <span>{itaOnline2025.mainPageTitle}</span>
                    <ExternalLink className="size-3.5" aria-hidden="true" />
                  </span>
                </ShimmerButton>
              </div>
            </div>
          </BlurFade>

          {/* Category tabs + Expand All toggle */}
          <div className="mt-8 flex flex-col gap-3 border-b border-border pb-5 sm:flex-row sm:items-center sm:justify-between">
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="หมวดหมู่ข้อมูล ITA Online 2025"
            >
              {itaOnline2025.categories.map((cat) => {
                const isSelected = !showAllIta && selectedItaId === cat.id
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      setShowAllIta(false)
                      setSelectedItaId(cat.id)
                    }}
                    className={cn(
                      'inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm',
                      isSelected
                        ? 'bg-bpp-royal text-white shadow-sm'
                        : 'border border-border bg-background/80 text-foreground/80 hover:border-bpp-electric/40 hover:bg-secondary/70'
                    )}
                  >
                    <span className="inline-flex size-5 items-center justify-center rounded-full bg-black/10 text-[11px] dark:bg-white/15">
                      {cat.order}
                    </span>
                    <span>{cat.title}</span>
                    <span className="rounded-full bg-black/10 px-1.5 py-0.5 text-[10px] dark:bg-white/15">
                      {cat.subpageCount}
                    </span>
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              onClick={() => setShowAllIta((prev) => !prev)}
              aria-pressed={showAllIta}
              className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-xl border border-bpp-electric/30 bg-bpp-electric/10 px-3.5 py-2 text-xs font-semibold text-bpp-royal transition-colors hover:bg-bpp-electric/20 dark:text-bpp-cyan sm:self-auto"
            >
              <ChevronDown
                className={cn(
                  'size-4 transition-transform',
                  showAllIta && 'rotate-180'
                )}
                aria-hidden="true"
              />
              <span>
                {showAllIta ? 'แสดงทีละหมวด' : 'แสดงทั้งหมด (18 หน้าย่อย)'}
              </span>
            </button>
          </div>

          {/* ITA Subpages Grid */}
          <div className="mt-6 space-y-6">
            {visibleItaCategories.map((category) => (
              <div key={category.id} role="tabpanel" aria-label={category.title}>
                <div className="mb-3 flex items-center gap-2">
                  <FolderOpen
                    className="size-4 text-bpp-electric"
                    aria-hidden="true"
                  />
                  <h4 className="text-base font-bold text-foreground">
                    หมวดที่ {category.order}: {category.title}
                  </h4>
                  <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
                    {category.subpages.length} รายการ
                  </span>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {category.subpages.map((sub) => (
                    <a
                      key={sub.id}
                      href={sub.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start justify-between gap-3 rounded-2xl border border-border bg-background/85 p-4 transition-all hover:-translate-y-0.5 hover:border-bpp-electric/50 hover:bg-secondary/40 hover:shadow-sm"
                    >
                      <div className="space-y-1">
                        <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-bpp-electric">
                          {sub.id.toUpperCase()}
                        </span>
                        <p className="text-sm font-semibold leading-snug text-foreground group-hover:text-bpp-royal dark:group-hover:text-bpp-cyan">
                          {sub.title}
                        </p>
                      </div>
                      <ExternalLink
                        className="mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-bpp-electric"
                        aria-hidden="true"
                      />
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Announcement Detail Modal */}
      {activeAnnouncement && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="announcement-modal-title"
          onClick={() => setActiveAnnouncement(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-3xl border border-bpp-electric/25 bg-card p-6 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveAnnouncement(null)}
              aria-label="ปิดหน้าต่างรายละเอียดข่าว"
              className="absolute top-4 right-4 rounded-full p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
            >
              <X className="size-4" aria-hidden="true" />
            </button>

            <div className="flex flex-wrap items-center gap-2 pr-8">
              <span
                className={cn(
                  'rounded-full border px-2.5 py-0.5 text-xs font-semibold',
                  CATEGORY_STYLES[activeAnnouncement.category]
                )}
              >
                {activeAnnouncement.category}
              </span>
              <span className="text-xs text-muted-foreground">
                {activeAnnouncement.dateDisplay}
              </span>
              {activeAnnouncement.isPlaceholder && (
                <span className="rounded-full bg-amber-500/15 px-2.5 py-0.5 text-xs font-medium text-amber-800 dark:text-amber-300">
                  ข้อมูลตัวอย่างใน schoolData.ts
                </span>
              )}
            </div>

            <h3
              id="announcement-modal-title"
              className="mt-4 text-xl font-bold leading-snug text-foreground"
            >
              {activeAnnouncement.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {activeAnnouncement.summary}
            </p>

            {activeAnnouncement.isPlaceholder && (
              <p className="mt-4 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs leading-relaxed text-amber-900 dark:text-amber-200">
                หมายเหตุ: เว็บไซต์เดิมดึงข่าวสารจากฐานข้อมูล Google Apps Script
                จึงแสดงรายการนี้เป็นแม่แบบตัวอย่าง สามารถอัปเดตข่าวจริงได้ที่{' '}
                <code>announcements</code> ใน <code>src/data/schoolData.ts</code>
              </p>
            )}

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setActiveAnnouncement(null)}
                className="rounded-xl border border-border px-4 py-2 text-sm font-medium text-foreground hover:bg-secondary"
              >
                ปิดหน้าต่าง
              </button>

              {activeAnnouncement.linkUrl &&
                (isExternalUrl(activeAnnouncement.linkUrl) ? (
                  <a
                    href={activeAnnouncement.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-bpp-royal px-4 py-2 text-sm font-semibold text-white hover:bg-bpp-electric"
                  >
                    <span>เปิดลิงก์ปลายทาง</span>
                    <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <a
                    href={activeAnnouncement.linkUrl}
                    onClick={() => setActiveAnnouncement(null)}
                    className="inline-flex items-center gap-2 rounded-xl bg-bpp-royal px-4 py-2 text-sm font-semibold text-white hover:bg-bpp-electric"
                  >
                    <span>ไปยังส่วนที่เกี่ยวข้อง</span>
                  </a>
                ))}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

export default NewsItaSection
