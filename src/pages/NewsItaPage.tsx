import { useEffect, useState } from 'react'
import {
  Calendar,
  ExternalLink,
  Eye,
  EyeOff,
  FolderOpen,
  Megaphone,
  PlaySquare,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react'
import { BlurFade } from '@/components/ui/blur-fade'
import { MagicCard } from '@/components/ui/magic-card'
import { Marquee } from '@/components/ui/marquee'
import { RainbowButton } from '@/components/ui/rainbow-button'
import { ShineBorder } from '@/components/ui/shine-border'
import { SparklesText } from '@/components/ui/sparkles-text'
import {
  announcements,
  itaOnline2025,
  publicRelationsUrl,
  schoolProfile,
  schoolYoutubeVideos,
  type AnnouncementItem,
} from '@/data/schoolData'
import type { PageId } from '@/lib/router'
import { cn } from '@/lib/utils'

type NewsTabMode = 'news' | 'youtube' | 'ita'
type NewsCategory = 'ทั้งหมด' | AnnouncementItem['category']

const CATEGORIES: NewsCategory[] = [
  'ทั้งหมด',
  'ประชาสัมพันธ์',
  'วิชาการ',
  'กิจกรรม',
  'ความโปร่งใส',
]

export interface NewsItaPageProps {
  onNavigate?: (page: PageId) => void
}

export function NewsItaPage({ onNavigate }: NewsItaPageProps) {
  const [mode, setMode] = useState<NewsTabMode>('news')
  const [showPrIframe, setShowPrIframe] = useState<boolean>(true)
  const [selectedCategory, setSelectedCategory] =
    useState<NewsCategory>('ทั้งหมด')
  const [selectedAnnouncement, setSelectedAnnouncement] =
    useState<AnnouncementItem | null>(null)
  const [selectedItaOrder, setSelectedItaOrder] = useState<number>(1)

  const filteredNews =
    selectedCategory === 'ทั้งหมด'
      ? announcements
      : announcements.filter((a) => a.category === selectedCategory)

  const activeItaCategory =
    itaOnline2025.categories.find((c) => c.order === selectedItaOrder) ??
    itaOnline2025.categories[0]

  useEffect(() => {
    if (!selectedAnnouncement) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedAnnouncement(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [selectedAnnouncement])

  return (
    <div className="space-y-6">
      {/* Header + 3-Tab Switcher */}
      <div className="glass-surface rounded-3xl p-5 sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F2994A]/15 px-3 py-1 text-xs font-bold text-amber-700 dark:text-bpp-gold">
              <Megaphone className="size-3.5" aria-hidden="true" />
              <span>ศูนย์สื่อสารองค์กร วิดีโอ และความโปร่งใส</span>
            </span>
            <h1 className="mt-2">
              <SparklesText
                sparklesCount={6}
                colors={{ first: '#FFB300', second: '#1E88E5' }}
                className="text-2xl font-extrabold text-bpp-navy sm:text-3xl dark:text-white"
              >
                ประชาสัมพันธ์ · YouTube · ITA Online 2025
              </SparklesText>
            </h1>
            <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
              ติดตามข่าวสารจากระบบประชาสัมพันธ์โรงเรียน วิดีโอ YouTube และข้อมูล OIT ครบ 6 หมวด 19 หน้า
            </p>
          </div>

          <div
            role="tablist"
            aria-label="เลือกหมวดประชาสัมพันธ์ YouTube หรือ ITA Online 2025"
            className="flex flex-wrap gap-1.5 rounded-2xl border border-border bg-secondary/70 p-1.5 sm:inline-flex sm:w-fit sm:rounded-full"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'news'}
              onClick={() => setMode('news')}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold transition-all',
                mode === 'news'
                  ? 'bg-gradient-to-r from-bpp-royal to-bpp-electric text-white shadow-sm'
                  : 'text-bpp-navy dark:text-slate-200'
              )}
            >
              <Megaphone className="size-3.5" aria-hidden="true" />
              <span>ระบบประชาสัมพันธ์และข่าวสาร</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={mode === 'youtube'}
              onClick={() => setMode('youtube')}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold transition-all',
                mode === 'youtube'
                  ? 'bg-gradient-to-r from-red-600 to-rose-500 text-white shadow-sm'
                  : 'text-bpp-navy dark:text-slate-200'
              )}
            >
              <PlaySquare className="size-3.5" aria-hidden="true" />
              <span>YouTube โรงเรียน (3 คลิป)</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={mode === 'ita'}
              onClick={() => setMode('ita')}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-bold transition-all',
                mode === 'ita'
                  ? 'bg-gradient-to-r from-amber-500 to-bpp-gold text-[#0E2D52] shadow-sm'
                  : 'text-bpp-navy dark:text-slate-200'
              )}
            >
              <ShieldCheck className="size-3.5" aria-hidden="true" />
              <span>ITA Online 2025 (6 หมวด 19 หน้า)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Tab 1: ระบบประชาสัมพันธ์และข่าวสาร */}
      {mode === 'news' && (
        <div className="space-y-5">
          {/* Live PR System Iframe */}
          <section className="glass-surface overflow-hidden rounded-2xl p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-extrabold text-bpp-navy sm:text-base dark:text-white">
                  ระบบประชาสัมพันธ์โรงเรียนแบบเรียลไทม์
                </h2>
                <p className="text-xs text-muted-foreground">
                  เชื่อมต่อโดยตรงกับฐานข้อมูลประชาสัมพันธ์ของโรงเรียนบ้านป่าไผ่
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowPrIframe((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-3 py-1.5 text-xs font-bold text-bpp-navy hover:bg-secondary dark:text-white"
                >
                  {showPrIframe ? (
                    <>
                      <EyeOff className="size-3.5" aria-hidden="true" />
                      <span>ซ่อนหน้าต่าง</span>
                    </>
                  ) : (
                    <>
                      <Eye className="size-3.5" aria-hidden="true" />
                      <span>แสดงหน้าต่าง</span>
                    </>
                  )}
                </button>
                <a
                  href={publicRelationsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-bpp-royal px-3.5 py-1.5 text-xs font-bold text-white hover:bg-bpp-electric"
                >
                  <span>เปิดเต็มหน้า</span>
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {showPrIframe && (
              <div className="mt-4 overflow-hidden rounded-xl border border-border bg-white shadow-inner">
                <iframe
                  src={publicRelationsUrl}
                  title="ระบบประชาสัมพันธ์โรงเรียนบ้านป่าไผ่"
                  loading="lazy"
                  className="h-[380px] w-full border-0"
                />
              </div>
            )}
          </section>

          {/* Marquee Highlight Strip */}
          <div className="glass-surface overflow-hidden rounded-2xl py-2.5">
            <Marquee pauseOnHover className="[--duration:28s] [--gap:1.5rem]">
              {announcements.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedAnnouncement(item)}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-card/90 px-4 py-1.5 text-xs font-bold text-bpp-navy shadow-xs transition-colors hover:border-bpp-electric dark:text-white"
                >
                  <Sparkles className="size-3.5 text-bpp-gold" aria-hidden="true" />
                  <span>{item.title}</span>
                  <span className="text-[11px] font-medium text-muted-foreground">
                    · {item.dateDisplay}
                  </span>
                </button>
              ))}
            </Marquee>
          </div>

          {/* Category Filter + Facebook Link */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    'rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors',
                    selectedCategory === cat
                      ? 'border-bpp-royal bg-bpp-royal text-white'
                      : 'border-border bg-card text-bpp-navy hover:bg-secondary dark:text-slate-200'
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>

            <a
              href={schoolProfile.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-fit items-center gap-2 rounded-full border border-[#1877F2]/30 bg-[#1877F2]/10 px-4 py-1.5 text-xs font-bold text-[#1877F2] transition-colors hover:bg-[#1877F2] hover:text-white dark:text-sky-300"
            >
              <span>เพจ Facebook โรงเรียนบ้านป่าไผ่</span>
              <ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* News Cards */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {filteredNews.map((item, idx) => (
              <BlurFade key={item.id} delay={0.04 * idx}>
                <MagicCard
                  gradientFrom="#F2994A"
                  gradientTo="#1E88E5"
                  gradientColor="rgba(30, 136, 229, 0.08)"
                  className="h-full rounded-2xl border border-border bg-card shadow-xs"
                >
                  <div className="flex h-full flex-col justify-between p-5">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full bg-bpp-royal/10 px-2.5 py-0.5 text-[11px] font-bold text-bpp-royal dark:bg-bpp-cyan/15 dark:text-bpp-cyan">
                          {item.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                          <Calendar className="size-3" aria-hidden="true" />
                          <span>{item.dateDisplay}</span>
                        </span>
                      </div>

                      <h2 className="mt-3 text-base font-extrabold text-bpp-navy dark:text-white">
                        {item.title}
                      </h2>
                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                        {item.summary}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-border/70 pt-3">
                      {item.isPlaceholder ? (
                        <span className="text-[11px] font-medium text-amber-700 dark:text-bpp-gold">
                          ตัวอย่างข่าว (แก้ไขได้ใน schoolData.ts)
                        </span>
                      ) : (
                        <span className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                          ลิงก์จริงพร้อมใช้งาน
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => setSelectedAnnouncement(item)}
                        className="rounded-full bg-secondary px-3 py-1 text-xs font-bold text-bpp-royal transition-colors hover:bg-bpp-royal hover:text-white dark:text-bpp-cyan"
                      >
                        อ่านรายละเอียด
                      </button>
                    </div>
                  </div>
                </MagicCard>
              </BlurFade>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: YouTube โรงเรียน (3 คลิป) */}
      {mode === 'youtube' && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {schoolYoutubeVideos.map((video, idx) => (
            <BlurFade key={video.id} delay={0.05 * idx}>
              <div className="glass-surface flex h-full flex-col overflow-hidden rounded-3xl shadow-sm">
                <div className="aspect-video w-full bg-black">
                  <iframe
                    src={video.embedUrl}
                    title={video.title}
                    loading="lazy"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="size-full border-0"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between gap-3 p-5">
                  <div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-red-500/12 px-2.5 py-0.5 text-[11px] font-bold text-red-600 dark:text-red-400">
                      <PlaySquare className="size-3" aria-hidden="true" />
                      <span>คลิปที่ {idx + 1}</span>
                    </span>
                    <h2 className="mt-2 text-base font-extrabold text-bpp-navy dark:text-white">
                      {video.title}
                    </h2>
                  </div>

                  <a
                    href={video.watchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-fit items-center gap-1.5 rounded-full bg-red-600 px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-red-700"
                  >
                    <span>เปิดรับชมบน YouTube</span>
                    <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </BlurFade>
          ))}
        </div>
      )}

      {/* Tab 3: ITA Online 2025 (6 หมวด 19 หน้า) */}
      {mode === 'ita' && (
        <div className="space-y-5">
          <div className="glass-surface relative flex flex-col items-start justify-between gap-4 overflow-hidden rounded-3xl bg-gradient-to-r from-bpp-royal/10 via-card to-bpp-gold/15 p-5 sm:flex-row sm:items-center sm:p-6">
            <ShineBorder
              borderWidth={2}
              duration={12}
              shineColor={['#FFB300', '#1E88E5', '#90CAF9']}
            />
            <div className="relative z-10">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-bpp-gold/25 px-3 py-0.5 text-xs font-bold text-amber-800 dark:text-bpp-gold">
                <ShieldCheck className="size-3.5" aria-hidden="true" />
                <span>ประจำปีงบประมาณ พ.ศ. {itaOnline2025.fiscalYearTh}</span>
              </span>
              <h2 className="mt-2 text-xl font-extrabold text-bpp-navy dark:text-white">
                {itaOnline2025.mainPageTitle}
              </h2>
              <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                แบบตรวจการเปิดเผยข้อมูลสาธารณะ OIT ครบทั้ง 6 หมวดใหญ่ {itaOnline2025.totalPages} หน้า (หน้าหลัก 1 + หมวดย่อย 18 หน้า)
              </p>
            </div>

            <RainbowButton asChild size="lg" className="relative z-10 shrink-0 rounded-full font-bold">
              <a
                href={itaOnline2025.mainPageUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>เปิดเว็บไซต์ ITA Online 2025</span>
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            </RainbowButton>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="space-y-2 lg:col-span-5">
              {itaOnline2025.categories.map((cat) => {
                const isSelected = cat.order === selectedItaOrder
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedItaOrder(cat.order)}
                    className={cn(
                      'flex w-full items-center justify-between gap-3 rounded-2xl border p-3.5 text-left transition-all',
                      isSelected
                        ? 'border-bpp-royal bg-gradient-to-r from-bpp-royal to-bpp-electric text-white shadow-md'
                        : 'border-border bg-card text-bpp-navy hover:border-bpp-electric/45 dark:text-slate-100'
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={cn(
                          'flex size-8 shrink-0 items-center justify-center rounded-xl text-xs font-extrabold',
                          isSelected
                            ? 'bg-white/20 text-white'
                            : 'bg-secondary text-bpp-royal dark:text-bpp-cyan'
                        )}
                      >
                        {cat.order}
                      </span>
                      <span className="text-xs font-bold sm:text-sm">
                        {cat.title}
                      </span>
                    </div>
                    <span
                      className={cn(
                        'shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold',
                        isSelected
                          ? 'bg-white/20 text-white'
                          : 'bg-secondary text-muted-foreground'
                      )}
                    >
                      {cat.subpageCount} หน้า
                    </span>
                  </button>
                )
              })}
            </div>

            <div className="glass-surface rounded-3xl p-5 lg:col-span-7">
              <div className="flex items-center gap-2.5 border-b border-border/80 pb-3">
                <FolderOpen
                  className="size-5 text-bpp-electric dark:text-bpp-cyan"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-[11px] font-bold text-muted-foreground">
                    หมวดที่ {activeItaCategory.order}
                  </p>
                  <h3 className="text-base font-extrabold text-bpp-navy dark:text-white">
                    {activeItaCategory.title}
                  </h3>
                </div>
              </div>

              <div className="mt-4 space-y-2.5">
                {activeItaCategory.subpages.map((sub, i) => (
                  <a
                    key={sub.id}
                    href={sub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-border bg-card/90 p-3.5 transition-all hover:-translate-y-0.5 hover:border-bpp-electric/50 hover:shadow-sm"
                  >
                    <div className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-lg bg-secondary text-xs font-bold text-bpp-royal dark:text-bpp-cyan">
                        {i + 1}
                      </span>
                      <span className="text-xs font-semibold text-foreground sm:text-sm">
                        {sub.title}
                      </span>
                    </div>
                    <ExternalLink
                      className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-bpp-electric"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Announcement Detail Modal */}
      {selectedAnnouncement && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedAnnouncement.title}
          onClick={() => setSelectedAnnouncement(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl border border-border bg-card p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="rounded-full bg-bpp-royal/12 px-2.5 py-0.5 text-xs font-bold text-bpp-royal dark:text-bpp-cyan">
                  {selectedAnnouncement.category} · {selectedAnnouncement.dateDisplay}
                </span>
                <h3 className="mt-2 text-lg font-extrabold text-bpp-navy dark:text-white">
                  {selectedAnnouncement.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAnnouncement(null)}
                aria-label="ปิดรายละเอียดข่าว"
                className="inline-flex size-8 shrink-0 items-center justify-center rounded-xl border border-border bg-secondary hover:bg-bpp-royal hover:text-white"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-foreground">
              {selectedAnnouncement.summary}
            </p>

            <div className="mt-6 flex flex-wrap justify-end gap-2">
              {selectedAnnouncement.linkUrl &&
                selectedAnnouncement.linkUrl.startsWith('#') &&
                onNavigate && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedAnnouncement(null)
                      onNavigate('services')
                    }}
                    className="rounded-full bg-bpp-royal px-4 py-2 text-xs font-bold text-white"
                  >
                    ไปยังหน้า BPP Service
                  </button>
                )}
              {selectedAnnouncement.linkUrl &&
                selectedAnnouncement.linkUrl.startsWith('http') && (
                  <a
                    href={selectedAnnouncement.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-bpp-royal px-4 py-2 text-xs font-bold text-white"
                  >
                    <span>เปิดลิงก์ที่เกี่ยวข้อง</span>
                    <ExternalLink className="size-3.5" aria-hidden="true" />
                  </a>
                )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default NewsItaPage
