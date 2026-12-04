import { useEffect, useState } from 'react'
import {
  BookOpen,
  Camera,
  ChevronLeft,
  ChevronRight,
  Compass,
  FileEdit,
  History,
  Mail,
  MapPin,
  Maximize2,
  Phone,
  Quote,
  Sparkles,
  UserCheck,
  X,
} from 'lucide-react'
import { AuroraText } from '@/components/ui/aurora-text'
import { BlurFade } from '@/components/ui/blur-fade'
import { MagicCard } from '@/components/ui/magic-card'
import { ShineBorder } from '@/components/ui/shine-border'
import {
  DirectorCard,
  ThaiCalendarWidget,
  ThaiClockWidget,
} from '@/components/SchoolWidgets'
import {
  campusGallery,
  schoolHistoryTimeline,
  schoolProfile,
  schoolStats,
} from '@/data/schoolData'
import { cn } from '@/lib/utils'

type AboutTabId =
  | 'vision'
  | 'history'
  | 'motto'
  | 'curriculum'
  | 'uniqueness'
  | 'identity'

interface AboutTabItem {
  id: AboutTabId
  label: string
  icon: typeof Compass
  isPlaceholder: boolean
  heading: string
  body: string
}

const ABOUT_TABS: AboutTabItem[] = [
  {
    id: 'vision',
    label: 'วิสัยทัศน์',
    icon: Compass,
    isPlaceholder: false,
    heading: 'วิสัยทัศน์โรงเรียนบ้านป่าไผ่',
    body: schoolProfile.vision,
  },
  {
    id: 'history',
    label: 'ประวัติสถานศึกษา',
    icon: History,
    isPlaceholder: false,
    heading: 'ประวัติโรงเรียนบ้านป่าไผ่ (พ.ศ. 2512 – ปัจจุบัน)',
    body: `ก่อตั้งเมื่อ ${schoolProfile.foundedYearTh} บนที่ดินกองการสัตว์ทหารบก เนื้อที่ ${schoolProfile.landArea} ปัจจุบันบริหารงานโดย ${schoolProfile.director.name} มีนักเรียน ${schoolStats.active.students} คน และครูและบุคลากร ${schoolStats.active.teachersAndStaff} คน`,
  },
  {
    id: 'motto',
    label: 'คำขวัญ',
    icon: Quote,
    isPlaceholder: false,
    heading: 'คำขวัญประจำโรงเรียนบ้านป่าไผ่',
    body: `“${schoolProfile.motto}”`,
  },
  {
    id: 'curriculum',
    label: 'หลักสูตร',
    icon: BookOpen,
    isPlaceholder: false,
    heading: 'หลักสูตรสถานศึกษาและการจัดการเรียนรู้',
    body: `จัดการเรียนการสอนระดับปฐมวัยถึงประถมศึกษาปีที่ 6 ครอบคลุม ${schoolStats.learningAreasCount} กลุ่มสาระการเรียนรู้ ภายใต้กลุ่มบริหารงานวิชาการและประกันคุณภาพ`,
  },
  {
    id: 'uniqueness',
    label: 'เอกลักษณ์',
    icon: Sparkles,
    isPlaceholder: true,
    heading: 'เอกลักษณ์สถานศึกษา (รออัปเดตข้อความล่าสุด)',
    body: 'ช่องแสดงเอกลักษณ์ประจำโรงเรียนบ้านป่าไผ่ จัดเตรียมไว้ใน src/data/schoolData.ts สำหรับใส่ข้อความทางการจากแผนพัฒนาคุณภาพการศึกษา',
  },
  {
    id: 'identity',
    label: 'อัตลักษณ์',
    icon: UserCheck,
    isPlaceholder: true,
    heading: 'อัตลักษณ์ผู้เรียน (รออัปเดตข้อความล่าสุด)',
    body: 'ช่องแสดงอัตลักษณ์ผู้เรียนของโรงเรียนบ้านป่าไผ่ จัดเตรียมไว้ใน src/data/schoolData.ts สำหรับใส่ข้อความทางการล่าสุด',
  },
]

