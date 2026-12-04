import {
  ArrowRight,
  Award,
  Building2,
  ClipboardCheck,
  ExternalLink,
  GraduationCap,
  LayoutGrid,
  Network,
  Newspaper,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react'
import { AnimatedGridPattern } from '@/components/ui/animated-grid-pattern'
import { AnimatedShinyText } from '@/components/ui/animated-shiny-text'
import { BlurFade } from '@/components/ui/blur-fade'
import { BorderBeam } from '@/components/ui/border-beam'
import { MagicCard } from '@/components/ui/magic-card'
import { Marquee } from '@/components/ui/marquee'
import { NumberTicker } from '@/components/ui/number-ticker'
import { ShimmerButton } from '@/components/ui/shimmer-button'
import { SparklesText } from '@/components/ui/sparkles-text'
import {
  DirectorCard,
  ThaiCalendarWidget,
  ThaiClockWidget,
} from '@/components/SchoolWidgets'
import {
  campusGallery,
  itaOnline2025,
  schoolProfile,
  schoolStats,
} from '@/data/schoolData'
import type { PageId } from '@/lib/router'
import { cn } from '@/lib/utils'

export interface HomePageProps {
  onNavigate: (page: PageId) => void
}

const QUICK_LAUNCH_ITEMS: Array<{
  page: PageId
  label: string
  subtitle: string
  color: string
  icon: typeof Building2
}> = [
  {
    page: 'about',
    label: 'ข้อมูลสถานศึกษา',
    subtitle: 'วิสัยทัศน์ · ประวัติ · ภาพอาคาร',
    color: '#2D9CDB',
    icon: Building2,
  },
  {
    page: 'staff',
    label: 'ครูและบุคลากร',
    subtitle: '10 กลุ่มสาระการเรียนรู้',
    color: '#45B36B',
    icon: Users,
  },
  {
    page: 'structure',
    label: 'โครงสร้างบริหาร',
    subtitle: '4 กลุ่มงาน · 59 ภารกิจ',
    color: '#6C5CE7',
    icon: Network,
  },
  {
    page: 'news',
    label: 'ประชาสัมพันธ์ & ITA',
    subtitle: 'ข่าวโรงเรียน · OIT 19 หน้า',
    color: '#F2994A',
    icon: Newspaper,
  },
  {
    page: 'services',
    label: 'BPP Service',
    subtitle: '6 ระบบงานภายในโรงเรียน',
    color: '#D85DA1',
    icon: LayoutGrid,
  },
  {
    page: 'contact',
    label: 'ติดต่อสอบถาม',
    subtitle: 'แผนที่ · แชตตอบคำถาม',
    color: '#2BB3B8',
    icon: PhoneCall,
  },
]

export function HomePage({ onNavigate }: HomePageProps) {
  const stats = schoolStats.active

  const statCards = [
    {
      id: 'students',
      label: 'นักเรียน',
      value: stats.students,
      unit: 'คน',
      icon: GraduationCap,
      gradient: 'from-[#0D47A1] to-[#1E88E5]',
    },
    {
      id: 'teachers',
      label: 'ครูและบุคลากร',
      value: stats.teachersAndStaff,
      unit: 'คน',
      icon: Users,
      gradient: 'from-[#2E9F54] to-[#36A852]',
    },
    {
      id: 'executives',
      label: 'ผู้บริหารสถานศึกษา',
      value: stats.executives,
      unit: 'คน',
      icon: Award,
      gradient: 'from-[#6C5CE7] to-[#1E88E5]',
    },
  ]

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-white/60 shadow-xl shadow-bpp-royal/15 dark:border-bpp-cyan/20">
        <img
          src={schoolProfile.heroCampusImageUrl}
          alt="อาคารเรียนหลัก 2 ชั้น โรงเรียนบ้านป่าไผ่"
          className="absolute inset-0 size-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#06275B]/88 via-[#0D47A1]/74 to-[#1E88E5]/68"
        />

        {/* Subtle Drifting Clouds + Single Geometric Backdrop */}
        <div
          aria-hidden="true"
          className="cloud-drift pointer-events-none absolute top-6 left-10 h-14 w-36 rounded-full bg-white/15 blur-xl"
        />
        <div
          aria-hidden="true"
          className="cloud-drift pointer-events-none absolute right-14 bottom-10 h-16 w-44 rounded-full bg-bpp-cyan/20 blur-2xl"
        />
        <AnimatedGridPattern
          numSquares={22}
          maxOpacity={0.14}
          duration={4}
          repeatDelay={1}
          className="inset-0 fill-white/15 stroke-white/15 [mask-image:radial-gradient(520px_circle_at_center,white,transparent)]"
        />

        <div className="relative z-10 px-5 py-10 text-center text-white sm:px-10 sm:py-12">
          <BlurFade delay={0.04}>
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/30 bg-white/15 px-4 py-1.5 backdrop-blur-md">
              <span
                aria-hidden="true"
                className="size-2 shrink-0 rounded-full bg-bpp-gold shadow-[0_0_8px_#FFB300]"
              />
              <AnimatedShinyText className="max-w-full truncate text-xs font-semibold text-white sm:text-sm">
                {schoolProfile.affiliation} · {schoolProfile.schoolGroup}
              </AnimatedShinyText>
            </div>
          </BlurFade>

          <BlurFade delay={0.1}>
            <div className="mt-5 flex flex-col items-center">
              <div className="mb-3 rounded-full bg-gradient-to-br from-bpp-gold via-white/80 to-bpp-cyan p-1 shadow-lg shadow-black/25">
                <img
                  src={schoolProfile.logoUrl}
                  alt="ตราสัญลักษณ์โรงเรียนบ้านป่าไผ่"
                  className="size-18 rounded-full bg-white p-0.5 object-contain sm:size-22"
                />
              </div>

              <h1 className="sr-only">
                {schoolProfile.nameTh} ({schoolProfile.nameEn})
              </h1>
              <SparklesText
                sparklesCount={7}
                colors={{ first: '#90CAF9', second: '#FFB300' }}
                className="text-3xl leading-tight font-extrabold tracking-tight text-white drop-shadow-sm sm:text-5xl lg:text-6xl"
              >
                {schoolProfile.nameTh}
              </SparklesText>
              <p className="mt-2 text-xs font-bold tracking-[0.26em] text-bpp-cyan uppercase sm:text-sm">
                {schoolProfile.nameEn}
              </p>
            </div>
          </BlurFade>

          <BlurFade delay={0.16}>
            <p className="mx-auto mt-4 max-w-2xl rounded-2xl border border-white/20 bg-white/12 px-4 py-2.5 text-sm font-medium text-sky-50 backdrop-blur-md sm:text-base">
              “{schoolProfile.motto}”
            </p>
          </BlurFade>

          <BlurFade delay={0.22}>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <ShimmerButton
                type="button"
                onClick={() => onNavigate('services')}
                shimmerColor="#FFB300"
                background="linear-gradient(135deg, #FFB300 0%, #F59E0B 100%)"
                className="w-full px-6 py-3 text-sm font-extrabold text-bpp-navy shadow-lg sm:w-auto"
              >
                <span className="flex items-center gap-2 text-[#0E2D52]">
                  <Sparkles className="size-4" aria-hidden="true" />
                  <span>เข้าสู่ BPP Service</span>
                  <ArrowRight className="size-4" aria-hidden="true" />
                </span>
              </ShimmerButton>

              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/35 bg-white/15 px-6 py-3 text-sm font-bold text-white backdrop-blur-md transition-all hover:bg-white/25 sm:w-auto"
              >
                <span>ประวัติและภาพอาคารโรงเรียน</span>
              </button>
            </div>
          </BlurFade>
        </div>
      </section>

      {/* Colorful Quick-Launch App Bar */}
      <section aria-label="ทางลัดเข้าสู่แต่ละหน้า">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {QUICK_LAUNCH_ITEMS.map((item) => {
            const Icon = item.icon
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => onNavigate(item.page)}
                className="glass-surface group flex flex-col items-start gap-2 rounded-2xl p-3.5 text-left transition-all hover:-translate-y-1 hover:shadow-md focus-visible:outline-2 focus-visible:outline-ring"
              >
                <span
                  className="flex size-10 items-center justify-center rounded-xl text-white shadow-sm transition-transform duration-300 group-hover:scale-110"
                  style={{
                    background: `linear-gradient(135deg, ${item.color}, #0D47A1)`,
                  }}
                >
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <div className="text-xs font-extrabold text-bpp-navy sm:text-sm dark:text-white">
                    {item.label}
                  </div>
                  <div className="mt-0.5 text-[11px] text-muted-foreground">
                    {item.subtitle}
                  </div>
                </div>
              </button>
            )
          })}
        </div>
      </section>

      {/* 2-Column Portal Grid */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left Main Content (8 cols) */}
        <div className="space-y-5 lg:col-span-8">
          {/* 3 Stat Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {statCards.map((stat, idx) => {
              const Icon = stat.icon
              return (
                <div
                  key={stat.id}
                  className="glass-surface relative overflow-hidden rounded-2xl p-4 sm:p-5"
                >
                  <BorderBeam
                    size={90}
                    duration={9}
                    delay={idx * 1.4}
                    colorFrom="#1E88E5"
                    colorTo="#FFB300"
                  />
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-bold text-muted-foreground">
                        {stat.label}
                      </p>
                      <div className="mt-1.5 flex items-baseline gap-1.5">
                        <NumberTicker
                          value={stat.value}
                          className="text-3xl font-extrabold text-bpp-navy dark:text-white"
                        />
                        <span className="text-xs font-semibold text-muted-foreground">
                          {stat.unit}
                        </span>
                      </div>
                    </div>
                    <span
                      className={cn(
                        'flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm',
                        stat.gradient
                      )}
                    >
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Vision Highlight Card */}
          <MagicCard
            gradientFrom="#0D47A1"
            gradientTo="#FFB300"
            gradientColor="rgba(30, 136, 229, 0.08)"
            className="rounded-2xl border border-border bg-card shadow-sm"
          >
            <div className="p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-bpp-royal/12 px-3 py-1 text-xs font-bold text-bpp-royal dark:bg-bpp-cyan/15 dark:text-bpp-cyan">
                  วิสัยทัศน์โรงเรียนบ้านป่าไผ่
                </span>
                <span className="text-xs font-medium text-muted-foreground">
                  ก่อตั้ง {schoolProfile.foundedYearTh} · เนื้อที่{' '}
                  {schoolProfile.landArea}
                </span>
              </div>
              <p className="mt-3 text-base leading-relaxed font-semibold text-bpp-navy sm:text-lg dark:text-white">
                “{schoolProfile.vision}”
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3.5 py-1.5 text-xs font-bold text-bpp-royal transition-colors hover:bg-bpp-royal hover:text-white dark:text-bpp-cyan"
                >
                  <span>อ่านประวัติสถานศึกษา พ.ศ. 2512 – ปัจจุบัน</span>
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </MagicCard>

          {/* Real Campus Photo Strip */}
          <div className="glass-surface overflow-hidden rounded-2xl p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between gap-2">
              <h2 className="text-sm font-extrabold text-bpp-navy sm:text-base dark:text-white">
                บรรยากาศและอาคารสถานที่จริง
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="text-xs font-bold text-bpp-electric hover:underline dark:text-bpp-cyan"
              >
                ดูทั้งหมด 6 ภาพ →
              </button>
            </div>
            <Marquee pauseOnHover className="[--duration:34s] [--gap:0.85rem]">
              {campusGallery.map((photo) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="group relative w-52 shrink-0 overflow-hidden rounded-xl border border-border bg-card text-left shadow-xs"
                >
                  <img
                    src={photo.imageUrl}
                    alt={photo.title}
                    loading="lazy"
                    className="h-30 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="p-2.5">
                    <p className="truncate text-xs font-bold text-bpp-navy dark:text-white">
                      {photo.title}
                    </p>
                  </div>
                </button>
              ))}
            </Marquee>
          </div>

          {/* Direct Portal Cards: Facebook, ITA, Supervision */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <a
              href={schoolProfile.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-surface flex items-center justify-between gap-2 rounded-2xl p-4 transition-transform hover:-translate-y-0.5"
            >
              <div>
                <p className="text-xs font-bold text-bpp-electric dark:text-bpp-cyan">
                  เพจโรงเรียน
                </p>
                <p className="mt-0.5 text-sm font-extrabold text-bpp-navy dark:text-white">
                  Facebook โรงเรียน
                </p>
              </div>
              <ExternalLink className="size-4 shrink-0 text-bpp-royal dark:text-bpp-cyan" />
            </a>

            <a
              href={itaOnline2025.mainPageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-surface flex items-center justify-between gap-2 rounded-2xl border-bpp-gold/40 bg-bpp-gold/10 p-4 transition-transform hover:-translate-y-0.5"
            >
              <div>
                <p className="text-xs font-bold text-amber-700 dark:text-bpp-gold">
                  ความโปร่งใส OIT
                </p>
                <p className="mt-0.5 text-sm font-extrabold text-bpp-navy dark:text-white">
                  ITA Online 2025
                </p>
              </div>
              <ShieldCheck className="size-4 shrink-0 text-amber-600 dark:text-bpp-gold" />
            </a>

            <button
              type="button"
              onClick={() => onNavigate('supervision')}
              className="glass-surface flex items-center justify-between gap-2 rounded-2xl p-4 text-left transition-transform hover:-translate-y-0.5"
            >
              <div>
                <p className="text-xs font-bold text-orange-600 dark:text-bpp-gold">
                  งานนิเทศการศึกษา
                </p>
                <p className="mt-0.5 text-sm font-extrabold text-bpp-navy dark:text-white">
                  นิเทศ 1/2569
                </p>
              </div>
              <ClipboardCheck className="size-4 shrink-0 text-orange-500" />
            </button>
          </div>
        </div>

        {/* Right Sidebar (4 cols): Clock, Calendar, Director */}
        <aside className="space-y-4 lg:col-span-4">
          <ThaiClockWidget />
          <ThaiCalendarWidget />
          <DirectorCard />
        </aside>
      </div>
    </div>
  )
}

export default HomePage