export function AboutPage() {
  const [activeTabId, setActiveTabId] = useState<AboutTabId>('vision')
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const activeTab =
    ABOUT_TABS.find((t) => t.id === activeTabId) ?? ABOUT_TABS[0]
  const ActiveIcon = activeTab.icon

  useEffect(() => {
    if (lightboxIndex === null) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightboxIndex(null)
      else if (event.key === 'ArrowRight') {
        setLightboxIndex((p) =>
          p === null ? null : (p + 1) % campusGallery.length
        )
      } else if (event.key === 'ArrowLeft') {
        setLightboxIndex((p) =>
          p === null
            ? null
            : (p - 1 + campusGallery.length) % campusGallery.length
        )
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [lightboxIndex])

  const activePhoto =
    lightboxIndex !== null ? campusGallery[lightboxIndex] : null

  return (
    <div className="space-y-6">
      {/* Compact Sky-Glass Banner */}
      <BlurFade delay={0.02}>
        <div className="relative overflow-hidden rounded-3xl border border-white/60 shadow-lg dark:border-bpp-cyan/20">
          <img
            src="./images/campus-sign.jpg"
            alt="ป้ายหน้าโรงเรียนบ้านป่าไผ่"
            className="absolute inset-0 size-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-[#06275B]/90 via-[#0D47A1]/78 to-[#1E88E5]/65"
          />
          <div className="relative z-10 flex flex-col items-start justify-between gap-4 px-6 py-7 text-white sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <img
                src={schoolProfile.logoUrl}
                alt="ตราสัญลักษณ์โรงเรียนบ้านป่าไผ่"
                className="size-14 shrink-0 rounded-full bg-white p-0.5 object-contain shadow-md sm:size-16"
              />
              <div>
                <span className="inline-flex rounded-full bg-white/15 px-3 py-0.5 text-[11px] font-bold text-bpp-gold">
                  ก่อตั้ง {schoolProfile.foundedYearTh} · เนื้อที่{' '}
                  {schoolProfile.landArea}
                </span>
                <h1 className="mt-1.5 text-2xl font-extrabold sm:text-3xl">
                  <AuroraText
                    colors={['#90CAF9', '#FFFFFF', '#FFE019', '#22C7F4']}
                    className="py-0.5 leading-snug"
                  >
                    ข้อมูลสถานศึกษา
                  </AuroraText>
                </h1>
                <p className="text-xs text-sky-100 sm:text-sm">
                  {schoolProfile.nameTh} · {schoolProfile.affiliation}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 text-xs font-bold">
              <span className="rounded-full bg-white/15 px-3.5 py-1.5 backdrop-blur-md">
                นักเรียน {schoolStats.active.students} คน
              </span>
              <span className="rounded-full bg-white/15 px-3.5 py-1.5 backdrop-blur-md">
                ครูและบุคลากร {schoolStats.active.teachersAndStaff} คน
              </span>
              <span className="rounded-full bg-bpp-gold px-3.5 py-1.5 text-[#0E2D52]">
                ผู้บริหาร {schoolStats.active.executives} คน
              </span>
            </div>
          </div>
        </div>
      </BlurFade>

      {/* 2-Column Layout */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left Main Content (8 cols) */}
        <div className="space-y-5 lg:col-span-8">
          <BlurFade delay={0.05}>
            <MagicCard
              gradientFrom="#0D47A1"
              gradientTo="#1E88E5"
              gradientColor="rgba(30, 136, 229, 0.08)"
              className="relative overflow-hidden rounded-3xl border border-border bg-card shadow-sm"
            >
              <ShineBorder
                borderWidth={1.5}
                duration={12}
                shineColor={['#0D47A1', '#1E88E5', '#FFB300']}
              />
              <div className="p-5 sm:p-6">
                <div
                  role="tablist"
                  aria-label="หมวดข้อมูลสถานศึกษา"
                  className="flex flex-wrap gap-2"
                >
                  {ABOUT_TABS.map((tab) => {
                    const TabIcon = tab.icon
                    const isActive = tab.id === activeTabId
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        aria-controls={`about-panel-${tab.id}`}
                        onClick={() => setActiveTabId(tab.id)}
                        className={cn(
                          'inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-all',
                          isActive
                            ? 'border-bpp-royal bg-gradient-to-r from-bpp-royal to-bpp-electric text-white shadow-sm'
                            : 'border-border bg-secondary/70 text-bpp-navy hover:border-bpp-electric/45 dark:text-slate-100'
                        )}
                      >
                        <TabIcon className="size-3.5" aria-hidden="true" />
                        <span>{tab.label}</span>
                      </button>
                    )
                  })}
                </div>

                <div
                  role="tabpanel"
                  id={`about-panel-${activeTab.id}`}
                  className="mt-5 rounded-2xl border border-border/80 bg-secondary/40 p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className="flex size-9 items-center justify-center rounded-xl bg-bpp-royal text-white">
                        <ActiveIcon className="size-4" aria-hidden="true" />
                      </span>
                      <h2 className="text-base font-extrabold text-bpp-navy sm:text-lg dark:text-white">
                        {activeTab.heading}
                      </h2>
                    </div>

                    {activeTab.isPlaceholder ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-bpp-gold/20 px-2.5 py-1 text-[11px] font-bold text-amber-700 dark:text-bpp-gold">
                        <FileEdit className="size-3" aria-hidden="true" />
                        <span>รอข้อความเพิ่มเติม</span>
                      </span>
                    ) : (
                      <span className="rounded-full bg-bpp-emerald/15 px-2.5 py-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                        ข้อมูลทางการยืนยันแล้ว
                      </span>
                    )}
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-foreground sm:text-base">
                    {activeTab.body}
                  </p>

                  {activeTab.id === 'history' && (
                    <ol className="relative mt-5 space-y-3.5 border-s-2 border-bpp-electric/35 ps-5">
                      {schoolHistoryTimeline.map((milestone) => (
                        <li key={milestone.year} className="relative">
                          <span
                            aria-hidden="true"
                            className="absolute -start-[27px] top-2 size-3 rounded-full border-2 border-white bg-bpp-electric shadow-xs dark:border-[#08172E] dark:bg-bpp-cyan"
                          />
                          <div className="rounded-2xl border border-border/80 bg-card/90 p-3.5">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="rounded-full bg-bpp-royal/12 px-2.5 py-0.5 text-xs font-extrabold text-bpp-royal dark:bg-bpp-cyan/15 dark:text-bpp-cyan">
                                {milestone.year}
                              </span>
                              <h3 className="text-sm font-bold text-bpp-navy dark:text-white">
                                {milestone.title}
                              </h3>
                            </div>
                            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                              {milestone.detail}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  )}
                </div>
              </div>
            </MagicCard>
          </BlurFade>

          {/* 6-Photo Campus Gallery */}
          <BlurFade delay={0.12}>
            <div className="glass-surface rounded-3xl p-5 sm:p-6">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-bpp-royal to-bpp-electric text-white">
                    <Camera className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="text-base font-extrabold text-bpp-navy sm:text-lg dark:text-white">
                      รูปอาคารและสถานที่จริง
                    </h2>
                    <p className="text-xs text-muted-foreground">
                      คลิกที่ภาพเพื่อขยายดูขนาดเต็ม
                    </p>
                  </div>
                </div>
                <span className="rounded-full bg-secondary px-3 py-1 text-xs font-bold text-bpp-royal dark:text-bpp-cyan">
                  {campusGallery.length} ภาพ
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                {campusGallery.map((photo, index) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setLightboxIndex(index)}
                    aria-label={`เปิดดูภาพขนาดเต็ม: ${photo.title}`}
                    className="group overflow-hidden rounded-2xl border border-border bg-card text-left shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-ring"
                  >
                    <div className="relative aspect-[16/10] overflow-hidden bg-secondary">
                      <img
                        src={photo.imageUrl}
                        alt={photo.title}
                        loading="lazy"
                        className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute top-2.5 right-2.5 flex size-7 items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-sm">
                        <Maximize2 className="size-3.5" aria-hidden="true" />
                      </span>
                    </div>
                    <div className="p-3">
                      <h3 className="text-xs font-bold text-bpp-navy sm:text-sm dark:text-white">
                        {photo.title}
                      </h3>
                      <p className="mt-0.5 line-clamp-2 text-[11px] text-muted-foreground">
                        {photo.caption}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </BlurFade>
        </div>

        {/* Right Sidebar (4 cols) */}
        <aside className="space-y-4 lg:col-span-4">
          <ThaiClockWidget />
          <ThaiCalendarWidget />
          <DirectorCard />

          <div className="glass-surface rounded-2xl p-5 text-xs">
            <h3 className="text-sm font-extrabold text-bpp-navy dark:text-white">
              ที่ตั้งและการติดต่อ
            </h3>
            <div className="mt-3 space-y-2.5 text-muted-foreground">
              <p className="flex items-start gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-bpp-royal dark:text-bpp-cyan" />
                <span>{schoolProfile.address}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="size-4 shrink-0 text-bpp-royal dark:text-bpp-cyan" />
                <a
                  href={`tel:${schoolProfile.phone.replace(/-/g, '')}`}
                  className="font-bold text-bpp-royal hover:underline dark:text-bpp-cyan"
                >
                  {schoolProfile.phone}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="size-4 shrink-0 text-bpp-royal dark:text-bpp-cyan" />
                <a
                  href={`mailto:${schoolProfile.email}`}
                  className="font-bold text-bpp-royal hover:underline dark:text-bpp-cyan"
                >
                  {schoolProfile.email}
                </a>
              </p>
            </div>
          </div>
        </aside>
      </div>

      {/* Photo Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`ดูภาพขยาย: ${activePhoto.title}`}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl overflow-hidden rounded-3xl border border-white/15 bg-card shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-3">
              <div className="min-w-0">
                <h4 className="truncate text-sm font-bold text-bpp-navy sm:text-base dark:text-white">
                  {activePhoto.title}
                </h4>
                <p className="truncate text-xs text-muted-foreground">
                  ภาพที่ {lightboxIndex + 1} / {campusGallery.length} ·{' '}
                  {activePhoto.caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="ปิดหน้าต่างดูภาพขยาย"
                className="inline-flex size-8 shrink-0 items-center justify-center rounded-xl border border-border bg-secondary text-foreground hover:bg-bpp-royal hover:text-white"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>
            <div className="relative bg-black">
              <img
                src={activePhoto.imageUrl}
                alt={activePhoto.title}
                className="max-h-[72vh] w-full object-contain"
              />
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + campusGallery.length) %
                      campusGallery.length
                  )
                }
                aria-label="ภาพก่อนหน้า"
                className="absolute top-1/2 left-3 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white hover:bg-bpp-royal"
              >
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % campusGallery.length)
                }
                aria-label="ภาพถัดไป"
                className="absolute top-1/2 right-3 inline-flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white hover:bg-bpp-royal"
              >
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default AboutPage
